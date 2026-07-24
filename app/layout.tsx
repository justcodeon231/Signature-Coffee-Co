import type {Metadata} from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'Signature Coffee Co | Specialty Neighbourhood Coffee Experience',
  description: 'Specialty coffee, handcrafted breakfasts, fresh pastries and a warm atmosphere in Berea, East London.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased bg-coffee-50 text-coffee-800">{children}</body>
    </html>
  );
}
