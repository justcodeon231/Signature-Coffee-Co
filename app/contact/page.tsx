import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'Visit 19 Pearce Street, Berea — Hours, Map & Contact',
  alternates: {
    canonical: '/contact',
  },
  description:
    'Visit Signature Coffee Co at 19 Pearce Street, Berea, East London (near Vincent, Stirling & Selborne). View trading hours, festive closure dates (20 Dec – 4 Jan), Uber Eats delivery, or WhatsApp us.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="19 Pearce Street • Berea, East London"
        title="Visit & Contact Us"
        subtitle="Pop in for a morning flat white, check our trading hours and annual holiday dates, or chat with us directly on WhatsApp."
        image="/images/cafe-community-night.jpg"
        imageAlt="Evening atmosphere at Signature Coffee Co in Berea"
      />

      <Location />
      <Contact />
      <FAQ />
    </>
  );
}
