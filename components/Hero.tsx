'use client';

import { motion } from 'motion/react';
import { Coffee, Croissant, Star, MapPin, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop"
          alt="Cinematic Coffee Shop"
          fill
          className="object-cover brightness-50"
          priority
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-serif mb-6 leading-[0.95] font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Signature Coffee Co: Neighbourhood Excellence
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl mb-10 text-white/80 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Specialty coffee, handcrafted breakfasts, fresh pastries and a warm atmosphere you&apos;ll keep coming back to.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button className="px-10 py-4 bg-accent-sand text-coffee-900 rounded font-bold uppercase text-xs tracking-widest hover:bg-white transition-all shadow-sm">
              View Menu
            </button>
            <button className="px-10 py-4 bg-transparent border border-white/30 text-white rounded font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all">
              Get Directions
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Badges */}
      <div className="absolute bottom-10 left-10 hidden lg:flex flex-col gap-2 z-20">
        {[
          { text: '☕ Specialty Coffee' },
          { text: '🥐 Fresh Daily' },
          { text: '⭐ Local Favourite' },
          { text: '📍 Berea' },
        ].map((badge, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + (i * 0.1), duration: 0.5 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-tighter text-white"
          >
            <span className="font-bold">{badge.text}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
