'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, CalendarDays } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState<boolean>(
    siteConfig.holidayNotice.enabled
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Subtle Festive Closure Announcement */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto bg-coffee-950/95 backdrop-blur-md text-coffee-100 border-b border-accent-sand/20 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-2 flex items-center justify-center gap-2 text-center relative">
              <CalendarDays className="w-3.5 h-3.5 text-accent-sand shrink-0" />
              <p className="text-[11px] sm:text-xs tracking-wide font-medium pr-6">
                <span className="text-accent-sand font-semibold">Annual Holiday Notice:</span>{' '}
                Closed <span className="font-semibold text-white">20 Dec – 4 Jan</span> · Reopening
                5 January
              </p>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                aria-label="Dismiss holiday notice"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apple-Style Floating Frosted Glass Capsule on Scroll */}
      <div
        className={`transition-all duration-500 ease-out ${
          scrolled ? 'px-4 sm:px-6 pt-3' : 'px-0 pt-0'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto mx-auto transition-all duration-500 ease-out ${
            scrolled
              ? 'max-w-5xl rounded-full surface-glass-dark px-5 sm:px-6 py-2.5'
              : 'max-w-full bg-gradient-to-b from-coffee-950/80 via-coffee-950/35 to-transparent px-6 py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white p-0.5 shadow-sm ring-1 ring-white/25 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/logo.jpg"
                  alt={`${siteConfig.name} Logo`}
                  fill
                  sizes="40px"
                  className="object-cover rounded-full"
                />
              </div>
              <div className="text-left">
                <span className="block font-serif text-base sm:text-lg leading-none text-white tracking-tight">
                  {siteConfig.name}
                </span>
                <span className="block text-[9px] uppercase tracking-[0.28em] text-accent-sand mt-0.5">
                  Berea · Est. {siteConfig.established}
                </span>
              </div>
            </Link>

            {/* Desktop Links: Home · About Us · Gallery · Visit & Contact */}
            <div className="hidden md:flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-full border border-white/10">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                      isActive ? 'text-coffee-950' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navCapsulePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-coffee-100 rounded-full shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="hidden md:flex items-center">
              <Link
                href="/contact"
                className={`px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] transition-all ${
                  pathname === '/contact'
                    ? 'bg-white text-coffee-950 shadow-md'
                    : 'bg-accent-sand text-coffee-950 hover:bg-white shadow-md shadow-black/20'
                }`}
              >
                Visit &amp; Contact
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-full text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto md:hidden mt-2 mx-4 rounded-3xl surface-glass-dark overflow-hidden"
            >
              <div className="px-6 py-5 flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-xs font-semibold uppercase tracking-[0.22em] py-2 border-b border-white/10 last:border-none transition-colors ${
                        isActive ? 'text-accent-sand' : 'text-white/85 hover:text-accent-sand'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 py-3.5 bg-accent-sand text-coffee-950 rounded-2xl text-center text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
                >
                  Visit &amp; Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
