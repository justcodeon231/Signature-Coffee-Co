import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Gallery from '@/components/Gallery';
import InstagramFeed from '@/components/InstagramFeed';

export const metadata: Metadata = {
  title: 'Coffee Shop & Mobile Bar Photo Gallery',
  alternates: {
    canonical: '/gallery',
  },
  description:
    'See inside Signature Coffee Co in Berea, East London — real photos of our latte art, gourmet pies, moist muffins, Pearce Street timber deck, and mobile espresso bar at Eastern Cape events.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Inside Signature Coffee Co"
        title="Our Photo Gallery"
        subtitle="Silky latte art, freshly baked muffins and pies, sunny mornings on our Berea timber deck, and our mobile espresso bar in action across East London."
        image="/images/coffee-double-latte.jpg"
        imageAlt="Signature Coffee Co lattes in Berea, East London"
      />
      <Gallery />
      <InstagramFeed />
    </>
  );
}
