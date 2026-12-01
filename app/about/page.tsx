import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import OurStory from '@/components/OurStory';
import WorkFromCoffee from '@/components/WorkFromCoffee';
import Reviews from '@/components/Reviews';

export const metadata: Metadata = {
  title: 'About Marv & Signature Coffee Co',
  alternates: {
    canonical: '/about',
  },
  description:
    'Meet Marv and discover how Signature Coffee Co became Berea, East London’s hidden-gem specialty coffee shop at 19 Pearce Street — famous for silky lattes, gourmet pies, and mobile espresso catering.',
};

const pillars = [
  {
    title: 'Textured to Perfection',
    desc: 'Every shot is dialled in and every milk pour is steamed to glossy, velvety micro-foam — whether in a branded ceramic mug on our deck or a takeaway cup.',
    image: '/images/coffee-branded-mugs.jpg',
    alt: 'Signature Coffee Co branded ceramic mugs with latte art',
  },
  {
    title: 'Fresh Daily Bakes & Bites',
    desc: 'From golden-topped muffins and flaky gourmet pies to sausage rolls and café burgers, our kitchen keeps Berea fuelled from morning rush to lunch.',
    image: '/images/food-cafe-spread.jpg',
    alt: 'Fresh muffins, gourmet pies, and coffee at Signature Coffee Co',
  },
  {
    title: 'A Café That Travels',
    desc: 'We believe great coffee belongs wherever people gather — so we roll our Italian espresso bar straight to padel courts, weddings, and corporate events.',
    image: '/images/mobile-padel-bar.jpg',
    alt: 'Signature Coffee Co mobile espresso bar at a padel tournament',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Est. 2025 • Berea, East London"
        title="About Signature Coffee Co"
        subtitle="Born on Pearce Street with a simple obsession: specialty coffee textured to perfection, served with genuine Eastern Cape warmth."
        image="/images/cafe-deck-seating.jpg"
        imageAlt="Warm wooden deck seating at Signature Coffee Co in Berea"
      />

      <OurStory />

      {/* Three Pillars */}
      <section className="surface-stone py-24 border-y border-coffee-700/10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-coffee-700 text-[10px] font-bold uppercase tracking-[0.32em] mb-3">
              What Defines Us
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-coffee-950 mb-4">
              Craft, Community &amp; Mobility
            </h2>
            <p className="text-coffee-800/70">
              Every detail at 19 Pearce Street — and on the road — comes back to three simple
              promises.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="surface-glass rounded-[2rem] overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-serif text-coffee-950 mb-3">{pillar.title}</h3>
                  <p className="text-coffee-800/75 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center flex flex-wrap justify-center gap-4">
            <Link
              href="/#mobile-bar"
              className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-900 text-coffee-50 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-coffee-700 transition-colors shadow-lg"
            >
              Book Our Mobile Coffee Bar <ArrowRight className="w-4 h-4 text-accent-sand" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-4 surface-glass text-coffee-950 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-coffee-900 hover:text-coffee-50 transition-colors"
            >
              Explore Our Gallery
            </Link>
          </div>
        </div>
      </section>

      <WorkFromCoffee />
      <Reviews />
    </>
  );
}
