import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Gallery from '@/components/Gallery';
import InstagramFeed from '@/components/InstagramFeed';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Explore real photography from Signature Coffee Co in Berea, East London — latte art, fresh bakes, our wooden deck, and mobile coffee bar setups.',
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
