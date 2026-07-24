'use client';

import { motion } from 'motion/react';

export default function OurStory() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2042&auto=format&fit=crop"
                alt="Founder of Signature Coffee Co"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-coffee-100 rounded-full flex flex-col items-center justify-center text-coffee-900 border-8 border-white hidden md:flex">
              <span className="text-4xl font-serif font-bold italic">Est.</span>
              <span className="text-2xl font-bold">2018</span>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">It Started With A Single Bean</h2>
            <div className="space-y-6 text-coffee-900/70 text-lg leading-relaxed">
              <p>
                Founded in 2018, Signature Coffee Co was born out of a simple love for the craft. We believed that Berea deserved more than just a quick caffeine fix&mdash;it deserved a destination.
              </p>
              <p>
                Our journey began with a mission to bridge the gap between specialty coffee culture and neighbourhood hospitality. We source only the finest single-origin beans and treat every cup as a work of art.
              </p>
              <p className="font-serif italic text-2xl text-coffee-900 mt-8">
                &quot;We don&apos;t just serve coffee; we serve moments of peace in a busy world.&quot;
              </p>
              <div className="flex items-center gap-4 pt-6">
                <div className="w-12 h-12 rounded-full bg-coffee-900 flex items-center justify-center text-white font-serif italic text-xl">SC</div>
                <div>
                  <p className="font-bold text-coffee-900 uppercase tracking-widest text-sm">Signature Coffee Co Team</p>
                  <p className="text-xs text-coffee-900/50">Quality • Community • Hospitality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
