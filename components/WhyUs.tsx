'use client';

import { motion } from 'motion/react';
import { Coffee, Utensils, Heart } from 'lucide-react';

import Image from 'next/image';

const reasons = [
  {
    title: 'Coffee',
    description: 'Premium beans. Proper extraction. Perfect milk.',
    details: ['Single origin beans', 'Expertly roasted', 'Micro-foam mastery'],
    icon: Coffee,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1974&auto=format&fit=crop'
  },
  {
    title: 'Food',
    description: 'Fresh breakfasts, lunches, and pastries made daily.',
    details: ['Healthy breakfasts', 'Hearty lunches', 'Artisan pastries'],
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Atmosphere',
    description: 'Work remotely, catch up with friends, or enjoy quiet reading.',
    details: ['Fibre WiFi', 'Comfortable seating', 'Friendly vibes'],
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop'
  }
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Why People Keep Coming Back</h2>
          <p className="text-coffee-900/60 max-w-2xl mx-auto">
            We&apos;re more than just a coffee shop. We&apos;re a community hub built on quality, consistency, and genuine hospitality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative h-64 mb-6 overflow-hidden rounded-2xl">
                <Image
                  src={reason.image}
                  alt={reason.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-2 z-10">
                  <reason.icon className="w-4 h-4 text-coffee-900" />
                  <span className="text-sm font-bold uppercase tracking-wide">{reason.title}</span>
                </div>
              </div>
              <h3 className="text-2xl font-serif mb-3">{reason.title}</h3>
              <p className="text-coffee-900/70 mb-4">{reason.description}</p>
              <ul className="space-y-2">
                {reason.details.map((detail, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-coffee-900/60">
                    <div className="w-1 h-1 bg-accent-sage rounded-full" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
