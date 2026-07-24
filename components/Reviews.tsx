'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  { name: 'Sarah Jenkins', text: 'The best latte in East London, hands down. The milk is always perfectly textured and the beans are exceptional.', rating: 5 },
  { name: 'Michael Chen', text: 'My favourite coffee shop in Berea. The atmosphere is perfect for getting work done, and the staff are so friendly.', rating: 5 },
  { name: 'Leigh-Anne Meyer', text: 'The breakfasts are incredible! Highly recommend the Eggs Benedict. Always fresh and beautifully presented.', rating: 5 },
  { name: 'David Smith', text: 'A true neighborhood gem. Every time I visit, I feel like a regular. Proper specialty coffee at a fair price.', rating: 5 },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-coffee-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Quote className="w-16 h-16 text-coffee-100 fill-coffee-100" />
          </div>
          
          <div className="relative h-64 md:h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(reviews[index].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed">
                  &quot;{reviews[index].text}&quot;
                </p>
                <p className="font-bold uppercase tracking-widest text-sm text-accent-sage">
                  &mdash; {reviews[index].name}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={() => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
              className="p-3 rounded-full border border-coffee-900/10 hover:bg-coffee-900 hover:text-white transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % reviews.length)}
              className="p-3 rounded-full border border-coffee-900/10 hover:bg-coffee-900 hover:text-white transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
