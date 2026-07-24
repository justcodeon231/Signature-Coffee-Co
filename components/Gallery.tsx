'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import Image from 'next/image';

const categories = ['All', 'Coffee', 'Food', 'People', 'Atmosphere', 'Interior'];

const galleryItems = [
  { id: 1, cat: 'Coffee', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, cat: 'Food', url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=2080&auto=format&fit=crop' },
  { id: 3, cat: 'People', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop' },
  { id: 4, cat: 'Atmosphere', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop' },
  { id: 5, cat: 'Interior', url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop' },
  { id: 6, cat: 'Coffee', url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1974&auto=format&fit=crop' },
  { id: 7, cat: 'Food', url: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=2070&auto=format&fit=crop' },
  { id: 8, cat: 'People', url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=2070&auto=format&fit=crop' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' ? galleryItems : galleryItems.filter(item => item.cat === filter);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Visual Story</h2>
          <p className="text-coffee-900/60 mb-8">Take a look inside our world.</p>
          
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  filter === cat
                    ? 'bg-coffee-900 text-white'
                    : 'bg-coffee-100 text-coffee-900 hover:bg-coffee-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
              >
                <Image 
                  src={item.url} 
                  alt="Gallery item" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-coffee-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-widest">{item.cat}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
