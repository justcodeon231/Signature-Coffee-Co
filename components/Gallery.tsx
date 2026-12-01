'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = ['All', 'Coffee', 'Food', 'Mobile Bar', 'Café'] as const;
type GalleryCategory = (typeof categories)[number];

interface GalleryItem {
  id: number;
  cat: Exclude<GalleryCategory, 'All'>;
  url: string;
  caption: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    cat: 'Coffee',
    url: '/images/coffee-double-latte.jpg',
    caption: 'Signature glass lattes poured fresh on the Berea counter',
  },
  {
    id: 2,
    cat: 'Mobile Bar',
    url: '/images/mobile-padel-bar.jpg',
    caption: 'Our mobile espresso bar under the lights at a local padel event',
  },
  {
    id: 3,
    cat: 'Food',
    url: '/images/food-cafe-spread.jpg',
    caption: 'Freshly baked muffins, gourmet pies, sausage rolls & specialty brews',
  },
  {
    id: 4,
    cat: 'Coffee',
    url: '/images/coffee-branded-mugs.jpg',
    caption: 'Velvety micro-foam served in our Signature Coffee Co mugs',
  },
  {
    id: 5,
    cat: 'Café',
    url: '/images/cafe-deck-seating.jpg',
    caption: 'Our warm timber-deck seating at 19 Pearce Street, Berea',
  },
  {
    id: 6,
    cat: 'Mobile Bar',
    url: '/images/mobile-venue-bar.jpg',
    caption: 'Mobile espresso bar setup for corporate & private functions',
  },
  {
    id: 7,
    cat: 'Coffee',
    url: '/images/coffee-iced-latte.jpg',
    caption: 'Chilled iced lattes made for sunny East London days',
  },
  {
    id: 8,
    cat: 'Food',
    url: '/images/food-burgers-fries.jpg',
    caption: 'Fresh café burgers and crispy seasoned fries',
  },
  {
    id: 9,
    cat: 'Café',
    url: '/images/cafe-community-night.jpg',
    caption: 'Good company and warm energy under the fairy lights',
  },
  {
    id: 10,
    cat: 'Coffee',
    url: '/images/coffee-branded-cup.jpg',
    caption: 'Coffee textured to perfection — ready for takeaway',
  },
  {
    id: 11,
    cat: 'Food',
    url: '/images/food-spread-matcha.jpg',
    caption: 'Iced matcha, cortados, and fresh bakes on the sunny deck',
  },
  {
    id: 12,
    cat: 'Mobile Bar',
    url: '/images/mobile-menu-machine.jpg',
    caption: 'Fresh beans & Italian espresso power wherever we pop up',
  },
  {
    id: 13,
    cat: 'Food',
    url: '/images/story-sign-muffin.jpg',
    caption: 'Freshly baked golden muffin served at our Berea wooden counter',
  },
  {
    id: 14,
    cat: 'Mobile Bar',
    url: '/images/mobile-padel-setup.jpg',
    caption: 'Ducale espresso machine & Pavelli grinder courtside at night',
  },
  {
    id: 15,
    cat: 'Coffee',
    url: '/images/coffee-ripple-cup.jpg',
    caption: 'Rosetta latte art poured fresh into a takeaway cup',
  },
  {
    id: 16,
    cat: 'Coffee',
    url: '/images/coffee-mug-closeup.jpg',
    caption: 'Signature Coffee Co Est. 2025 ceramic mug on our timber tray',
  },
  {
    id: 17,
    cat: 'Mobile Bar',
    url: '/images/mobile-astoria-bar.jpg',
    caption: 'Astoria espresso station ready to serve guests on location',
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState(1);

  const filteredItems =
    filter === 'All' ? galleryItems : galleryItems.filter((item) => item.cat === filter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setSlideDir(-1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSlideDir(1);
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="gallery" className="surface-linen py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
            Curated Collection · 17 Real Moments
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-coffee-950">
            Our Visual Story
          </h2>
          <p className="text-coffee-800/65 mb-8 max-w-lg mx-auto">
            Real moments from our Berea café deck, freshly poured cups, and mobile espresso setups
            across East London.
          </p>

          <div className="inline-flex flex-wrap justify-center gap-1.5 surface-glass p-1.5 rounded-full">
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
                    isActive ? 'text-white' : 'text-coffee-700 hover:text-coffee-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeGalleryFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-coffee-900 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-accent-sand"
              >
                <Image
                  src={item.url}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/75 via-coffee-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-accent-sand text-[10px] font-bold uppercase tracking-widest mb-1">
                    {item.cat}
                  </span>
                  <span className="text-white text-xs leading-snug line-clamp-2">
                    {item.caption}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal with Directional Slide */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[60] bg-coffee-900/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-20"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl flex flex-col items-center"
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-black/40">
                <AnimatePresence mode="wait" custom={slideDir}>
                  <motion.div
                    key={filteredItems[lightboxIndex].id}
                    custom={slideDir}
                    initial={{ opacity: 0, x: slideDir * 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideDir * -60 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={filteredItems[lightboxIndex].url}
                      alt={filteredItems[lightboxIndex].caption}
                      fill
                      sizes="(max-width: 1024px) 95vw, 768px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="text-white/90 text-sm mt-4 text-center max-w-xl">
                <span className="text-accent-sand uppercase text-[10px] font-bold tracking-widest mr-2">
                  {filteredItems[lightboxIndex].cat}
                </span>
                {filteredItems[lightboxIndex].caption}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-20"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
