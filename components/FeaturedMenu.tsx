'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { menuData, buildWhatsAppUrl, type MenuCategory } from '@/lib/site-config';

const categories = Object.keys(menuData) as MenuCategory[];

export default function FeaturedMenu() {
  const [activeTab, setActiveTab] = useState<MenuCategory>('Coffee');
  const [direction, setDirection] = useState(1);

  const handleTabChange = (nextTab: MenuCategory) => {
    const currentIdx = categories.indexOf(activeTab);
    const nextIdx = categories.indexOf(nextTab);
    setDirection(nextIdx >= currentIdx ? 1 : -1);
    setActiveTab(nextTab);
  };

  return (
    <section id="menu" className="py-24 bg-coffee-50 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 border-b border-border-beige pb-10">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-4 leading-tight text-coffee-900">
              Our Curated Menu
            </h2>
            <p className="text-coffee-600 text-[10px] uppercase font-bold tracking-[0.3em]">
              Coffee textured to perfection • Crafted daily in Berea
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-full border border-border-beige">
            {categories.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`relative px-7 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-coffee-600 hover:text-coffee-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-coffee-700 rounded-full shadow-md shadow-coffee-700/20"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8"
          >
            {menuData[activeTab].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.035, duration: 0.3 }}
                className="group flex flex-col pb-4 border-b border-dotted border-border-beige"
              >
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-lg font-bold text-coffee-800 tracking-tight group-hover:text-coffee-700 transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex-1 mx-4 mb-1.5 border-b border-dotted border-coffee-200 group-hover:border-accent-sand transition-colors" />
                  <span className="font-serif italic text-coffee-700 font-semibold text-base">
                    {item.price}
                  </span>
                </div>
                <p className="text-coffee-600 text-xs leading-relaxed max-w-md">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="text-center mt-16">
          <a
            href={buildWhatsAppUrl(
              "Hi Signature Coffee Co! I'd love to check today's fresh bakes and menu specials."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-coffee-700 text-white rounded font-bold uppercase text-xs tracking-[0.2em] hover:bg-coffee-900 transition-all shadow-xl shadow-coffee-900/10"
          >
            <MessageSquare className="w-4 h-4 text-accent-sand" />
            Ask About Today&apos;s Specials
          </a>
        </div>
      </div>
    </section>
  );
}
