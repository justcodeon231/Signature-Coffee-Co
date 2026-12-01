'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Can I order Signature Coffee Co coffee and pies on Uber Eats in East London?',
    a: 'Yes! You can order our specialty coffees, iced lattes, famous gourmet pies (Lamb Curry, Beef Beer & Bacon, Cheese Chicken & Jalapeño), muffins, and brownies for delivery across Berea, Vincent, Stirling, Nahoon, and East London directly on Uber Eats.',
  },
  {
    q: 'Can I hire your mobile coffee bar for an event in East London or the Eastern Cape?',
    a: 'Absolutely. We travel to your venue with our commercial Italian espresso machine, grinder, fresh beans, and baristas — ideal for padel and sports tournaments, corporate functions, weddings, markets, and private celebrations across East London and the Eastern Cape.',
  },
  {
    q: 'What are Signature Coffee Co’s trading hours in Berea, East London?',
    a: 'We are open Monday to Friday (07:00 – 17:00) and Saturday (07:30 – 12:00), and closed on Sundays. Please note we also close for our annual festive break from 20 December until 4 January, reopening on 5 January.',
  },
  {
    q: 'Where is Signature Coffee Co located and is there parking on Pearce Street?',
    a: 'You will find us at 19 Pearce Street, Berea, East London, 5241 — just minutes from Vincent, Stirling, and Selborne, with convenient street parking directly outside the café.',
  },
  {
    q: 'Does Signature Coffee Co have free fibre WiFi for working in Berea?',
    a: 'Yes! We offer dedicated high-speed fibre WiFi and comfortable timber-deck seating, making Signature Coffee Co a favourite work-friendly coffee shop in Berea for remote workers, freelancers, and students.',
  },
  {
    q: 'What pies, muffins, and milk options do you serve?',
    a: 'We are known in East London for our Lamb Curry, Beef Beer & Bacon, Cheese Chicken & Jalapeño, and Cheese Grilled pies, classic sausage rolls, moist freshly baked muffins, rich brownies, and velvety espresso drinks with dairy and plant-based milk alternatives.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="surface-linen py-24 scroll-mt-24 border-t border-coffee-700/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
            Quick Answers · Berea, East London
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-coffee-950">
            Common Questions
          </h2>
          <p className="text-coffee-800/65">
            Everything you need to know about visiting our Berea coffee shop, ordering on Uber Eats,
            or hiring our mobile espresso bar in East London.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className="surface-glass rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-coffee-50/60 transition-colors cursor-pointer"
                >
                  <span className="font-bold text-coffee-900 text-sm sm:text-base">{faq.q}</span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 text-accent-sand shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-coffee-900/35 shrink-0" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-6 text-coffee-900/70 text-sm sm:text-base leading-relaxed border-t border-border-beige/60 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
