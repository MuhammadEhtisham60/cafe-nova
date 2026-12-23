import { Cormorant_Garamond, Montserrat, Cinzel, Allura } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/data/siteConfig';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

const allura = Allura({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-allura',
  display: 'swap',
});

export const metadata = {
  title: {
    default: `${siteConfig.brand.name} — Luxury Dining Destination`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    'Discover a world of exquisite flavours, timeless elegance, and unforgettable moments at Café Nova. Explore our official menu, signature experiences, and reserve your table.',
  openGraph: {
    title: `${siteConfig.brand.name} — Where Elegance Meets Exceptional Taste`,
    description:
      'A five-star hospitality and fine-dining destination offering beef steaks, continental classics, Chinese wok dishes, pasta, pizza, desserts, espresso, and cold bar favourites.',
    type: 'website',
    locale: 'en_PK',
    siteName: siteConfig.brand.name,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} ${cinzel.variable} ${allura.variable}`}
    >
      <body>
        <SmoothScrollProvider>
          <LoadingScreen />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
