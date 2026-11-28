import { CategoryId, MenuItem } from '../types';

export const RESTAURANT_CONFIG = {
  name: 'SOFRA ANATOLIA',
  tagline: 'Turkish Ocakbaşı & Wood-Fired Fırın',
  whatsappNumber: '201550587650',
  whatsappDisplay: '+20 155 058 7650',
  currency: 'EGP',
  deliveryFee: 45,
  freeDeliveryThreshold: 1200,
  hours: 'Daily 12:00 PM – 1:00 AM',
  location: 'Zamalek & New Cairo Kitchens',
};

export const CATEGORIES: { id: CategoryId; label: string; turkishLabel: string }[] = [
  { id: 'all', label: 'All Dishes', turkishLabel: 'Tüm Menü' },
  { id: 'mezze', label: 'Mezze & Starters', turkishLabel: 'Mezeler' },
  { id: 'kebabs', label: 'Charcoal Ocakbaşı', turkishLabel: 'Kebaplar' },
  { id: 'pide', label: 'Stone Oven Pide', turkishLabel: 'Fırından' },
  { id: 'sides', label: 'Salads & Sides', turkishLabel: 'Salatalar' },
  { id: 'desserts', label: 'Baklava & Drinks', turkishLabel: 'Tatlı & İçecek' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Mezze & Starters
  {
    id: 'mezze-platter',
    name: 'Istanbul Mezze Tasting',
    turkishName: 'İstanbul Meze Tabağı',
    category: 'mezze',
    description:
      'Creamy tahini hummus, smoky roasted eggplant babaganoush, strained dill haydari, spicy Antep ezme, marinated olives, and warm sesame pide.',
    price: 340,
    image: '/images/mezze-platter.webp',
    tags: ['Signature', 'Vegetarian', 'For 2'],
    prepTime: '12 mins',
    portion: 'Serves 2–3',
    popular: true,
  },
  {
    id: 'humus-pastirma',
    name: 'Warm Hummus with Pastırma',
    turkishName: 'Pastırmalı Sıcak Humus',
    category: 'mezze',
    description:
      'Velvety Anatolian chickpea puree topped with pan-seared Kayseri cured beef pastırma, browned butter, toasted pine nuts, and Aleppo pepper.',
    price: 245,
    image: '/images/mezze-platter.webp',
    tags: ['Signature', 'Halal'],
    prepTime: '10 mins',
    portion: '1 bowl + warm lavash',
  },
  {
    id: 'babaganoush',
    name: 'Smoky Charcoal Babaganoush',
    turkishName: 'Köz Patlıcan Ezmesi',
    category: 'mezze',
    description:
      'Charcoal-blistered aubergines whipped with garlic, labneh yogurt, pomegranate jewels, and cold-pressed Aegean olive oil.',
    price: 165,
    image: '/images/mezze-platter.webp',
    tags: ['Vegetarian'],
    prepTime: '10 mins',
    portion: '220g',
  },
  {
    id: 'sigara-boregi',
    name: 'Crispy Cheese Sigara Böreği',
    turkishName: 'Sigara Böreği',
    category: 'mezze',
    description:
      'Hand-rolled golden yufka pastry cigars stuffed with aged Turkish beyaz peynir, fresh parsley, and mint. Served with sweet chili sumac dip.',
    price: 185,
    image: '/images/mezze-platter.webp',
    tags: ['Vegetarian'],
    prepTime: '12 mins',
    portion: '5 pieces',
  },

  // Charcoal Ocakbaşı Kebabs
  {
    id: 'adana-kebab',
    name: 'Signature Adana Kebap',
    turkishName: 'Zırh Kıyması Adana Kebap',
    category: 'kebabs',
    description:
      'Hand-chopped lamb shoulder seasoned with Urfa isot & red pepper flakes, charcoal-grilled on wide iron skewers. Served with lavash, blistered peppers, and sumac onions.',
    price: 460,
    image: '/images/adana-kebab.webp',
    tags: ['Signature', 'Spicy', 'Halal'],
    prepTime: '20 mins',
    portion: '250g skewer + sides',
    spiceLevel: 'Medium',
    popular: true,
  },
  {
    id: 'iskender-kebab',
    name: 'Bursa İskender Kebap',
    turkishName: 'Tereyağlı İskender Kebap',
    category: 'kebabs',
    description:
      'Thinly sliced marinated beef & lamb döner layered over diced toasted pide bread, bathed in San Marzano tomato sauce, sizzling clarified butter, and cool yogurt.',
    price: 495,
    image: '/images/adana-kebab.webp',
    tags: ['Signature', 'Halal'],
    prepTime: '18 mins',
    portion: '300g platter',
    spiceLevel: 'Mild',
    popular: true,
  },
  {
    id: 'urfa-kebab',
    name: 'Smoky Urfa Kebap (Mild)',
    turkishName: 'Urfa Kebap',
    category: 'kebabs',
    description:
      'Aromatic non-spicy hand-minced lamb kebab kissed by oak charcoal, accompanied by roasted vine tomatoes, grilled green chili, and bulgur pilav.',
    price: 450,
    image: '/images/adana-kebab.webp',
    tags: ['Halal'],
    prepTime: '20 mins',
    portion: '250g skewer + sides',
    spiceLevel: 'Mild',
  },
  {
    id: 'tavuk-sis',
    name: 'Marinated Chicken Şiş',
    turkishName: 'Tavuk Şiş',
    category: 'kebabs',
    description:
      'Tender free-range chicken breast cubes marinated 24 hours in yogurt, red pepper paste, oregano, and garlic, skewered over glowing embers.',
    price: 365,
    image: '/images/adana-kebab.webp',
    tags: ['Halal'],
    prepTime: '18 mins',
    portion: '2 skewers + rice & lavash',
    spiceLevel: 'Mild',
  },
  {
    id: 'kuzu-pirzola',
    name: 'Chargrilled Lamb Chops',
    turkishName: 'Kuzu Pirzola',
    category: 'kebabs',
    description:
      'Four prime rib lamb chops brushed with wild mountain thyme and olive oil, seared over hardwood charcoal to juicy perfection.',
    price: 620,
    image: '/images/adana-kebab.webp',
    tags: ['Signature', 'Halal'],
    prepTime: '22 mins',
    portion: '4 chops + grilled veggies',
    spiceLevel: 'Mild',
  },
  {
    id: 'mixed-ocakbasi',
    name: 'Sofra Mixed Ocakbaşı Feast',
    turkishName: 'Karışık Ocakbaşı Sofrası',
    category: 'kebabs',
    description:
      'Grand sharing platter: Adana kebab, lamb şiş, chicken şiş, 2 lamb chops, and beef köfte over warm flatbread with bulgur pilav, ezme, and roasted vegetables.',
    price: 1180,
    image: '/images/hero-ocakbasi.webp',
    tags: ['Signature', 'For 2', 'Halal'],
    prepTime: '28 mins',
    portion: 'Serves 2–3',
    spiceLevel: 'Medium',
    popular: true,
  },

  // Stone Oven Pide & Lahmacun
  {
    id: 'kiymali-kasarli-pide',
    name: 'Minced Beef & Kaşar Pide',
    turkishName: 'Kıymalı Kaşarlı Pide',
    category: 'pide',
    description:
      'Hand-stretched boat flatbread baked on blazing stone with spiced minced beef, diced sweet peppers, tomatoes, and bubbling aged kaşar cheese.',
    price: 330,
    image: '/images/turkish-pide.webp',
    tags: ['Wood-Fired', 'Signature', 'Halal'],
    prepTime: '16 mins',
    portion: 'Full 40cm boat',
    popular: true,
  },
  {
    id: 'sucuklu-pide',
    name: 'Spiced Sucuk & Egg Pide',
    turkishName: 'Sucuklu Yumurtalı Pide',
    category: 'pide',
    description:
      'Artisanal garlicky Turkish beef sucuk slices, melted mozzarella-kaşar blend, and a soft farm egg cracked onto the center straight out of the wood oven.',
    price: 345,
    image: '/images/turkish-pide.webp',
    tags: ['Wood-Fired', 'Spicy', 'Halal'],
    prepTime: '16 mins',
    portion: 'Full 40cm boat',
    spiceLevel: 'Medium',
  },
  {
    id: 'antep-lahmacun',
    name: 'Antep Crisp Lahmacun (2 pcs)',
    turkishName: 'Gaziantep Lahmacun',
    category: 'pide',
    description:
      'Paper-thin crispy stone-baked flatbread topped with finely minced lamb, garlic, parsley, and red pepper paste. Served with fresh parsley, sumac onions, and lemon.',
    price: 250,
    image: '/images/turkish-pide.webp',
    tags: ['Wood-Fired', 'Halal'],
    prepTime: '14 mins',
    portion: '2 flatbreads',
    spiceLevel: 'Mild',
  },
  {
    id: 'spinach-pide',
    name: 'Spinach & White Cheese Pide',
    turkishName: 'Ispanaklı Peynirli Pide',
    category: 'pide',
    description:
      'Wild baby spinach, caramelized onions, creamy beyaz peynir, and nutty kaşar cheese on blistered sourdough crust brushed with garlic butter.',
    price: 275,
    image: '/images/turkish-pide.webp',
    tags: ['Wood-Fired', 'Vegetarian'],
    prepTime: '15 mins',
    portion: 'Full 40cm boat',
  },

  // Salads & Sides
  {
    id: 'coban-salad',
    name: "Turkish Shepherd's Salad",
    turkishName: 'Çoban Salatası',
    category: 'sides',
    description:
      'Finely diced heirloom tomatoes, crisp Persian cucumbers, sweet green peppers, red onions, and flat-leaf parsley dressed in lemon and nar ekşisi pomegranate molasses.',
    price: 135,
    image: '/images/mezze-platter.webp',
    tags: ['Vegetarian'],
    prepTime: '8 mins',
    portion: 'Large sharing bowl',
  },
  {
    id: 'gavurdagi-salad',
    name: 'Gavurdağı Walnut Salad',
    turkishName: 'Gavurdağı Salatası',
    category: 'sides',
    description:
      'Gaziantep specialty of diced vine tomatoes, green chilies, sumac, crushed roasted walnuts, and rich aged pomegranate reduction.',
    price: 165,
    image: '/images/mezze-platter.webp',
    tags: ['Signature', 'Vegetarian'],
    prepTime: '10 mins',
    portion: 'Large sharing bowl',
  },
  {
    id: 'sehriyeli-pilav',
    name: 'Buttered Orzo Rice Pilav',
    turkishName: 'Tereyağlı Şehriyeli Pilav',
    category: 'sides',
    description:
      'Fluffy Anatolian short-grain rice toasted with golden orzo vermicelli in cultured mountain butter and slow-simmered broth.',
    price: 95,
    image: '/images/adana-kebab.webp',
    tags: ['Halal'],
    prepTime: '8 mins',
    portion: 'Individual bowl',
  },

  // Desserts & Drinks
  {
    id: 'antep-baklava',
    name: 'Gaziantep Pistachio Baklava',
    turkishName: 'Fıstıklı Gaziantep Baklavası',
    category: 'desserts',
    description:
      '40 paper-thin hand-rolled phyllo sheets layered with vibrant emerald Antep pistachios, baked in clarified butter, and kissed with light citrus syrup.',
    price: 220,
    image: '/images/baklava-tea.webp',
    tags: ['Signature', 'Vegetarian'],
    prepTime: '5 mins',
    portion: '4 pieces',
    popular: true,
  },
  {
    id: 'hot-kunefe',
    name: 'Hot Cheese Künefe & Kaymak',
    turkishName: 'Sıcak Antep Künefe',
    category: 'desserts',
    description:
      'Crisp golden kadayıf shredded pastry baked to order around warm unsalted Antakya cheese, drenched in warm syrup, crushed pistachios, and clotted cream.',
    price: 265,
    image: '/images/baklava-tea.webp',
    tags: ['Signature', 'Vegetarian'],
    prepTime: '15 mins',
    portion: '1 copper pan',
  },
  {
    id: 'fresh-ayran',
    name: 'Chilled House-Churned Ayran',
    turkishName: 'Yayık Ayran',
    category: 'desserts',
    description:
      'Traditional frothy salted yogurt drink shaken over ice with a hint of dried mountain mint — the ultimate companion to charcoal kebabs.',
    price: 65,
    image: '/images/baklava-tea.webp',
    tags: ['Vegetarian'],
    prepTime: '3 mins',
    portion: '350ml glass',
  },
  {
    id: 'turkish-tea-pot',
    name: 'Rize Turkish Tea Service',
    turkishName: 'Demleme Rize Çayı',
    category: 'desserts',
    description:
      'Double-brewed crimson Black Sea tea served piping hot in classic tulip glasses with raw beet sugar cubes.',
    price: 55,
    image: '/images/baklava-tea.webp',
    tags: ['Vegetarian'],
    prepTime: '5 mins',
    portion: '2 tulip glasses',
  },
];

export const DISH_NOTE_CHIPS = [
  'No onions',
  'Extra sumac',
  'Mild spice',
  'Extra crispy',
  'Sauces on side',
  'Well done',
];

export const ORDER_NOTE_CHIPS = [
  'Include cutlery & napkins',
  'Pack sauces separately',
  'Extra warm lavash bread',
  'Less spicy overall',
  'Ring doorbell gently',
];
