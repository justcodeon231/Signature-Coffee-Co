import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Clock, CalendarDays, Navigation } from 'lucide-react';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Reviews from '@/components/Reviews';
import { siteConfig, menuData } from '@/lib/site-config';

const homeGalleryPreview = [
  { src: '/images/coffee-double-latte.jpg', alt: 'Double glass lattes at Signature Coffee Co', tag: 'Coffee' },
  { src: '/images/food-cafe-spread.jpg', alt: 'Fresh muffins, gourmet pies, and specialty brews', tag: 'Food' },
  { src: '/images/mobile-venue-bar.jpg', alt: 'Mobile coffee station setup at a function', tag: 'Mobile Bar' },
  { src: '/images/cafe-deck-seating.jpg', alt: 'Timber deck seating at 19 Pearce Street', tag: 'Café' },
];

export default function Home() {
  const featuredCoffees = menuData.Coffee.slice(0, 6);

  return (
    <>
      <Hero />
      <TrustBar />

      {/* Menu Teaser */}
      <section className="py-24 bg-coffee-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6 border-b border-border-beige pb-8">
            <div>
              <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
                Crafted Daily
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-coffee-900">
                Signature Pours &amp; Fresh Bakes
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-coffee-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-coffee-700 transition-colors"
            >
              Explore Full Menu <ArrowRight className="w-4 h-4 text-accent-sand" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-7">
            {featuredCoffees.map((item) => (
              <div
                key={item.name}
                className="flex flex-col pb-4 border-b border-dotted border-border-beige"
              >
                <div className="flex justify-between items-end mb-1.5">
                  <h3 className="text-lg font-bold text-coffee-800">{item.name}</h3>
                  <div className="flex-1 mx-4 mb-1.5 border-b border-dotted border-coffee-200" />
                  <span className="font-serif italic text-coffee-700 font-semibold">
                    {item.price}
                  </span>
                </div>
                <p className="text-coffee-600 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Strip */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
                Visual Story
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-coffee-900">
                Inside Signature Coffee Co
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-coffee-900 hover:text-accent-sand transition-colors"
            >
              View Full Photo Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {homeGalleryPreview.map((photo) => (
              <Link
                key={photo.src}
                href="/gallery"
                className="relative aspect-[4/5] rounded-2xl overflow-hidden group block"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 via-transparent to-transparent flex items-end p-5">
                  <span className="text-white text-[11px] font-bold uppercase tracking-widest">
                    {photo.tag}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Coffee Bar Spotlight */}
      <section className="py-24 bg-coffee-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-4">
                Mobile Coffee Bar &amp; Private Bookings
              </p>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                We Bring The Espresso Bar To Your Event
              </h2>
              <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8">
                From floodlit padel tournaments and corporate mornings to weddings and private
                gatherings — we pack up our Italian espresso machine and pour specialty coffee right
                at your venue.
              </p>
              <Link
                href="/mobile-bar"
                className="inline-flex items-center gap-3 px-8 py-4 bg-accent-sand text-coffee-900 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Book Our Mobile Bar <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
              <Image
                src="/images/mobile-padel-bar.jpg"
                alt="Signature Coffee Co mobile espresso bar setup at a padel tournament"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meet Marv — About Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 w-full rounded-[2.5rem] overflow-hidden shadow-xl">
              <Image
                src="/images/story-sign-muffin.jpg"
                alt="Signature Coffee Co wooden counter and fresh muffin in Berea"
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-4">
                Our Story • Est. {siteConfig.established}
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-coffee-900 mb-6 leading-tight">
                Marv&apos;s Craft: Coffee Textured to Perfection
              </h2>
              <p className="text-coffee-900/75 text-base md:text-lg leading-relaxed mb-8">
                Started in 2025 at 19 Pearce Street in Berea, Signature Coffee Co pairs specialty
                espresso and fresh daily bakes with genuine Eastern Cape warmth — both on our wooden
                deck and on the road with our mobile coffee bar.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-8 py-4 bg-coffee-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-coffee-700 transition-colors"
              >
                Read Marv&apos;s Story <ArrowRight className="w-4 h-4 text-accent-sand" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      {/* Visit Us Snapshot */}
      <section className="py-20 bg-white border-t border-border-beige">
        <div className="container mx-auto px-6">
          <div className="bg-coffee-50 border border-border-beige rounded-[2rem] p-8 sm:p-12 grid lg:grid-cols-3 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 text-accent-sand text-[11px] font-bold uppercase tracking-[0.25em] mb-2">
                <MapPin className="w-4 h-4" /> Berea, East London
              </div>
              <h2 className="text-3xl font-serif text-coffee-900 mb-2">Visit Our Café</h2>
              <p className="text-coffee-900/70 text-sm">{siteConfig.address.full}</p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-coffee-900 text-xs font-bold uppercase tracking-widest mb-3">
                <Clock className="w-4 h-4 text-accent-sand" /> Trading Hours
              </div>
              <div className="space-y-1 text-sm">
                {siteConfig.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4 max-w-xs">
                    <span className="text-coffee-900/65">{row.shortDays}</span>
                    <span className={row.closed ? 'italic text-coffee-600/70' : 'font-semibold text-coffee-900'}>
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
              {siteConfig.holidayNotice.enabled && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-coffee-800 bg-coffee-100 px-3 py-1.5 rounded-lg">
                  <CalendarDays className="w-3.5 h-3.5 text-coffee-700 shrink-0" />
                  Closed {siteConfig.holidayNotice.dates} (Festive Break)
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/contact"
                className="py-3.5 px-6 bg-coffee-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest text-center hover:bg-coffee-700 transition-colors"
              >
                Map, Hours &amp; Contact
              </Link>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 bg-white border border-border-beige text-coffee-900 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:border-coffee-900 transition-colors"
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
