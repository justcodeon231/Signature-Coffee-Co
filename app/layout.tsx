import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import MotionProvider from '@/components/MotionProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileBar from '@/components/StickyMobileBar';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#1A1512',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: '/',
  },
  title: {
    default: `${siteConfig.name} | Specialty Coffee Shop & Gourmet Pies in Berea, East London`,
    template: `%s | ${siteConfig.name} — Berea, East London`,
  },
  description:
    'Looking for the best specialty coffee shop in Berea, East London? Visit Signature Coffee Co at 19 Pearce Street for velvety espresso, famous gourmet pies, moist muffins, Uber Eats delivery, and mobile coffee bar catering across the Eastern Cape.',
  keywords: [
    'Signature Coffee Co',
    'coffee shop Berea East London',
    'best coffee in East London',
    '19 Pearce Street Berea',
    'specialty coffee East London',
    'best pies in East London',
    'Uber Eats coffee East London',
    'mobile coffee bar East London',
    'event coffee catering Eastern Cape',
    'coffee shop with WiFi Berea',
    'Vincent Stirling Nahoon coffee shop',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: '/images/coffee-double-latte.jpg',
        width: 960,
        height: 1280,
        alt: 'Signature Coffee Co specialty lattes in Berea, East London',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ['/images/coffee-double-latte.jpg'],
  },
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phoneDisplay,
  priceRange: 'R',
  servesCuisine: ['Specialty Coffee', 'Gourmet Pies', 'Pastries', 'Iced Drinks', 'Tea'],
  image: `${siteConfig.url}/images/coffee-double-latte.jpg`,
  logo: `${siteConfig.url}/images/logo.jpg`,
  hasMenu: `${siteConfig.url}/#menu`,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -32.9896,
    longitude: 27.9058,
  },
  areaServed: [
    'Berea, East London',
    'Vincent, East London',
    'Stirling, East London',
    'Selborne, East London',
    'Nahoon, East London',
    'Beacon Bay, East London',
    'East London, Eastern Cape',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    bestRating: '5',
    ratingCount: '25',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: `${siteConfig.address.suburb}, ${siteConfig.address.city}`,
    addressRegion: siteConfig.address.province,
    postalCode: siteConfig.address.postalCode,
    addressCountry: 'ZA',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '17:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '07:30',
      closes: '12:00',
    },
  ],
  sameAs: [
    siteConfig.socials.instagram.url,
    siteConfig.socials.facebook.url,
    siteConfig.delivery.uberEatsUrl,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-coffee-50 text-coffee-800 overflow-x-hidden"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <StickyMobileBar />
        </MotionProvider>
      </body>
    </html>
  );
}
