'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';

const menuData = {
  Coffee: [
    { name: 'Espresso', desc: 'Single shot of our house blend.', price: 'R25', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Double Espresso', desc: 'A potent double shot of excellence.', price: 'R30', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Americano', desc: 'Double espresso with hot water.', price: 'R32', image: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Flat White', desc: 'Silky smooth double shot.', price: 'R38', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Cappuccino', desc: 'Rich espresso, velvety milk.', price: 'R38', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Latte', desc: 'Creamy espresso and steamed milk.', price: 'R40', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2157&auto=format&fit=crop' },
    { name: 'Mochaccino', desc: 'Espresso with rich chocolate and milk.', price: 'R45', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=2026&auto=format&fit=crop' },
  ],
  Drinks: [
    { name: 'Hot Chocolate', desc: 'Rich Belgian chocolate cocoa.', price: 'R40', image: 'https://images.unsplash.com/photo-1544787210-22bb8445797b?q=80&w=2042&auto=format&fit=crop' },
    { name: 'White Hot Chocolate', desc: 'Sweet and creamy white cocoa.', price: 'R45', image: 'https://images.unsplash.com/photo-1544787210-22bb8445797b?q=80&w=2042&auto=format&fit=crop' },
    { name: 'Chai Latte', desc: 'Spiced tea with steamed milk.', price: 'R42', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Tea', desc: 'Rooibos, Ceylon, or Earl Grey.', price: 'R28', image: 'https://images.unsplash.com/photo-1544787210-22bb8445797b?q=80&w=2042&auto=format&fit=crop' },
  ],
  Food: [
    { name: 'Fresh Breakfast', desc: 'Hearty morning meals served until 11:30 AM.', price: 'Various', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Gourmet Pies', desc: 'Baked fresh daily with premium fillings.', price: 'R45', image: 'https://images.unsplash.com/photo-1601000938259-9e92002320b2?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Pastries', desc: 'Croissants, Danishes, and Muffins baked fresh.', price: 'R28', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=2026&auto=format&fit=crop' },
    { name: 'Cakes', desc: 'Ask about our exquisite daily selection.', price: 'Daily', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Desserts', desc: 'Brownies, Tartlets, and Homemade Cookies.', price: 'Various', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Light Lunches', desc: 'Freshly toasted sandwiches and seasonal salads.', price: 'Various', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=2080&auto=format&fit=crop' },
  ]
};

export default function FeaturedMenu() {
  const [activeTab, setActiveTab] = useState('Coffee');

  return (
    <section className="py-24 bg-coffee-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-border-beige pb-10">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-4 leading-tight">Our Curated Menu</h2>
            <p className="text-coffee-600 text-[10px] uppercase font-bold tracking-[0.3em]">Specialty selections • Crafted Daily</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {Object.keys(menuData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-coffee-700 text-white shadow-lg shadow-coffee-700/20 scale-105'
                    : 'bg-white text-coffee-600 border border-border-beige hover:border-coffee-700 hover:text-coffee-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          <AnimatePresence mode="wait">
            {menuData[activeTab as keyof typeof menuData].map((item, i) => (
              <motion.div
                key={`${activeTab}-${item.name}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ 
                  delay: i * 0.05,
                  duration: 0.4,
                  ease: "easeOut"
                }}
                className="group flex flex-col pb-4 border-b border-dotted border-border-beige"
              >
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-lg font-bold text-coffee-800 tracking-tight group-hover:text-coffee-700 transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex-1 mx-4 mb-1.5 border-b border-dotted border-coffee-100 group-hover:border-accent-sand transition-colors" />
                  <span className="font-serif italic text-coffee-700 font-medium">
                    {item.price}
                  </span>
                </div>
                <p className="text-coffee-600 text-xs leading-relaxed max-w-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center mt-20">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-coffee-700 text-white rounded font-bold uppercase text-xs tracking-[0.2em] hover:bg-coffee-900 transition-all shadow-xl shadow-coffee-900/10"
          >
            Download Full Menu PDF
          </motion.button>
        </div>
      </div>
    </section>
  );
}
