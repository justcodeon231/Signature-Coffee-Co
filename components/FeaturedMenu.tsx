'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Download, ShoppingBag, Flame, Star } from 'lucide-react';
import { siteConfig, menuData, type MenuCategory } from '@/lib/site-config';

const categories = Object.keys(menuData) as MenuCategory[];

const categoryShowcase: Record<MenuCategory, { image: string; alt: string; note: string }> = {
  Coffee: {
    image: '/images/coffee-double-latte.jpg',
    alt: 'Handcrafted Signature Coffee Co glass lattes with velvety latte art',
    note: 'Pulled fresh from our house roast & textured to silky micro-foam.',
  },
  Iced: {
    image: '/images/coffee-iced-latte.jpg',
    alt: 'Chilled iced latte in Berea sunshine',
    note: 'Iced coffees, iced lattes, chilled chocolates & creamy milkshakes.',
  },
  Pies: {
    image: '/images/food-cafe-spread.jpg',
    alt: 'Famous savoury pies, sausage rolls, muffins, and specialty coffee',
    note: 'Known across Berea for our flaky, hearty gourmet pies & classic sausage rolls.',
  },
  'Non-Coffee & Tea': {
    image: '/images/food-spread-matcha.jpg',
    alt: 'Hot chocolate, spiced chai, and freshly brewed teas at Signature Coffee Co',
    note: 'Velvety white & dark hot chocolates, spiced chai, and freshly brewed teas.',
  },
  Desserts: {
    image: '/images/story-sign-muffin.jpg',
    alt: 'Freshly baked golden muffin at the Signature Coffee Co wooden counter',
    note: 'Moist, tender daily muffins & rich chocolate brownies baked fresh.',
  },
};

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
    <section id="menu" className="surface-linen py-28 scroll-mt-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-14 gap-8">
          <div className="max-w-2xl">
            <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
              The Menu Atelier · 19 Pearce Street, Berea · Uber Eats East London
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-coffee-950 leading-[0.98] mb-3">
              Crafted Daily, Delivered Fresh
            </h2>
            <p className="text-coffee-700/80 text-sm sm:text-base leading-relaxed">
              Stopping in from Berea, Vincent, or Stirling—or ordering coffee and gourmet pies on
              Uber Eats in East London? Every cup is textured to perfection and every pie is baked
              golden.
            </p>
          </div>

          {/* Apple-Style Segmented Glass Control */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-3xl sm:rounded-full surface-glass">
            {categories.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-coffee-50' : 'text-coffee-700 hover:text-coffee-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-coffee-900 rounded-full shadow-md"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Architectural Atelier: Dynamic Visual Stage + Precision Ledger */}
        <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Sticky Dynamic Photo Showcase */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] rounded-[2.25rem] overflow-hidden shadow-2xl shadow-coffee-950/15 border border-coffee-700/12 bg-coffee-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={categoryShowcase[activeTab].image}
                    alt={categoryShowcase[activeTab].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/85 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 left-5 right-5 surface-glass-dark rounded-2xl p-5 text-white">
                <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-accent-sand mb-1.5">
                  {activeTab} Selection
                </span>
                <p className="text-sm text-white/85 leading-relaxed">
                  {categoryShowcase[activeTab].note}
                </p>
              </div>
            </div>
          </div>

          {/* Right Menu Ledger */}
          <div className="lg:col-span-7">
            <div className="surface-glass rounded-[2.25rem] p-7 sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: direction * 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -22 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="divide-y divide-coffee-700/10"
                >
                  {menuData[activeTab].map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.28 }}
                      className="group py-4 first:pt-1 last:pb-1 transition-colors"
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg sm:text-xl font-serif text-coffee-950 group-hover:text-coffee-700 transition-colors">
                            {item.name}
                          </h3>
                          {item.tag === 'Popular' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-sand/25 text-coffee-900 text-[9px] font-bold uppercase tracking-widest">
                              <Star className="w-2.5 h-2.5 fill-accent-sand text-accent-sand" />
                              Popular
                            </span>
                          )}
                          {item.tag === 'Spicy' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-600/15 text-orange-800 text-[9px] font-bold uppercase tracking-widest">
                              <Flame className="w-2.5 h-2.5 text-orange-600" />
                              Spicy
                            </span>
                          )}
                        </div>
                        <div className="flex-1 border-b border-dotted border-coffee-700/20 group-hover:border-accent-sand transition-colors min-w-[24px]" />
                        <span className="font-sans text-sm sm:text-base font-bold text-coffee-800 tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-coffee-600 text-xs sm:text-sm leading-relaxed max-w-lg">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Action Bar: Order on Uber Eats + Download Branded PDF */}
              <div className="mt-8 pt-6 border-t border-coffee-700/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5">
                <a
                  href={siteConfig.delivery.uberEatsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#06C167] text-coffee-950 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#05a858] transition-colors shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order on Uber Eats
                </a>

                <a
                  href={siteConfig.delivery.menuPdfPath}
                  download="Signature-Coffee-Co-Menu.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-coffee-900 text-coffee-50 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-coffee-700 transition-colors shadow-md"
                >
                  <Download className="w-4 h-4 text-accent-sand" />
                  Download Menu PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
