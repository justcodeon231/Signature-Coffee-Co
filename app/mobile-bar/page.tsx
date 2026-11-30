import type { Metadata } from 'next';
import { CalendarCheck, Truck, Coffee } from 'lucide-react';
import PageHero from '@/components/PageHero';
import PrivateBookings from '@/components/PrivateBookings';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Mobile Coffee Bar & Private Bookings',
  description:
    'Book Signature Coffee Co’s mobile espresso bar for padel tournaments, corporate functions, weddings, markets, and private events in East London.',
};

const steps = [
  {
    step: '01',
    title: 'Share Your Event Details',
    desc: 'Send us your date, venue location, and estimated guest count via our quick WhatsApp form.',
    icon: CalendarCheck,
  },
  {
    step: '02',
    title: 'We Roll In & Set Up',
    desc: 'We bring our commercial Italian espresso machine, grinder, fresh beans, milk, cups, and signage straight to your venue.',
    icon: Truck,
  },
  {
    step: '03',
    title: 'Barista-Crafted Service',
    desc: 'Your guests enjoy silky cappuccinos, lattes, cortados, hot chocolate, and chai — poured to order on location.',
    icon: Coffee,
  },
];

export default function MobileBarPage() {
  return (
    <>
      <PageHero
        eyebrow="We Come To You • East London"
        title="Mobile Coffee Bar & Bookings"
        subtitle="We don't host events — we bring the full Signature Coffee Co specialty espresso bar straight to your venue, tournament, office, or celebration."
        image="/images/mobile-padel-bar.jpg"
        imageAlt="Signature Coffee Co mobile espresso bar setup at a padel event"
      />

      <PrivateBookings />

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-accent-sand text-[11px] font-bold uppercase tracking-[0.3em] mb-3">
              Simple &amp; Seamless
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-coffee-900 mb-4">
              How Our Mobile Bar Works
            </h2>
            <p className="text-coffee-900/65">
              From courtside tournaments to corporate mornings, we handle the full coffee experience
              from setup to last pour.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((item) => (
              <div
                key={item.step}
                className="p-8 rounded-3xl bg-coffee-50 border border-border-beige relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-coffee-900 text-accent-sand flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-serif italic text-3xl text-coffee-200 font-bold">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-2xl font-serif text-coffee-900 mb-3">{item.title}</h3>
                <p className="text-sm text-coffee-900/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
