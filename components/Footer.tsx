import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, MessageSquare, MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';

export default function Footer() {
  return (
    <footer className="surface-espresso text-white pt-24 pb-32 md:pb-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Socials */}
          <div>
            <Link href="/" className="flex items-center gap-3.5 mb-6 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white p-0.5 shrink-0 ring-1 ring-white/20">
                <Image
                  src="/images/logo.jpg"
                  alt={`${siteConfig.name} Logo`}
                  fill
                  sizes="48px"
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="text-2xl font-serif leading-none group-hover:text-accent-sand transition-colors">
                  {siteConfig.name}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.28em] text-accent-sand mt-1">
                  Est. {siteConfig.established} · Berea
                </p>
              </div>
            </Link>
            <p className="text-white/55 text-sm mb-6 leading-relaxed">
              {siteConfig.tagline}. Specialty espresso, fresh daily pies &amp; muffins, and mobile
              coffee bar catering from {siteConfig.address.street}, {siteConfig.address.suburb}.
            </p>
            <div className="flex gap-2.5">
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Signature Coffee Co on Instagram"
                className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-center hover:bg-accent-sand hover:text-coffee-950 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Signature Coffee Co on Facebook"
                className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-center hover:bg-accent-sand hover:text-coffee-950 transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Signature Coffee Co on WhatsApp"
                className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-sans font-bold uppercase tracking-[0.25em] text-[10px] text-accent-sand mb-6">
              Explore
            </h4>
            <ul className="space-y-3.5 text-white/65 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us &amp; Marv&apos;s Story
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-white transition-colors">
                  Our Café Menu
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/#mobile-bar" className="hover:text-white transition-colors">
                  Mobile Coffee Bar
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.delivery.uberEatsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06C167] transition-colors"
                >
                  Order on Uber Eats
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.delivery.menuPdfPath}
                  download="Signature-Coffee-Co-Menu.pdf"
                  className="hover:text-accent-sand transition-colors"
                >
                  Download Menu PDF
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Visit &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Trading Hours */}
          <div>
            <h4 className="font-sans font-bold uppercase tracking-[0.25em] text-[10px] text-accent-sand mb-6">
              Trading Hours
            </h4>
            <ul className="space-y-3 text-white/65 text-sm tabular-nums">
              {siteConfig.hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4">
                  <span>{row.shortDays}</span>
                  <span className={row.closed ? 'text-white/40 italic' : 'text-white/90'}>
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
            {siteConfig.holidayNotice.enabled && (
              <div className="mt-5 text-xs text-accent-sand/95 surface-glass-dark rounded-2xl p-3.5 leading-relaxed">
                <strong className="text-white">Holiday Closure:</strong> Closed{' '}
                {siteConfig.holidayNotice.dates}. Reopening 5 January.
              </div>
            )}
          </div>

          {/* Community & Address */}
          <div>
            <h4 className="font-sans font-bold uppercase tracking-[0.25em] text-[10px] text-accent-sand mb-6">
              Join Our Community
            </h4>
            <p className="text-white/55 text-sm mb-5 leading-relaxed">
              Get daily café updates and see where our mobile espresso bar is popping up next via
              WhatsApp.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hi Signature Coffee Co, I'd like to join your WhatsApp community for updates and mobile pop-ups!"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-coffee-100 text-coffee-950 rounded-full font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center justify-center gap-2 mb-5 shadow-lg shadow-black/25"
            >
              <MessageSquare className="w-4 h-4" />
              Join WhatsApp Community
            </a>
            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-xs text-white/50 hover:text-white/85 transition-colors"
            >
              <MapPin className="w-4 h-4 text-accent-sand shrink-0 mt-0.5" />
              <span>{siteConfig.address.full}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-6 items-center">
          <div className="text-center md:text-left">
            <p className="text-white/45 text-xs">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-white/30 text-[10px] tracking-[0.22em] uppercase mt-1">
              {siteConfig.address.street} · {siteConfig.address.suburb}, {siteConfig.address.city}
            </p>
          </div>

          <a
            href="https://localaisystems.co.za"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full surface-glass-dark border border-accent-sand/35 hover:border-accent-sand transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-accent-sand/15"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent-sand/15 text-accent-sand group-hover:bg-accent-sand group-hover:text-coffee-950 transition-colors">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/60">
              Built by{' '}
              <span className="font-bold text-white group-hover:text-accent-sand transition-colors">
                LocalAI Systems
              </span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-accent-sand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}
