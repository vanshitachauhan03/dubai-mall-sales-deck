// ============================================================
// Dubai Mall — Sales Deck Content Data
// ============================================================

export const stats = [
  { value: 105, suffix: 'M+', label: 'Annual Visitors', subLabel: 'More than most countries\' populations' },
  { value: 1300, suffix: '+', label: 'Retail Outlets', subLabel: 'The world\'s largest brand concentration' },
  { value: 5.9, suffix: 'M sqft', label: 'Total Leasable Area', subLabel: 'Bigger than 80 football pitches' },
  { value: 200, suffix: '+', label: 'Food & Beverage', subLabel: 'Every cuisine, every occasion' },
];

export const luxuryBrands = [
  'Louis Vuitton', 'Chanel', 'Hermès', 'Gucci', 'Prada',
  'Dior', 'Cartier', 'Rolex', 'Bulgari', 'Tiffany & Co.',
  'Saint Laurent', 'Bottega Veneta', 'Valentino', 'Balenciaga',
  'Givenchy', 'Celine', 'Loewe', 'Alexander McQueen', 'Burberry',
];

export const retailBrands = [
  'Apple', 'Samsung', 'Nike', 'Adidas', 'Zara', 'H&M',
  'Sephora', 'MAC', 'Bloomingdale\'s', 'Galleries Lafayette',
  'Marks & Spencer', 'Forever 21', 'Massimo Dutti', 'Mango',
  'Lacoste', 'Tommy Hilfiger', 'Calvin Klein', 'Michael Kors',
  'Coach', 'Kate Spade', 'Tory Burch', 'Stuart Weitzman',
];

export const entertainmentAttractions = [
  {
    id: 'aquarium',
    title: 'Dubai Aquarium',
    subtitle: '& Underwater Zoo',
    description: 'One of the world\'s largest suspended aquariums housing 33,000 aquatic animals including the iconic 10-metre sand tiger sharks.',
    stat: '33,000+',
    statLabel: 'Aquatic Animals',
    image: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1200&q=90',
    accentColor: '#00b4d8',
  },
  {
    id: 'rink',
    title: 'Dubai Ice Rink',
    subtitle: 'Olympic-Size Arena',
    description: 'An Olympic-standard ice rink offering skating sessions, figure skating, ice hockey matches, and spectacular live shows year-round.',
    stat: 'Olympic',
    statLabel: 'Standard Rink',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=90',
    accentColor: '#90e0ef',
  },
  {
    id: 'vrpark',
    title: 'VR Park',
    subtitle: 'Immersive Reality',
    description: 'The Middle East\'s most advanced virtual and augmented reality theme park with 30+ immersive experiences spanning 30,000 sq ft.',
    stat: '30+',
    statLabel: 'VR Experiences',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=1200&q=90',
    accentColor: '#7209b7',
  },
  {
    id: 'kinderdam',
    title: 'KidZania',
    subtitle: 'Edutainment City',
    description: 'A fully functioning miniature city where children experience 60+ real-world professions in an interactive, imagination-first environment.',
    stat: '60+',
    statLabel: 'Career Experiences',
    image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=90',
    accentColor: '#f77f00',
  },
];

export const diningCategories = [
  {
    name: 'Fine Dining',
    description: 'Michelin-starred concepts and celebrity chef restaurants',
    count: '45+',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85',
  },
  {
    name: 'World Cuisine',
    description: 'From Japanese omakase to Levantine feasts',
    count: '80+',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=85',
  },
  {
    name: 'Café Culture',
    description: 'Specialty coffee, artisan pastries, and social spaces',
    count: '35+',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85',
  },
  {
    name: 'Street Food',
    description: 'Global street food markets and food halls',
    count: '40+',
    image: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=800&q=85',
  },
];

export const events = [
  {
    id: 'dubai-shopping',
    title: 'Dubai Shopping Festival',
    type: 'Annual Mega Event',
    description: 'The world\'s largest shopping and entertainment festival attracts 3.5M+ visitors over 30 days.',
    impact: '3.5M+ Visitors',
    image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?w=1000&q=85',
    month: 'January',
  },
  {
    id: 'fashion-forward',
    title: 'Dubai Fashion Forward',
    type: 'Fashion Week',
    description: 'The MENA region\'s premier fashion showcase with 40+ designers across 5 runway days.',
    impact: '40+ Designers',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1000&q=85',
    month: 'October',
  },
  {
    id: 'fountain-shows',
    title: 'Fountain Night Spectacle',
    type: 'Nightly Experience',
    description: 'World\'s largest choreographed fountain system performs to global audiences every evening.',
    impact: '500M gallons',
    image: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=1000&q=85',
    month: 'Nightly',
  },
  {
    id: 'brand-activation',
    title: 'Global Brand Activations',
    type: 'Sponsorship Platform',
    description: 'Premium activation spaces in Dubai Mall\'s Grand Atrium, Central Fountain, and Waterfall Atrium.',
    impact: '50,000 sqft Available',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000&q=85',
    month: 'Year-round',
  },
];

export const leasingPackages = [
  {
    tier: 'Flagship',
    icon: '◆',
    area: '5,000+ sqft',
    location: 'Ground Floor, Prime Boulevards',
    features: [
      'Iconic architectural frontage',
      'Dedicated loading bay',
      'Brand facade rights',
      'Concierge business support',
      'Co-branded marketing inclusion',
    ],
    cta: 'Request Flagship Proposal',
  },
  {
    tier: 'Premium',
    icon: '◈',
    area: '1,000 – 4,999 sqft',
    location: 'Fashion Avenue, Level 1 & 2',
    features: [
      'High-footfall corridor placement',
      'Digital directory prominence',
      'Seasonal activation space',
      'Marketing partnership access',
      'Event invitation privileges',
    ],
    cta: 'Explore Premium Units',
  },
  {
    tier: 'Express',
    icon: '◇',
    area: '200 – 999 sqft',
    location: 'All Zones, Strategic Positions',
    features: [
      'Pop-up & concept store ready',
      'Flexible lease terms',
      'Plug-and-play infrastructure',
      'Community commerce access',
      'Growth tier pathway',
    ],
    cta: 'View Available Units',
  },
];

export const testimonials = [
  {
    quote: 'Dubai Mall isn\'t just a location — it\'s a statement. Our flagship here outperforms every other market by a factor of three.',
    name: 'Sophie Dumont',
    role: 'VP Retail Expansion',
    brand: 'Maison Lumière',
  },
  {
    quote: 'The footfall quality here is unmatched. These are global citizens with genuine purchasing intent. There\'s no other platform like it in the region.',
    name: 'Marcus Hwan',
    role: 'Head of MENA Markets',
    brand: 'Apex Retail Group',
  },
  {
    quote: 'We launched our Middle East brand activation at Dubai Mall\'s Grand Atrium. The reach, the press coverage, the cultural moment — it was beyond anything we\'ve delivered globally.',
    name: 'Isabelle Renard',
    role: 'Chief Marketing Officer',
    brand: 'Éclat Paris',
  },
];

export const navSections = [
  { id: 'hero', label: 'Home' },
  { id: 'why', label: 'Why Dubai Mall' },
  { id: 'retail', label: 'Retail' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'dining', label: 'Dining' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'events', label: 'Events' },
  { id: 'leasing', label: 'Partner' },
];
