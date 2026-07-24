import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import FeaturedMenu from '@/components/FeaturedMenu';
import Gallery from '@/components/Gallery';
import Events from '@/components/Events';
import PrivateBookings from '@/components/PrivateBookings';
import WorkFromCoffee from '@/components/WorkFromCoffee';
import OurStory from '@/components/OurStory';
import Reviews from '@/components/Reviews';
import InstagramFeed from '@/components/InstagramFeed';
import Location from '@/components/Location';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StickyMobileBar from '@/components/StickyMobileBar';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TrustBar />
      <FeaturedMenu />
      <Gallery />
      <Events />
      <PrivateBookings />
      <WorkFromCoffee />
      <OurStory />
      <Reviews />
      <InstagramFeed />
      <Location />
      <FAQ />
      <Contact />
      <Footer />
      <StickyMobileBar />
    </main>
  );
}
