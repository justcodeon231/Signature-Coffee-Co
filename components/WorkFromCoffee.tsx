'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Wifi, Zap, Wind, Coffee, Sofa } from 'lucide-react';

const amenities = [
  { title: 'Fast Fibre WiFi', icon: Wifi },
  { title: 'Charging Ports', icon: Zap },
  { title: 'Relaxed Deck', icon: Wind },
  { title: 'Great Coffee', icon: Coffee },
  { title: 'Comfy Seating', icon: Sofa },
];

export default function WorkFromCoffee() {
  return (
    <section className="surface-linen py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="surface-espresso rounded-[2.5rem] p-10 md:p-16 overflow-hidden relative text-center flex flex-col items-center shadow-2xl border border-white/10"
        >
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-white leading-tight">
              Work From Coffee?
            </h2>
            <p className="text-white/75 text-sm md:text-base mb-8 leading-relaxed">
              Looking for a quiet coffee shop with free fibre WiFi in Berea, East London? Settle in
              on our Pearce Street timber deck with charging ports, high-speed internet, and freshly
              pulled specialty espresso — right around the corner from Vincent, Selborne, and
              Stirling.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
              {amenities.map((item) => (
                <div key={item.title} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-accent-sand" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/85">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="text-accent-sand text-xs font-bold uppercase tracking-widest underline decoration-2 underline-offset-8 hover:text-white transition-colors"
            >
              Visit Us at 19 Pearce Street
            </Link>
          </div>

          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#fff_1px,transparent_0)] bg-[length:20px_20px]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
