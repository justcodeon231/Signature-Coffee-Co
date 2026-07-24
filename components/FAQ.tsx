'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'Do you offer takeaway?', a: 'Yes! All our coffee, breakfasts, and pastries are available for takeaway. You can also bring your own reusable cup for a small discount.' },
  { q: 'Can I book tables?', a: 'We generally operate on a first-come, first-served basis for daily visits. However, we do offer private bookings for meetings and events.' },
  { q: 'Do you have high-speed WiFi?', a: 'Absolutely. We have a dedicated high-speed fibre connection available for all our customers. Perfect for remote work or studying.' },
  { q: 'Are you pet friendly?', a: 'We love our furry friends! Well-behaved dogs are welcome in our outdoor seating area.' },
  { q: 'What vegan options do you have?', a: 'We offer Oat, Almond, and Soy milk alternatives. Our menu also includes several vegan-friendly breakfast and lunch options.' },
  { q: 'Is there parking available?', a: 'Yes, there is ample street parking directly in front of the shop and in the surrounding Berea streets.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-coffee-50">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Common Questions</h2>
          <p className="text-coffee-900/60">Everything you need to know before visiting.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-coffee-900/5">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-coffee-50/50 transition-colors"
              >
                <span className="font-bold text-coffee-900">{faq.q}</span>
                {openIndex === i ? <Minus className="w-5 h-5 text-accent-sage" /> : <Plus className="w-5 h-5 text-coffee-900/30" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-coffee-900/60 leading-relaxed border-t border-coffee-900/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
