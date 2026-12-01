'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Can I order Signature Coffee Co for delivery?',
    a: 'Yes! You can order our coffees, iced drinks, famous gourmet pies, muffins, and brownies for delivery across East London directly on Uber Eats.',
  },
  {
    q: 'Do you bring your mobile coffee bar to events?',
    a: 'Yes! We are mobile and love travelling to your venue — from padel and sports tournaments to corporate mornings, weddings, markets, and private celebrations around East London. Use our booking form above to request a quote via WhatsApp.',
  },
  {
    q: 'What are your trading hours and holiday dates?',
    a: 'We are open Monday to Friday (07:00 – 17:00) and Saturday (07:30 – 12:00). We are closed on Sundays. Please note we also close for our annual festive break from 20 December until 4 January, reopening on 5 January.',
  },
  {
    q: 'Do you offer takeaway?',
    a: 'Yes! All our coffees, iced drinks, fresh muffins, gourmet pies, and café bites are available for quick takeaway from 19 Pearce Street.',
  },
  {
    q: 'Do you have high-speed WiFi?',
    a: 'Absolutely. We have dedicated fibre WiFi available for our guests — ideal for remote work, meetings, or studying on our timber deck.',
  },
  {
    q: 'What milk alternatives do you offer?',
    a: 'We offer plant-based milk alternatives alongside full cream and low-fat milk so you can enjoy your latte or flat white just the way you like it.',
  },
  {
    q: 'Is there parking available at 19 Pearce Street?',
    a: 'Yes, there is convenient street parking directly outside the café on Pearce Street in Berea.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="surface-linen py-24 scroll-mt-24 border-t border-coffee-700/10">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
            Quick Answers
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-4 text-coffee-950">
            Common Questions
          </h2>
          <p className="text-coffee-800/65">
            Everything you need to know before visiting us or booking our mobile coffee bar.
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
