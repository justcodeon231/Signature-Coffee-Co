'use client';

import { motion } from 'motion/react';
import { Star, Coffee, Croissant, Truck, ShoppingBag } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const craftSignals = [
  { icon: Star, label: '4.8★ Rated on Uber Eats', href: siteConfig.delivery.uberEatsUrl },
  { icon: Coffee, label: 'Coffee Textured to Perfection' },
  { icon: Croissant, label: 'Famous Pies & Moist Muffins' },
  { icon: Truck, label: 'Mobile Event Espresso Bar' },
  { icon: ShoppingBag, label: 'Delivery via Uber Eats', href: siteConfig.delivery.uberEatsUrl },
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
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-coffee-800 hover:text-coffee-950 transition-colors"
                >
                  <item.icon className="w-4 h-4 text-[#05944F] shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] underline decoration-coffee-700/30 underline-offset-4">
                    {item.label}
                  </span>
                </a>
              ) : (
                <div className="flex items-center gap-2.5 text-coffee-800">
                  <item.icon className="w-4 h-4 text-coffee-700 shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em]">
                    {item.label}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
