// Centralized brand, contact, and navigation configuration for CAFÉ NOVA.
// Update any value here to propagate across the entire website.

export const siteConfig = {
  brand: {
    name: 'CAFÉ NOVA',
    displayName: 'Café Nova',
    tagline: 'Where Elegance Meets Exceptional Taste.',
    signatureStatement: 'An experience worth remembering.',
    shortDescription:
      'A refined dining destination where thoughtful hospitality, timeless elegance, and memorable flavours come together.',
    // Place your official transparent logo PNG/WebP at these paths inside /public
    logoLight: '/images/brand/cafe-nova-logo-light.png',
    logoDark: '/images/brand/cafe-nova-logo-dark.png',
    logoPrimary: '/images/brand/cafe-nova-logo.png',
    currency: 'PKR',
    currencyPrefix: 'Rs.',
  },

  // Replace with verified Café Nova operational details when confirmed
  contact: {
    address: 'Café Nova Flagship Address — Update in src/data/siteConfig.js',
    city: 'Pakistan',
    phoneDisplay: '+92 XXX XXXXXXX',
    phoneHref: 'tel:+920000000000',
    whatsappNumber: '920000000000', // Digits only, international format without '+'
    email: 'reservations@cafenova.example',
    openingHours: [
      { days: 'Monday – Thursday', hours: '12:00 PM – 11:30 PM' },
      { days: 'Friday – Sunday', hours: '12:00 PM – 12:30 AM' },
    ],
    hoursNote: 'Editable placeholder hours — update with verified restaurant schedule.',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Islamabad,Pakistan&output=embed',
    mapsExternalUrl: 'https://maps.google.com/?q=Islamabad,Pakistan',
    socials: [
      { label: 'Instagram', href: '#', handle: '@cafenova' },
      { label: 'Facebook', href: '#', handle: 'Café Nova' },
      { label: 'TikTok', href: '#', handle: '@cafenova' },
    ],
  },

  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Our Story', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ],

  reservationCta: {
    label: 'Reserve',
    fullLabel: 'Reserve Your Table',
    href: '/reservations',
  },

  footerMenuLinks: [
    { label: 'Beef Steak', href: '/menu?category=beef-steak' },
    { label: 'Continental', href: '/menu?category=continental' },
    { label: 'Chinese', href: '/menu?category=chinese' },
    { label: 'Pasta & Pizza', href: '/menu?category=pasta' },
    { label: 'Cold Bar', href: '/menu?category=cold-bar' },
    { label: 'Espresso & Tea', href: '/menu?category=espresso-hot-beverages' },
    { label: 'Desserts', href: '/menu?category=desserts' },
  ],
};

export function buildWhatsAppUrl(message) {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
