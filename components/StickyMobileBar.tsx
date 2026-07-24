'use client';

import { motion } from 'motion/react';
import { Phone, MessageSquare, Navigation } from 'lucide-react';

export default function StickyMobileBar() {
  return (
    <div className="fixed bottom-6 left-6 right-6 z-50 md:hidden">
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2, type: 'spring', damping: 20 }}
        className="bg-white border border-border-beige rounded-full p-2 shadow-2xl flex items-center justify-between gap-1"
      >
        <a 
          href="tel:+27662144637"
          className="flex-1 py-3 bg-coffee-50 rounded-full flex items-center justify-center gap-2 hover:bg-coffee-100 transition-all"
        >
          <Phone className="w-4 h-4 text-coffee-700" />
          <span className="text-[9px] font-bold uppercase tracking-widest text-coffee-700">Call</span>
        </a>
        <a 
          href="https://wa.me/27662144637"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-[#25D366] rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all"
        >
          <MessageSquare className="w-4 h-4 text-white" />
          <span className="text-[9px] font-bold uppercase tracking-widest text-white">WhatsApp</span>
        </a>
        <button className="flex-1 py-3 bg-black rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-all">
          <Navigation className="w-4 h-4 text-white" />
          <span className="text-[9px] font-bold uppercase tracking-widest text-white">Directions</span>
        </button>
      </motion.div>
    </div>
  );
}
