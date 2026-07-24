'use client';

import { motion } from 'motion/react';
import { Star, Coffee, Croissant, Wifi, Users, ShoppingBag, CreditCard, Map } from 'lucide-react';

const trustItems = [
  { icon: Star, text: '4.8+ Rating', sub: '★★★★★' },
  { icon: Coffee, text: 'Thousands served', sub: 'Expert extraction' },
  { icon: Croissant, text: 'Fresh Daily', sub: 'Handmade pastries' },
  { icon: Wifi, text: 'Free Fiber WiFi', sub: 'Work friendly' },
  { icon: Users, text: 'Indoor Seating', sub: 'Warm atmosphere' },
  { icon: ShoppingBag, text: 'Takeaways', sub: 'Quick service' },
  { icon: CreditCard, text: 'Card Payments', sub: 'Seamless checkout' },
  { icon: Map, text: 'Google Maps', sub: 'Top rated' },
];

export default function TrustBar() {
  return (
    <section className="bg-coffee-50 py-8 overflow-hidden border-b border-border-beige">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {trustItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center text-center group"
            >
              <item.icon className="w-5 h-5 text-accent-sand mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-widest">{item.text}</p>
              <p className="text-coffee-600 text-[9px] uppercase font-medium">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
