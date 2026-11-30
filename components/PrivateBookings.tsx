'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  PartyPopper,
  Trophy,
  Store,
  Send,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/site-config';

const eventHighlights = [
  { title: 'Corporate & Conferences', icon: Briefcase },
  { title: 'Sports & Padel Events', icon: Trophy },
  { title: 'Weddings & Birthdays', icon: PartyPopper },
  { title: 'Markets & Pop-Ups', icon: Store },
];

const mobileBarSlides = [
  {
    src: '/images/mobile-padel-bar.jpg',
    title: 'Padel & Sports Tournaments',
    subtitle: 'Full Italian espresso bar set up courtside — day or night.',
  },
  {
    src: '/images/mobile-venue-bar.jpg',
    title: 'Corporate, Church & Venue Functions',
    subtitle: 'Clean, tailored mobile coffee station ready for your guests.',
  },
  {
    src: '/images/mobile-astoria-bar.jpg',
    title: 'Private Bookings & Pop-Ups',
    subtitle: 'Freshly ground beans, silky micro-foam, wherever you gather.',
  },
];

export default function PrivateBookings() {
  const [slide, setSlide] = useState(0);
  const [direction, setSlideDirection] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    event: 'Corporate Function',
    venue: '',
    date: '',
    guests: '',
    message: '',
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideDirection(1);
      setSlide((prev) => (prev + 1) % mobileBarSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const goSlide = (nextIdx: number, dir: number) => {
    setSlideDirection(dir);
    setSlide(nextIdx);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      'Hi Signature Coffee Co,',
      '',
      "I'd like to book your Mobile Coffee Bar / Private Event service:",
      '',
      `Name: ${formData.name}`,
      `Event Type: ${formData.event}`,
      `Event Venue / Location: ${formData.venue || 'TBC'}`,
      `Preferred Date: ${formData.date}`,
      `Est. Guests: ${formData.guests || 'TBC'}`,
      '',
      `Notes: ${formData.message || 'None'}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="mobile-events"
      className="py-24 bg-coffee-900 text-white overflow-hidden relative scroll-mt-24"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-coffee-800 -skew-x-12 translate-x-1/4 z-0 opacity-50 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-20 items-center">
          <div>
            <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-4">
              Mobile Coffee Bar &amp; Private Bookings
            </p>
            <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
              We Bring Signature Coffee To Your Event
            </h2>
            <p className="text-white/75 text-base md:text-lg mb-8 max-w-xl leading-relaxed">
              We don&apos;t wait for the crowd to come to us — we take our espresso bar on the road.
              Book Signature Coffee Co to pop up at your venue anywhere in East London, with
              barista-crafted espresso drinks, hot chocolate, chai, and fresh treats.
            </p>

            {/* Event Type Pills */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {eventHighlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3"
                >
                  <item.icon className="w-4 h-4 text-accent-sand shrink-0" />
                  <span className="text-xs font-semibold text-white/90">{item.title}</span>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleWhatsAppSubmit}
              className="space-y-4 bg-white/5 p-6 sm:p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white placeholder:text-white/35"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-2">
                    Event Type
                  </label>
                  <select
                    value={formData.event}
                    onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                    className="w-full px-5 py-3.5 bg-coffee-800 border border-white/10 rounded-2xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white"
                  >
                    <option>Corporate Function</option>
                    <option>Sports / Padel Event</option>
                    <option>Wedding / Celebration</option>
                    <option>Market / Pop-Up</option>
                    <option>Private Gathering</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-2">
                  Event Location / Venue
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-white/35 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    placeholder="Where should we bring the coffee bar?"
                    className="w-full pl-11 pr-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white placeholder:text-white/35"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-2">
                    Estimated Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 50"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent-sand transition-colors text-sm text-white placeholder:text-white/35"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 ml-2">
                  Event Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about timings, power access, or any special requests..."
                  className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent-sand transition-colors resize-none text-sm text-white placeholder:text-white/35"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-accent-sand text-coffee-900 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-black/20 mt-2 cursor-pointer"
              >
                Book Mobile Coffee Bar via WhatsApp <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Real Mobile Coffee Bar Slideshow */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 bg-coffee-800">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={mobileBarSlides[slide].src}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -50 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={mobileBarSlides[slide].src}
                    alt={mobileBarSlides[slide].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/85 via-coffee-900/15 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Caption & Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-accent-sand/20 border border-accent-sand/40 text-accent-sand text-[10px] font-bold uppercase tracking-widest mb-2">
                    On Location
                  </span>
                  <h3 className="text-2xl font-serif text-white mb-1">
                    {mobileBarSlides[slide].title}
                  </h3>
                  <p className="text-white/75 text-xs sm:text-sm max-w-sm">
                    {mobileBarSlides[slide].subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous setup photo"
                    onClick={() =>
                      goSlide(
                        (slide - 1 + mobileBarSlides.length) % mobileBarSlides.length,
                        -1
                      )
                    }
                    className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white hover:bg-accent-sand hover:text-coffee-900 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next setup photo"
                    onClick={() => goSlide((slide + 1) % mobileBarSlides.length, 1)}
                    className="p-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white hover:bg-accent-sand hover:text-coffee-900 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Slide Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {mobileBarSlides.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`View mobile bar photo ${i + 1}`}
                  onClick={() => goSlide(i, i >= slide ? 1 : -1)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    slide === i ? 'w-8 bg-accent-sand' : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
