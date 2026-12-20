export const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
];

export const MENU_CATEGORIES = [
  {
    id: 'coffee',
    label: 'Coffee & Espresso',
    items: [
      {
        name: 'Single-Origin Pour-Over',
        price: '$5.50',
        description: 'Hand-poured Ethiopian Yirgacheffe with jasmine, bergamot, and honeyed peach notes.',
        tag: 'House Favorite',
      },
      {
        name: 'Double Espresso',
        price: '$4.00',
        description: 'Our signature Bloom Blend pulled ristretto—velvety crema, dark cacao, and toasted hazelnut.',
      },
      {
        name: 'Honey Cardamom Latte',
        price: '$6.25',
        description: 'Velvety microfoam infused with wildflower honey and freshly ground green cardamom.',
        tag: 'Signature',
      },
      {
        name: 'Cortado',
        price: '$4.75',
        description: 'Equal parts rich espresso and gently steamed organic whole or oat milk.',
      },
      {
        name: 'Flat White',
        price: '$5.25',
        description: 'Silky microfoam folded over a bright double shot for a balanced, creamy finish.',
      },
      {
        name: 'Brown Butter Cappuccino',
        price: '$6.00',
        description: 'House-made toasted brown butter syrup paired with espresso and dense milk foam.',
      },
    ],
  },
  {
    id: 'cold',
    label: 'Cold Drinks',
    items: [
      {
        name: '18-Hour Kyoto Cold Brew',
        price: '$5.25',
        description: 'Slow-steeped Colombian single origin served over crystal-clear hand-cut ice.',
        tag: 'House Favorite',
      },
      {
        name: 'Iced Espresso Tonic',
        price: '$6.00',
        description: 'Chilled espresso floated over botanical tonic water with expressed blood orange peel.',
        tag: 'Refreshing',
      },
      {
        name: 'Iced Maple Oat Latte',
        price: '$6.50',
        description: 'Vermont Grade-A dark maple syrup, creamy barista oat milk, and a double shot.',
      },
      {
        name: 'Ceremonial Matcha Latte',
        price: '$6.25',
        description: 'First-harvest Uji matcha whisked to order and poured over chilled milk and light vanilla.',
      },
      {
        name: 'Cold Foam Shakerato',
        price: '$5.75',
        description: 'Double espresso shaken vigorously with raw demerara sugar and topped with salted cream.',
      },
      {
        name: 'Hibiscus Ginger Cooler',
        price: '$5.00',
        description: 'Caffeine-free botanical infusion of tart hibiscus petals, fresh ginger, and sparkling water.',
      },
    ],
  },
  {
    id: 'pastries',
    label: 'Fresh Pastries',
    items: [
      {
        name: 'Cultured Butter Croissant',
        price: '$4.75',
        description: 'Three-day laminated dough baked each morning until shattering, golden, and airy.',
        tag: 'Baked Daily',
      },
      {
        name: 'Cardamom Morning Bun',
        price: '$5.25',
        description: 'Swirled brioche dough dusted with cracked Swedish cardamom and sparkling pearl sugar.',
        tag: 'House Favorite',
      },
      {
        name: 'Almond Twice-Baked Croissant',
        price: '$5.75',
        description: 'Filled with toasted almond frangipane, brushed with rum syrup, and topped with flaked almonds.',
      },
      {
        name: 'Olive Oil & Citrus Cake',
        price: '$5.50',
        description: 'Tender Mediterranean sponge made with cold-pressed olive oil, lemon zest, and thyme.',
      },
      {
        name: 'Dark Chocolate Espresso Cookie',
        price: '$4.25',
        description: 'Chewy brown-butter cookie studded with 70% Valrhona chunks and flaky Maldon sea salt.',
      },
      {
        name: 'Seasonal Fig & Ricotta Tartine',
        price: '$8.50',
        description: 'Country sourdough layered with whipped lemon ricotta, black mission figs, and honey.',
      },
    ],
  },
];

export const GALLERY_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    alt: 'Velvety latte art poured into a ceramic cup',
    caption: 'Morning Latte Art',
    span: 'lg:col-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    alt: 'Warm minimalist cafe interior bathed in natural light',
    caption: 'Sunlit Seating',
    span: 'lg:col-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Freshly baked golden croissants on a tray',
    caption: 'Oven-Warm Pastries',
    span: 'lg:col-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    alt: 'Freshly pulled cappuccino on a wooden table',
    caption: 'Slow Mornings',
    span: 'lg:col-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80',
    alt: 'Chilled iced coffee swirling with oat milk',
    caption: 'Small-Batch Cold Brew',
    span: 'lg:col-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Friends sharing specialty coffee cups over a warm wooden counter',
    caption: 'Crafted Together',
    span: 'lg:col-span-2',
  },
];

export const VISIT_INFO = {
  addressLine1: '248 Alder & Oak Lane',
  addressLine2: 'Portland, OR 97209',
  hours: [
    { days: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
    { days: 'Saturday – Sunday', time: '8:00 AM – 7:00 PM' },
  ],
  phone: '(503) 555-0194',
  email: 'hello@roastandbloom.coffee',
};
