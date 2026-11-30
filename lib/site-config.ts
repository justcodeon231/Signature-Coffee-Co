export const siteConfig = {
  name: 'Signature Coffee Co',
  tagline: 'Coffee Textured to Perfection',
  established: '2025',
  founder: 'Marv',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://signaturecoffeeco.co.za',
  description:
    'Specialty coffee textured to perfection, handcrafted breakfasts, fresh bakes, and mobile coffee bar catering in Berea, East London.',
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

export const menuData = {
  Coffee: [
    { name: 'Espresso', desc: 'Rich, syrupy single shot pulled from our house roast.', price: 'R20' },
    { name: 'Macchiato', desc: 'Espresso marked with a spoonful of velvety micro-foam.', price: 'R30' },
    { name: 'Americano', desc: 'Bold double espresso lengthened with hot filtered water.', price: 'R30' },
    { name: 'Flat White', desc: 'Silky textured milk poured over a double ristretto.', price: 'R35' },
    { name: 'Cappuccino', desc: 'Balanced espresso with creamy, glossy micro-foam.', price: 'R35' },
    { name: 'Latte', desc: 'Smooth espresso folded into steamed milk with signature latte art.', price: 'R35' },
    { name: 'Café Mocha', desc: 'Double espresso blended with rich cocoa and steamed milk.', price: 'R40' },
    { name: 'Iced Latte', desc: 'Chilled espresso over ice with cold milk — Berea sunshine favourite.', price: 'R40' },
  ],
  Drinks: [
    { name: 'Hot Chocolate', desc: 'Indulgent, velvety cocoa dusted with chocolate.', price: 'R35' },
    { name: 'White Hot Chocolate', desc: 'Creamy, sweet white chocolate comfort in a cup.', price: 'R35' },
    { name: 'Chai Latte', desc: 'Warming spiced chai infused with silky steamed milk.', price: 'R35' },
    { name: 'Iced Matcha & Frappes', desc: 'Refreshing blended iced drinks made to order.', price: 'Seasonal' },
    { name: 'Tea', desc: 'Rooibos, Ceylon, or Earl Grey brewed fresh.', price: 'R15' },
  ],
  Food: [
    { name: 'Freshly Baked Muffins', desc: 'Warm, golden-topped café muffins baked fresh daily.', price: 'Daily' },
    { name: 'Gourmet Pies & Sausage Rolls', desc: 'Flaky, golden pastry filled with hearty savoury favourites.', price: 'R45' },
    { name: 'Fresh Breakfasts', desc: 'Wholesome morning plates served until 11:30 AM.', price: 'Various' },
    { name: 'Signature Burgers & Fries', desc: 'Juicy café-made burgers served with crispy seasoned fries.', price: 'Various' },
    { name: 'Pastries & Cakes', desc: 'Croissants, danishes, and rotating homemade cake slices.', price: 'Daily' },
    { name: 'Light Lunches', desc: 'Toasted sandwiches and fresh seasonal bites.', price: 'Various' },
  ],
} as const;

export type MenuCategory = keyof typeof menuData;
