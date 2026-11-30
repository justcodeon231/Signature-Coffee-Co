'use client';

import { motion } from 'motion/react';
import { Phone, MessageSquare, Navigation } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function StickyMobileBar() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1.2, type: 'spring', damping: 22 }}
        className="bg-white/95 backdrop-blur-md border border-border-beige rounded-full p-2 shadow-2xl flex items-center justify-between gap-1.5"
      >
        <a
          href={siteConfig.phoneHref}
          className="flex-1 py-3 bg-coffee-50 rounded-full flex items-center justify-center gap-2 hover:bg-coffee-100 transition-all"
        >
          <Phone className="w-4 h-4 text-coffee-700" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-coffee-700">
            Call
          </span>
        </a>
        <a
          href={siteConfig.socials.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-[#25D366] rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all"
        >
          <MessageSquare className="w-4 h-4 text-white" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">
            WhatsApp
          </span>
        </a>
        <a
          href={siteConfig.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-coffee-900 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all"
        >
          <Navigation className="w-4 h-4 text-accent-sand" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">
            Directions
          </span>
        </a>
      </motion.div>
    </div>
  );
}
