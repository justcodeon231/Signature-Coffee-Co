'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { siteConfig } from '@/lib/site-config';

export default function OurStory() {
  return (
    <section id="story" className="surface-linen py-28 overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Story Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/story-sign-muffin.jpg"
                alt="Signature Coffee Co wooden counter and freshly baked muffin in Berea, East London"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Official Est. 2025 Brand Stamp */}
            <div className="absolute -top-8 -right-6 w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden bg-white border-8 border-white shadow-xl hidden sm:block">
              <Image
                src="/images/logo-emblem.jpg"
                alt="Signature Coffee Co — Coffee Textured to Perfection — Est. 2025"
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>

            {/* Inset Branded Mug Accent */}
            <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-3xl overflow-hidden border-4 border-white shadow-xl hidden md:block">
              <Image
                src="/images/coffee-branded-mugs.jpg"
                alt="Signature Coffee Co ceramic mugs served on a wooden tray"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Marv's Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-4">
              Our Story • Est. {siteConfig.established}
            </p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-coffee-900 leading-tight">
              Marv&apos;s Craft: Coffee Textured to Perfection
            </h2>
            <div className="space-y-5 text-coffee-900/75 text-base md:text-lg leading-relaxed">
              <p>
                Wondering where to find the best specialty coffee in Berea, East London? Founded in{' '}
                {siteConfig.established} by <strong className="text-coffee-900 font-semibold">Marv</strong>,
                Signature Coffee Co grew out of a genuine love for Italian espresso and the
                easy-going warmth of the Eastern Cape. Right from our wooden counter at{' '}
                <strong className="text-coffee-900 font-semibold">19 Pearce Street in Berea</strong>{' '}
                (minutes from Vincent, Stirling, and Selborne), the goal has always been simple:
                dial in every shot, texture every pour to silky perfection, and greet every guest
                like a regular.
              </p>
              <p>
                What started as a sunlit timber-deck coffee shop in East London — pairing velvety
                flat whites, cappuccinos, and iced lattes with moist daily muffins and famous Lamb
                Curry, Beef, Beer &amp; Bacon, and Chicken Jalapeño pies — soon grew beyond four
                walls. Today, Marv and the team also bring that exact café standard on the road with
                our mobile coffee bar for padel tournaments, corporate mornings, weddings, and
                private events across Nahoon, Beacon Bay, and the Eastern Cape.
              </p>
              <blockquote className="font-serif italic text-2xl text-coffee-900 border-l-4 border-accent-sand pl-6 py-1 my-8">
                &ldquo;Whether we&apos;re pouring on our Berea deck or pulling shots at your event,
                every cup is textured to perfection.&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 pt-2">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-border-beige bg-white shrink-0">
                  <Image
                    src="/images/logo.jpg"
                    alt="Signature Coffee Co Emblem"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-coffee-900 uppercase tracking-widest text-sm">
                    Marv &amp; The Signature Coffee Co Crew
                  </p>
                  <p className="text-xs text-coffee-900/55">
                    Berea, East London • Café &amp; Mobile Espresso Bar
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
