import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import FeaturedMenu from '@/components/FeaturedMenu';

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Explore the Signature Coffee Co menu — specialty espresso, flat whites, iced lattes, fresh muffins, gourmet pies, and café bites in Berea, East London.',
};

const menuHighlights = [
  {
    title: 'Signature Espresso & Lattes',
    desc: 'Velvety micro-foam poured over freshly ground house-blend espresso.',
    image: '/images/coffee-double-latte.jpg',
  },
  {
    title: 'Iced Lattes & Cold Brews',
    desc: 'Chilled espresso, iced matcha, and blended frappes for sunny Berea days.',
    image: '/images/coffee-iced-latte.jpg',
  },
  {
    title: 'Muffins, Pies & Sausage Rolls',
    desc: 'Golden-baked daily treats and savoury favourites straight from the counter.',
    image: '/images/food-cafe-spread.jpg',
  },
  {
    title: 'Café Burgers & Light Lunches',
    desc: 'Hearty freshly made burgers with crispy seasoned fries and toasted bites.',
    image: '/images/food-burgers-fries.jpg',
  },
];

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Crafted Daily • 19 Pearce Street"
        title="Our Café Menu"
        subtitle="Specialty espresso textured to perfection, refreshing iced drinks, freshly baked muffins, gourmet pies, and hearty Berea café bites."
        image="/images/coffee-branded-mugs.jpg"
        imageAlt="Signature Coffee Co branded ceramic mugs with latte art"
      />

      <FeaturedMenu />

      {/* Visual Highlights from the Kitchen & Bar */}
      <section className="py-24 bg-white border-t border-border-beige">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
            <div>
              <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
                Fresh Off The Counter
              </p>
              <h2 className="text-3xl md:text-5xl font-serif text-coffee-900">
                Taste What Berea Loves
              </h2>
            </div>
            <Link
              href="/mobile-bar"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-coffee-900 hover:text-accent-sand transition-colors"
            >
              Need coffee catering for an event? <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl overflow-hidden border border-border-beige bg-coffee-50 group"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif text-coffee-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-coffee-900/65 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
