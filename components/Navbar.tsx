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
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Mobile Bar', href: '/mobile-bar' },
  { label: 'About Us', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState<boolean>(siteConfig.holidayNotice.enabled);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Subtle Festive Closure Announcement */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-coffee-900/95 backdrop-blur-md text-coffee-100 border-b border-accent-sand/20 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-2 flex items-center justify-center gap-2.5 text-center relative">
              <CalendarDays className="w-3.5 h-3.5 text-accent-sand shrink-0" />
              <p className="text-[11px] sm:text-xs tracking-wide font-medium pr-6">
                <span className="text-accent-sand font-semibold">Annual Holiday Notice:</span>{' '}
                Closed from <span className="font-semibold text-white">20 Dec – 4 Jan</span>. Reopening 5 January.
              </p>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                aria-label="Dismiss holiday notice"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navigation */}
      <nav
        aria-label="Primary navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-coffee-900/92 backdrop-blur-md shadow-lg shadow-black/15 py-3 border-b border-white/10'
            : 'bg-gradient-to-b from-coffee-900/75 to-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white p-0.5 shadow-sm ring-1 ring-white/20 group-hover:scale-105 transition-transform">
              <Image
                src="/images/logo.jpg"
                alt={`${siteConfig.name} Logo`}
                fill
                sizes="40px"
                className="object-cover rounded-full"
              />
            </div>
            <div className="text-left">
              <span className="block font-serif text-lg leading-none text-white tracking-tight">
                {siteConfig.name}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.25em] text-accent-sand mt-0.5">
                Berea • Est. {siteConfig.established}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isActive ? 'text-accent-sand' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-accent-sand rounded-full"
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className={`px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors ${
                pathname === '/contact'
                  ? 'bg-white text-coffee-900'
                  : 'bg-accent-sand text-coffee-900 hover:bg-white'
              }`}
            >
              Visit &amp; Contact
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-coffee-900/95 backdrop-blur-md border-t border-white/10 overflow-hidden"
            >
              <div className="container mx-auto px-6 py-5 flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`text-sm font-semibold uppercase tracking-[0.2em] py-1.5 transition-colors ${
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
                  className="mt-2 py-3 bg-accent-sand text-coffee-900 rounded-xl text-center text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                >
                  Visit &amp; Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
