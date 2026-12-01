'use client';

import { motion } from 'motion/react';
import { Star, Coffee, Croissant, Truck, Wifi } from 'lucide-react';

const craftSignals = [
  { icon: Star, label: '5-Star Berea Favourite' },
  { icon: Coffee, label: 'Coffee Textured to Perfection' },
  { icon: Croissant, label: 'Famous Pies & Moist Muffins' },
  { icon: Truck, label: 'Mobile Event Espresso Bar' },
  { icon: Wifi, label: 'Timber Deck & Fibre WiFi' },
];

export default function TrustBar() {
  return (
    <section className="surface-stone py-5 border-y border-coffee-700/12">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3">
          {craftSignals.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="flex items-center gap-2.5 text-coffee-800"
            >
              <item.icon className="w-4 h-4 text-coffee-700 shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em]">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
