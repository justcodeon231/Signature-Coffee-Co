'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'Berea Regular',
    text: 'The best latte in East London, hands down. The milk is always textured like silk and Marv and the team make everyone feel at home.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Remote Worker',
    text: 'My favourite coffee spot on Pearce Street. Relaxed timber deck, great fibre WiFi, and proper specialty coffee at a fair price.',
    rating: 5,
  },
  {
    name: 'Leigh-Anne Meyer',
    role: 'Event Organiser',
    text: 'We booked their mobile coffee bar for our weekend tournament and it was the highlight of the evening. Fast service and unreal cappuccinos!',
    rating: 5,
  },
  {
    name: 'David Smith',
    role: 'Local Coffee Lover',
    text: 'A true neighbourhood gem. Grab a warm muffin and a flat white in the morning — you will keep coming back.',
    rating: 5,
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
    const timer = setInterval(() => paginate(1), 5500);
    return () => clearInterval(timer);
  }, [paused, paginate]);

  return (
    <section
      id="reviews"
      className="py-24 bg-coffee-50 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Quote className="w-14 h-14 text-coffee-200 fill-coffee-200" />
          </div>

          <div className="relative min-h-[240px] sm:min-h-[210px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={index}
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
                  {[...Array(reviews[index].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent-sand fill-accent-sand" />
                  ))}
                </div>
                <p className="text-xl sm:text-2xl md:text-3xl font-serif italic mb-7 leading-relaxed text-coffee-900">
                  &ldquo;{reviews[index].text}&rdquo;
                </p>
                <p className="font-bold uppercase tracking-widest text-xs text-coffee-700">
                  &mdash; {reviews[index].name}{' '}
                  <span className="text-coffee-600/70 font-medium">• {reviews[index].role}</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => paginate(-1)}
              className="p-3 rounded-full border border-coffee-900/15 text-coffee-900 hover:bg-coffee-900 hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((rev, i) => (
                <button
                  key={rev.name}
                  type="button"
                  aria-label={`Go to review ${i + 1}`}
                  onClick={() => setSlide([i, i >= index ? 1 : -1])}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === index ? 'w-8 bg-coffee-900' : 'w-2 bg-coffee-900/20 hover:bg-coffee-900/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Next review"
              onClick={() => paginate(1)}
              className="p-3 rounded-full border border-coffee-900/15 text-coffee-900 hover:bg-coffee-900 hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
