'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '@/lib/site-config';

const heroSlides = [
  {
    src: '/images/coffee-double-latte.jpg',
    alt: 'Two handcrafted lattes with latte art at Signature Coffee Co in Berea',
    position: 'object-center',
  },
  {
    src: '/images/mobile-padel-bar.jpg',
    alt: 'Signature Coffee Co mobile espresso bar serving freshly pulled coffee at a padel event',
    position: 'object-center',
  },
  {
    src: '/images/food-cafe-spread.jpg',
    alt: 'Fresh muffins, gourmet pies, sausage rolls, and specialty coffee at Signature Coffee Co',
    position: 'object-center',
  },
];

const badges = [
  '☕ Coffee Textured to Perfection',
  '🥐 Fresh Daily Bakes',
  '🚐 Mobile Coffee Bar',
  '📍 19 Pearce St, Berea',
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
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-coffee-900">
      {/* Subtle Crossfading Ken Burns Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={heroSlides[slideIndex].src}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2, ease: 'easeInOut' }, scale: { duration: 7, ease: 'easeOut' } }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[slideIndex].src}
              alt={heroSlides[slideIndex].alt}
              fill
              sizes="100vw"
              priority={slideIndex === 0}
              className={`object-cover ${heroSlides[slideIndex].position} brightness-[0.45]`}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900/50 via-coffee-900/35 to-coffee-900/75 z-[1]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 pt-28 pb-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-accent-sand text-xs md:text-sm font-bold uppercase tracking-[0.35em] mb-5"
          >
            19 Pearce Street • Berea, East London
          </motion.p>

          <motion.h1
            className="text-5xl sm:text-6xl md:text-8xl font-serif mb-6 leading-[0.98] font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.75 }}
          >
            Signature Coffee Co: Neighbourhood Excellence
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl mb-10 text-white/85 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.75 }}
          >
            Coffee textured to perfection, freshly baked treats, warm Berea hospitality — plus a
            mobile espresso bar that brings the café experience straight to your event.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.75 }}
          >
            <Link
              href="/menu"
              className="w-full sm:w-auto px-10 py-4 bg-accent-sand text-coffee-900 rounded font-bold uppercase text-xs tracking-widest hover:bg-white transition-all shadow-lg shadow-black/20"
            >
              View Menu
            </Link>
            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 bg-white/5 backdrop-blur-sm border border-white/35 text-white rounded font-bold uppercase text-xs tracking-widest hover:bg-white/15 transition-all"
            >
              Get Directions
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Badges */}
      <div className="absolute bottom-10 left-8 hidden lg:flex flex-col gap-2 z-20">
        {badges.map((text, i) => (
          <motion.div
            key={text}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider text-white"
          >
            {text}
          </motion.div>
        ))}
      </div>

      {/* Hero Slide Indicators */}
      <div className="absolute bottom-10 right-8 z-20 flex items-center gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setSlideIndex(i)}
            aria-label={`Show hero image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              slideIndex === i ? 'w-8 bg-accent-sand' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
