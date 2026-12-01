'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

interface GoogleReview {
  name: string;
  badge: string;
  rating: number;
  text: string;
  scores: { label: string; value: string }[];
}

const reviews: GoogleReview[] = [
  {
    name: 'Bianca Ferreira',
    badge: 'Local Guide · Google Review',
    rating: 5,
    text: "Truly a hidden gem. An eclectic little spot for a coffee café — well worth a visit. Our group had iced coffees and iced hot chocolate as well as pies and muffins. The muffin was moist and not dry at all, and this place is known for their delicious pies. Service was good, the owner WhatsApps you back if you have a question, and pricing is reasonable. A must visit.",
    scores: [
      { label: 'Food', value: '5/5' },
      { label: 'Service', value: '5/5' },
      { label: 'Atmosphere', value: '4/5' },
    ],
  },
  {
    name: 'Bevuya Tolbat',
    badge: 'Google Review',
    rating: 5,
    text: 'The coffee is top tier! The owner is so kind and cheerful, always with a smile on his face while attending to his customers. Definitely the best brewer around, with tasteful pies to have.',
    scores: [
      { label: 'Food', value: '5/5' },
      { label: 'Service', value: '5/5' },
      { label: 'Atmosphere', value: '5/5' },
    ],
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 70 : -70,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -70 : 70,
    opacity: 0,
  }),
};

export default function Reviews() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback((dir: number) => {
    setSlide(([prev]) => [(prev + dir + reviews.length) % reviews.length, dir]);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => paginate(1), 7000);
    return () => clearInterval(timer);
  }, [paused, paginate]);

  const current = reviews[index];

  return (
    <section
      id="reviews"
      className="surface-espresso py-28 text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-accent-sand text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
              Verified Google Reviews
            </p>
            <h2 className="text-4xl sm:text-5xl font-serif font-light text-white">
              Loved by Berea Locals
            </h2>
          </div>

          <div className="surface-glass-dark rounded-[2.5rem] p-8 sm:p-12 md:p-14 text-center relative">
            <div className="flex justify-center mb-6">
              <Quote className="w-10 h-10 text-accent-sand/40" />
            </div>

            <div className="relative min-h-[260px] sm:min-h-[220px] flex items-center justify-center">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={current.name}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) paginate(1);
                    else if (info.offset.x > 50) paginate(-1);
                  }}
                  className="w-full cursor-grab active:cursor-grabbing select-none"
                >
                  <div className="flex justify-center gap-1 mb-5">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent-sand fill-accent-sand" />
                    ))}
                  </div>

                  <p className="text-lg sm:text-xl md:text-2xl font-serif italic mb-8 leading-relaxed text-white/95">
                    &ldquo;{current.text}&rdquo;
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {current.scores.map((score) => (
                      <span
                        key={score.label}
                        className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-semibold uppercase tracking-widest text-white/75 tabular-nums"
                      >
                        {score.label}: <span className="text-accent-sand">{score.value}</span>
                      </span>
                    ))}
                  </div>

                  <p className="font-bold uppercase tracking-[0.22em] text-xs text-white">
                    {current.name}
                  </p>
                  <p className="text-[11px] text-white/50 mt-1">{current.badge}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-10 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() => paginate(-1)}
                  className="p-2.5 rounded-full border border-white/15 text-white hover:bg-accent-sand hover:text-coffee-950 hover:border-accent-sand transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2">
                  {reviews.map((rev, i) => (
                    <button
                      key={rev.name}
                      type="button"
                      aria-label={`Go to review ${i + 1}`}
                      onClick={() => setSlide([i, i >= index ? 1 : -1])}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        i === index ? 'w-8 bg-accent-sand' : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => paginate(1)}
                  className="p-2.5 rounded-full border border-white/15 text-white hover:bg-accent-sand hover:text-coffee-950 hover:border-accent-sand transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent-sand hover:text-white transition-colors"
              >
                Read More on Google <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
