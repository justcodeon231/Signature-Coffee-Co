export const siteConfig = {
  name: 'Signature Coffee Co',
  tagline: 'Coffee Textured to Perfection',
  established: '2025',
  founder: 'Marv',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://signaturecoffeeco.co.za',
  description:
    'Specialty coffee textured to perfection, famous gourmet pies, moist muffins, and mobile coffee bar catering in Berea, East London.',
  phoneDisplay: '+27 66 214 4637',
  phoneHref: 'tel:+27662144637',
  whatsappNumber: '27662144637',
  address: {
    street: '19 Pearce Street',
    suburb: 'Berea',
    city: 'East London',
    province: 'Eastern Cape',
    postalCode: '5241',
    country: 'South Africa',
    full: '19 Pearce Street, Berea, East London, 5241',
    landmarks: 'Heart of Berea, East London — easy street parking right outside',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=19+Pearce+Street,+Berea,+East+London,+5241,+South+Africa',
    embedUrl:
      'https://www.google.com/maps?q=19+Pearce+Street,+Berea,+East+London,+5241,+South+Africa&output=embed',
  },
  hours: [
    { days: 'Monday – Friday', shortDays: 'Mon – Fri', time: '07:00 – 17:00', closed: false },
    { days: 'Saturday', shortDays: 'Saturday', time: '07:30 – 12:00', closed: false },
    { days: 'Sunday', shortDays: 'Sunday', time: 'Closed', closed: true },
  ],
  holidayNotice: {
    enabled: true,
    dates: '20 December – 4 January',
    shortText: 'Festive Closure: Closed 20 Dec – 4 Jan • Reopening 5 Jan',
    fullText:
      'We are closed for our annual festive break from 20 December until 4 January. Wishing our Berea community a restful holiday — see you on 5 January!',
  },
  delivery: {
    uberEatsUrl:
      'https://www.ubereats.com/za/store/signature-coffee-co/gBvCrqEXW7WIAM509ZBSYA',
    uberEatsRating: '4.8',
    menuPdfPath: '/Signature-Coffee-Co-Menu.pdf',
  },
  socials: {
    instagram: {
      label: 'Instagram',
      handle: '@signaturecoffeeco',
      url: 'https://www.instagram.com/signaturecoffeeco/',
    },
    facebook: {
      label: 'Facebook',
      handle: 'Signature Coffee Co',
      url: 'https://www.facebook.com/signaturecoffeeco',
    },
    whatsapp: {
      label: 'WhatsApp',
      handle: '+27 66 214 4637',
      url: 'https://wa.me/27662144637',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tag?: 'Popular' | 'Spicy';
}

export const menuData: Record<
  'Coffee' | 'Iced' | 'Pies' | 'Non-Coffee & Tea' | 'Desserts',
  MenuItem[]
> = {
  Coffee: [
    {
      name: 'Espresso',
      desc: 'A concentrated shot of coffee topped with a smooth crema.',
      price: 'R24',
    },
    {
      name: 'Double Espresso',
      desc: 'A double shot of espresso; strong, concentrated, with a smooth crema.',
      price: 'R30',
    },
    {
      name: 'Macchiato',
      desc: 'A bold shot of espresso lightly marked with a spoonful of milk foam.',
      price: 'R30',
    },
    {
      name: 'Americano',
      desc: 'Espresso topped with hot water for a classic long coffee.',
      price: 'R36',
    },
    {
      name: 'Cappuccino',
      desc: 'Classic cappuccino with rich espresso, steamed milk, and a thick cap of silky foam.',
      price: 'R42',
      tag: 'Popular',
    },
    {
      name: 'Latte',
      desc: 'Espresso with steamed milk, finished with a light layer of foam for a smooth, creamy sip.',
      price: 'R42',
    },
    {
      name: 'Mochaccino',
      desc: 'Rich coffee meets chocolate in a smooth, indulgent cup.',
      price: 'R42',
    },
    {
      name: 'Flat White',
      desc: 'Espresso topped with velvety steamed milk and a thin layer of microfoam for a smooth, full-flavoured cup.',
      price: 'R48',
    },
  ],
  Iced: [
    {
      name: 'Iced Coffee',
      desc: 'Chilled brewed coffee served over ice.',
      price: 'R60',
    },
    {
      name: 'Iced Latte',
      desc: 'Espresso and cold milk served over ice.',
      price: 'R60',
    },
    {
      name: 'Iced White Chocolate',
      desc: 'Creamy white chocolate served chilled over ice.',
      price: 'R48',
    },
    {
      name: 'Iced Dark Chocolate',
      desc: 'Chilled dark chocolate on ice, rich and smooth with deep cocoa notes.',
      price: 'R48',
    },
    {
      name: 'Milkshake',
      desc: 'Thick, creamy, ice-cold milkshake blended to a smooth finish.',
      price: 'R60',
    },
  ],
  Pies: [
    {
      name: 'Lamb Curry',
      desc: 'Savoury pie filled with tender lamb in aromatic curry sauce.',
      price: 'R48',
    },
    {
      name: 'Beef, Beer & Bacon',
      desc: 'Hearty pie stuffed with a meaty mix of beef, beer, and bacon.',
      price: 'R48',
    },
    {
      name: 'Cheese, Chicken & Jalapeño',
      desc: 'Savoury pie filled with chicken, melted cheese, and jalapeño.',
      price: 'R48',
      tag: 'Spicy',
    },
    {
      name: 'Cheese Grilled',
      desc: 'Savoury flaky pie pastry filled with rich melted cheese.',
      price: 'R48',
    },
    {
      name: 'Sausage Roll',
      desc: 'Savoury seasoned sausage meat wrapped in golden pastry — a classic.',
      price: 'R48',
    },
  ],
  'Non-Coffee & Tea': [
    {
      name: 'White Hot Chocolate',
      desc: 'Warm, creamy white chocolate blended with hot milk.',
      price: 'R42',
    },
    {
      name: 'Dark Hot Chocolate',
      desc: 'Intense dark hot chocolate with a smooth, rich cocoa flavour.',
      price: 'R42',
    },
    {
      name: 'Chai',
      desc: 'Classic spiced chai drink, warm, aromatic, and satisfying.',
      price: 'R42',
    },
    {
      name: '5 Roses',
      desc: 'Classic South African Ceylon tea brewed fresh.',
      price: 'R48',
    },
    {
      name: 'Rooibos Honey',
      desc: 'Naturally caffeine-free rooibos tea with a touch of honey.',
      price: 'R48',
    },
    {
      name: 'Green Tea',
      desc: 'Pure green tea with a clean, delicate flavour.',
      price: 'R48',
    },
    {
      name: 'Mint Tea',
      desc: 'Aromatic infusion of mint leaves with a clean, cooling finish.',
      price: 'R48',
    },
  ],
  Desserts: [
    {
      name: 'Muffin',
      desc: 'Classic freshly baked muffin with a moist, tender crumb — simple and satisfying.',
      price: 'R36',
      tag: 'Popular',
    },
    {
      name: 'Brownies',
      desc: 'Classic chocolate brownies, rich, fudgy, and deeply chocolatey.',
      price: 'R48',
    },
  ],
};

export type MenuCategory = keyof typeof menuData;
