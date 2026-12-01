'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, Navigation, MapPin, ShoppingBag } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const heroSlides = [
  {
    src: '/images/coffee-double-latte.jpg',
    label: 'Berea Café',
    alt: 'Two handcrafted lattes with latte art at Signature Coffee Co in Berea',
  },
  {
    src: '/images/mobile-padel-bar.jpg',
    label: 'Mobile Bar',
    alt: 'Signature Coffee Co mobile espresso bar serving freshly pulled coffee at a padel event',
  },
  {
    src: '/images/food-cafe-spread.jpg',
    label: 'Fresh Bakes',
    alt: 'Fresh muffins, gourmet pies, sausage rolls, and specialty coffee at Signature Coffee Co',
  },
];

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-end pb-16 sm:pb-24 pt-40 bg-coffee-950">
      {/* Subtle Crossfading Ken Burns Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={heroSlides[slideIndex].src}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.25, ease: 'easeInOut' },
              scale: { duration: 7.5, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[slideIndex].src}
              alt={heroSlides[slideIndex].alt}
              fill
              sizes="100vw"
              priority={slideIndex === 0}
              className="object-cover object-center brightness-[0.44]"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/90 via-coffee-950/30 to-coffee-950/60 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-950/75 via-transparent to-transparent z-[1]" />
      </div>

      {/* Architectural Editorial Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 text-white">
            {/* Frosted Glass Location Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full surface-glass-dark mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-accent-sand animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-accent-sand" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.25em] text-white/90">
                19 Pearce St, Berea · Coffee Textured to Perfection
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl lg:text-[5.5rem] font-serif font-light leading-[0.94] tracking-[-0.03em] mb-6"
            >
              Crafted for Berea.{' '}
              <span className="italic text-accent-sand">Built to Travel.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.7 }}
              className="text-base sm:text-lg md:text-xl text-white/80 max-w-xl leading-relaxed mb-10"
            >
              Looking for specialty coffee in Berea, East London? Visit us at 19 Pearce Street for
              velvety espresso, moist daily muffins, and East London&apos;s favourite gourmet pies —
              or book our mobile espresso bar for your next Eastern Cape event.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.65 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3.5 items-stretch sm:items-center"
            >
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-coffee-100 text-coffee-950 rounded-full font-bold uppercase text-[11px] tracking-[0.22em] hover:bg-white transition-all shadow-xl shadow-black/30"
              >
                Explore Menu <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.delivery.uberEatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#06C167] text-coffee-950 rounded-full font-bold uppercase text-[11px] tracking-[0.22em] hover:bg-[#05a858] transition-all shadow-xl shadow-black/30"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Order on Uber Eats
              </a>
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full surface-glass-dark text-white font-bold uppercase text-[11px] tracking-[0.22em] hover:bg-white/15 transition-all"
              >
                <Navigation className="w-3.5 h-3.5 text-accent-sand" /> Get Directions
              </a>
            </motion.div>
          </div>

          {/* Apple-Style Interactive Frosted Thumbnail Dock */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.65 }}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <div className="surface-glass-dark rounded-3xl p-2.5 flex items-center gap-2.5">
              {heroSlides.map((slide, i) => {
                const active = slideIndex === i;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setSlideIndex(i)}
                    aria-label={`View ${slide.label}`}
                    className={`relative rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer text-left ${
                      active
                        ? 'w-24 sm:w-28 h-20 ring-2 ring-accent-sand shadow-lg'
                        : 'w-16 sm:w-20 h-20 opacity-60 hover:opacity-90'
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.label}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex items-end p-2">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-white leading-none">
                        {slide.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
