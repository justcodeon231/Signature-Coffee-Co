'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Instagram, Facebook, MessageSquare } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const socialPosts = [
  { src: '/images/coffee-double-latte.jpg', alt: 'Double glass lattes with signature art' },
  { src: '/images/story-sign-muffin.jpg', alt: 'Freshly baked muffin at Signature Coffee Co' },
  { src: '/images/mobile-padel-bar.jpg', alt: 'Mobile espresso bar at the padel court' },
  { src: '/images/coffee-branded-mugs.jpg', alt: 'Signature Coffee Co branded mugs' },
  { src: '/images/food-cafe-spread.jpg', alt: 'Café spread with pies, muffins and coffee' },
  { src: '/images/coffee-iced-latte.jpg', alt: 'Iced latte in Berea sunshine' },
  { src: '/images/mobile-venue-bar.jpg', alt: 'Mobile coffee station setup for an event' },
  { src: '/images/coffee-ripple-cup.jpg', alt: 'Takeaway cappuccino with rosetta latte art' },
  { src: '/images/cafe-deck-seating.jpg', alt: 'Warm wooden deck at 19 Pearce Street' },
];

export default function InstagramFeed() {
  return (
    <section id="social" className="surface-stone py-24 scroll-mt-24 border-t border-coffee-700/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <Instagram className="w-8 h-8" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-3 text-coffee-900">
            Follow Our Journey
          </h2>
          <p className="text-coffee-900/60 mb-8 max-w-md mx-auto">
            Daily pours from 19 Pearce Street and behind-the-scenes from our mobile coffee bar
            pop-ups around East London.
          </p>

          {/* Social Media Page Links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-coffee-900 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-coffee-700 transition-all shadow-md"
            >
              <Instagram className="w-4 h-4 text-accent-sand" />
              {siteConfig.socials.instagram.handle}
            </a>
            <a
              href={siteConfig.socials.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-coffee-50 text-coffee-900 border border-border-beige rounded-full font-bold uppercase tracking-widest text-xs hover:border-coffee-900 transition-all"
            >
              <Facebook className="w-4 h-4 text-coffee-700" />
              {siteConfig.socials.facebook.handle}
            </a>
            <a
              href={siteConfig.socials.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-[#25D366]/10 text-[#128C7E] border border-[#25D366]/30 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#25D366] hover:text-white transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-4 max-w-4xl mx-auto">
          {socialPosts.map((post, i) => (
            <motion.a
              key={post.src}
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              className="aspect-square rounded-xl overflow-hidden group relative cursor-pointer shadow-sm block"
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                sizes="(max-width: 768px) 33vw, 280px"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-coffee-900/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
