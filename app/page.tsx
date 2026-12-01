import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  MapPin,
  Clock,
  CalendarDays,
  Navigation,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import FeaturedMenu from '@/components/FeaturedMenu';
import Reviews from '@/components/Reviews';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';

const mobileEventTypes = [
  'Padel & Sports Tournaments',
  'Corporate Mornings',
  'Weddings & Birthdays',
  'Markets & Private Pop-Ups',
];

export default function Home() {
  const mobileBarWhatsApp = buildWhatsAppUrl(
    "Hi Signature Coffee Co! I'd love to book your Mobile Coffee Bar for an upcoming event. Could you share availability and packages?"
  );

  return (
    <>
      <Hero />
      <TrustBar />

      {/* Full Interactive Menu Atelier on Home */}
      <FeaturedMenu />

      {/* Apple-Style Asymmetric 5-Tile Bento Gallery Strip */}
      <section className="surface-stone py-28 border-t border-coffee-700/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
                Visual Story · Berea, East London
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-coffee-950 leading-[0.98] mb-2">
                Inside Signature Coffee Co
              </h2>
              <p className="text-coffee-700/75 text-sm sm:text-base max-w-xl">
                Real moments from our Pearce Street coffee shop in Berea — silky latte pours,
                famous savoury pies, and mobile espresso setups across East London.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full surface-glass text-[11px] font-bold uppercase tracking-[0.2em] text-coffee-950 hover:bg-coffee-900 hover:text-coffee-50 transition-all"
            >
              Explore All 17 Photos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:auto-rows-[240px]">
            {/* Tall Hero Tile */}
            <Link
              href="/gallery"
              className="md:col-span-5 md:row-span-2 relative min-h-[340px] rounded-[2rem] overflow-hidden group block shadow-xl shadow-coffee-950/10 border border-coffee-700/10"
            >
              <Image
                src="/images/coffee-branded-mugs.jpg"
                alt="Signature Coffee Co branded ceramic mugs with latte art"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/80 via-transparent to-transparent flex items-end p-6">
                <div className="surface-glass-dark px-4 py-2 rounded-full">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent-sand">
                    Signature Pours
                  </span>
                </div>
              </div>
            </Link>

            {/* Top-Middle Tile */}
            <Link
              href="/gallery"
              className="md:col-span-4 relative min-h-[240px] rounded-[2rem] overflow-hidden group block shadow-lg shadow-coffee-950/10 border border-coffee-700/10"
            >
              <Image
                src="/images/food-cafe-spread.jpg"
                alt="Fresh muffins, gourmet pies, sausage rolls, and specialty coffee"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/75 via-transparent to-transparent flex items-end p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                  Famous Pies &amp; Bakes
                </span>
              </div>
            </Link>

            {/* Top-Right Tile */}
            <Link
              href="/gallery"
              className="md:col-span-3 relative min-h-[240px] rounded-[2rem] overflow-hidden group block shadow-lg shadow-coffee-950/10 border border-coffee-700/10"
            >
              <Image
                src="/images/coffee-iced-latte.jpg"
                alt="Iced latte in Berea sunshine"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/75 via-transparent to-transparent flex items-end p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                  Iced Craft
                </span>
              </div>
            </Link>

            {/* Bottom-Middle-Right Wide Tile */}
            <Link
              href="/gallery"
              className="md:col-span-4 relative min-h-[240px] rounded-[2rem] overflow-hidden group block shadow-lg shadow-coffee-950/10 border border-coffee-700/10"
            >
              <Image
                src="/images/mobile-venue-bar.jpg"
                alt="Mobile coffee station setup at a function"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/75 via-transparent to-transparent flex items-end p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                  Mobile Espresso Bar
                </span>
              </div>
            </Link>

            {/* Bottom-Right Tile */}
            <Link
              href="/gallery"
              className="md:col-span-3 relative min-h-[240px] rounded-[2rem] overflow-hidden group block shadow-lg shadow-coffee-950/10 border border-coffee-700/10"
            >
              <Image
                src="/images/cafe-deck-seating.jpg"
                alt="Timber deck seating at 19 Pearce Street"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/75 via-transparent to-transparent flex items-end p-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                  Berea Deck
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile Coffee Bar Spotlight CTA (No Separate Page) */}
      <section id="mobile-bar" className="surface-espresso py-28 text-white scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 xl:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full surface-glass-dark mb-6">
                <Sparkles className="w-3.5 h-3.5 text-accent-sand" />
                <span className="text-accent-sand text-[10px] font-bold uppercase tracking-[0.28em]">
                  Mobile Coffee Bar · We Come To You
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light mb-6 leading-[0.98]">
                We Bring The Espresso Bar To Your Event
              </h2>

              <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                Planning a wedding, padel tournament, or corporate morning in East London? Hire our
                mobile coffee bar — we roll our commercial Italian espresso machine, fresh beans,
                and baristas straight to venues across Berea, Nahoon, Vincent, Beacon Bay, and the
                greater Eastern Cape.
              </p>

              <div className="flex flex-wrap gap-2.5 mb-10">
                {mobileEventTypes.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-white/[0.06] border border-white/12 text-xs font-medium text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={mobileBarWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-sand text-coffee-950 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl shadow-black/30"
                >
                  <MessageSquare className="w-4 h-4" />
                  Book Mobile Bar on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full surface-glass-dark text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white/15 transition-all"
                >
                  Contact Details <ArrowRight className="w-4 h-4 text-accent-sand" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-[2.25rem] overflow-hidden shadow-2xl border border-white/12">
                <Image
                  src="/images/mobile-padel-bar.jpg"
                  alt="Signature Coffee Co mobile espresso bar setup courtside at a padel tournament"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 surface-glass-dark rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent-sand">
                      On Location · East London
                    </p>
                    <p className="text-sm text-white/90 font-medium mt-0.5">
                      Full espresso menu, hot chocolate &amp; chai poured live for your guests.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Marv — Layered Editorial Preview */}
      <section className="surface-linen py-28">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-[2.25rem] overflow-hidden shadow-2xl shadow-coffee-950/15 border border-coffee-700/10">
                <Image
                  src="/images/story-sign-muffin.jpg"
                  alt="Signature Coffee Co wooden counter and freshly baked muffin in Berea"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-5 w-32 h-32 rounded-full overflow-hidden bg-white border-[6px] border-coffee-50 shadow-xl hidden sm:block">
                <Image
                  src="/images/logo-emblem.jpg"
                  alt="Signature Coffee Co Est. 2025 Emblem"
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-4">
                About Us · Est. {siteConfig.established}
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-coffee-950 mb-6 leading-[0.98]">
                Marv&apos;s Craft: Coffee Textured to Perfection
              </h2>
              <p className="text-coffee-800/80 text-base sm:text-lg leading-relaxed mb-6 max-w-2xl">
                Searching for the best hidden-gem coffee shop in Berea, East London? Founded by Marv
                at 19 Pearce Street, Signature Coffee Co is loved for top-tier specialty espresso,
                warm service with a smile, moist daily muffins, and famous Lamb Curry &amp; Beef,
                Beer &amp; Bacon pies — now travelling across East London with our mobile coffee bar.
              </p>
              <blockquote className="font-serif italic text-2xl text-coffee-900 border-l-2 border-accent-sand pl-5 py-1 mb-9 max-w-xl">
                &ldquo;Whether we&apos;re pouring on our Berea deck or pulling shots at your event,
                every cup is textured to perfection.&rdquo;
              </blockquote>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-8 py-4 bg-coffee-900 text-coffee-50 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-coffee-700 transition-colors shadow-lg shadow-coffee-950/15"
              >
                Read Marv&apos;s Full Story <ArrowRight className="w-4 h-4 text-accent-sand" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Real Google Reviews */}
      <Reviews />

      {/* Visit Us Architectural Bento Card */}
      <section className="surface-stone py-24 border-t border-coffee-700/10">
        <div className="container mx-auto px-6">
          <div className="surface-glass rounded-[2.5rem] p-8 sm:p-12 grid lg:grid-cols-3 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 text-coffee-700 text-[10px] font-bold uppercase tracking-[0.28em] mb-2">
                <MapPin className="w-3.5 h-3.5 text-accent-sand" /> Berea, East London
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-coffee-950 mb-2">
                Visit Our Café
              </h2>
              <p className="text-coffee-800/75 text-sm leading-relaxed">{siteConfig.address.full}</p>
              <p className="text-coffee-700/65 text-xs mt-1.5">
                Minutes from Vincent, Stirling, Selborne &amp; Nahoon with easy street parking.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-coffee-900 text-[10px] font-bold uppercase tracking-[0.25em] mb-3">
                <Clock className="w-3.5 h-3.5 text-accent-sand" /> Trading Hours
              </div>
              <div className="space-y-1.5 text-sm tabular-nums">
                {siteConfig.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4 max-w-xs">
                    <span className="text-coffee-800/70">{row.shortDays}</span>
                    <span
                      className={
                        row.closed ? 'italic text-coffee-600/70' : 'font-semibold text-coffee-950'
                      }
                    >
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
              {siteConfig.holidayNotice.enabled && (
                <p className="mt-3.5 inline-flex items-center gap-2 text-xs font-medium text-coffee-900 bg-coffee-200/70 px-3.5 py-1.5 rounded-full">
                  <CalendarDays className="w-3.5 h-3.5 text-coffee-700 shrink-0" />
                  Closed {siteConfig.holidayNotice.dates} (Festive Break)
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/contact"
                className="py-3.5 px-6 bg-coffee-900 text-coffee-50 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] text-center hover:bg-coffee-700 transition-colors shadow-md"
              >
                Map, Hours &amp; Contact
              </Link>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 bg-coffee-50/80 border border-coffee-700/15 text-coffee-900 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:border-coffee-900 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" /> Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
