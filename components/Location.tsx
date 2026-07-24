'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Visit Us In Berea</h2>
            <div className="space-y-8 flex-grow">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-coffee-50 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-coffee-900" />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 uppercase tracking-widest text-sm mb-1">Address</h4>
                  <p className="text-coffee-900/60">123 Chamberlain Rd, Berea, East London, 5241</p>
                  <p className="text-xs text-coffee-900/40 mt-1">Nearby landmarks: Berea Mall, Selborne College</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-coffee-50 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-coffee-900" />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 uppercase tracking-widest text-sm mb-1">Trading Hours</h4>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-coffee-900/60">
                    <span>Monday - Friday</span>
                    <span>07:00 - 17:00</span>
                    <span>Saturday</span>
                    <span>08:00 - 14:00</span>
                    <span>Sunday</span>
                    <span>08:00 - 13:00</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-coffee-50 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-coffee-900" />
                </div>
                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="font-bold text-coffee-900 uppercase tracking-widest text-sm mb-1">Contact</h4>
                    <p className="text-coffee-900/60">+27 43 721 1234</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-6 py-2 bg-coffee-900 text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                      <Phone className="w-3 h-3" /> Call
                    </button>
                    <button className="px-6 py-2 bg-[#25D366] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                      <MessageSquare className="w-3 h-3" /> WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <button className="mt-12 w-full py-5 bg-coffee-100 text-coffee-900 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-coffee-200 transition-all">
              <Navigation className="w-5 h-5" /> Get Directions
            </button>
          </div>
          
          <div className="rounded-[2rem] overflow-hidden shadow-xl min-h-[400px] border border-coffee-900/5">
            {/* Simple Map Placeholder */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13264.444318712792!2d27.89668511738281!3d-32.99111109999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e66e1b782974f87%3A0x67341e9768656608!2sBerea%2C%20East%20London%2C%205241!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
