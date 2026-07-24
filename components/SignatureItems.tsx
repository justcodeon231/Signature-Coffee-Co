'use client';

import { motion } from 'motion/react';
import { Star, Heart, Award, ThumbsUp } from 'lucide-react';

const signatures = [
  { name: 'The Signature Latte', tag: 'Most Ordered', icon: Star, color: 'bg-yellow-100 text-yellow-800' },
  { name: 'Breakfast Special', tag: 'Staff Pick', icon: Award, color: 'bg-blue-100 text-blue-800' },
  { name: 'Fresh Croissants', tag: 'Fresh Daily', icon: Heart, color: 'bg-pink-100 text-pink-800' },
  { name: 'House Cheesecake', tag: 'Customer Favourite', icon: ThumbsUp, color: 'bg-green-100 text-green-800' },
];

export default function SignatureItems() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Heroes</h2>
          <p className="text-coffee-900/60">The items that defined our neighborhood reputation.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatures.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-coffee-900/5 bg-coffee-50/30 flex flex-col items-center text-center group hover:bg-coffee-100 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 bg-white shadow-sm group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6 text-coffee-900" />
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 ${item.color}`}>
                {item.tag}
              </span>
              <h3 className="text-xl font-serif">{item.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
