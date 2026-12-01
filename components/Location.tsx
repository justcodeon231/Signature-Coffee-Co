'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Navigation, CalendarDays, ShoppingBag } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/site-config';

export default function Location() {
  return (
    <section id="location" className="surface-linen py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
              Find Our Café
            </p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-coffee-900">
              Visit Us In Berea
            </h2>

            <div className="space-y-8 flex-grow">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-coffee-50 border border-border-beige flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-coffee-900" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-coffee-900 uppercase tracking-widest text-xs mb-1">
                    Address
                  </h3>
                  <p className="text-coffee-900 font-medium">{siteConfig.address.full}</p>
                  <p className="text-xs text-coffee-900/55 mt-1 leading-relaxed">
                    Conveniently located in central Berea, East London — minutes from Vincent,
                    Stirling, Selborne &amp; Nahoon with easy street parking right outside.
                  </p>
                </div>
              </div>

              {/* Trading Hours + Holiday Notice */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-coffee-50 border border-border-beige flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-coffee-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-sans font-bold text-coffee-900 uppercase tracking-widest text-xs mb-2">
                    Trading Hours
                  </h3>
                  <div className="space-y-1.5 text-sm max-w-xs">
                    {siteConfig.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-6">
                        <span className="text-coffee-900/70">{row.days}</span>
                        <span
                          className={
                            row.closed
                              ? 'font-semibold text-coffee-600/70 italic'
                              : 'font-semibold text-coffee-900'
                          }
                        >
                          {row.time}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Annual Holiday Closure Notice inside Trading Hours */}
                  {siteConfig.holidayNotice.enabled && (
                    <div className="mt-4 p-4 rounded-2xl bg-coffee-100/70 border border-accent-sand/40 flex items-start gap-3 max-w-md">
                      <CalendarDays className="w-4 h-4 text-coffee-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-coffee-900">
                          Annual Holiday Closure ({siteConfig.holidayNotice.dates})
                        </p>
                        <p className="text-xs text-coffee-800/80 mt-1 leading-relaxed">
                          {siteConfig.holidayNotice.fullText}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-coffee-50 border border-border-beige flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-coffee-900" />
                </div>
                <div className="flex flex-col gap-3">
                  <div>
                    <h3 className="font-sans font-bold text-coffee-900 uppercase tracking-widest text-xs mb-1">
                      Contact
                    </h3>
                    <a
                      href={siteConfig.phoneHref}
                      className="text-coffee-900/75 hover:text-coffee-900 font-medium transition-colors"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={siteConfig.phoneHref}
                      className="px-6 py-2.5 bg-coffee-900 text-white rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:bg-coffee-700 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                    <a
                      href={buildWhatsAppUrl('Hi Signature Coffee Co! I have a quick question.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#25D366] text-white rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                    <a
                      href={siteConfig.delivery.uberEatsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#06C167] text-coffee-950 rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:bg-[#05a858] transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Uber Eats
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 w-full py-4 bg-coffee-100 text-coffee-900 rounded-2xl font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-coffee-200 transition-all"
            >
              <Navigation className="w-4 h-4" /> Get Directions to 19 Pearce Street
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-[2rem] overflow-hidden shadow-xl min-h-[420px] border border-border-beige bg-coffee-50"
          >
            <iframe
              title="Signature Coffee Co — 19 Pearce Street, Berea, East London"
              src={siteConfig.address.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
