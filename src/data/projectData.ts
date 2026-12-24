export interface ResidenceConfig {
  id: string;
  tier: string;
  bhk: string;
  carpetArea: string;
  balconyArea: string;
  totalUsable: string;
  facing: string;
  towers: string;
  highlights: string[];
  priceLabel: string;
  rooms: {
    living: string;
    kitchen: string;
    master: string;
    bed2: string;
    bed3?: string;
    bed4?: string;
    deck: string;
  };
}

export interface AmenityItem {
  id: string;
  title: string;
  category: 'Wellness & Water' | 'Social & Clubhouse' | 'Sports & Active' | 'Nature & Serenity';
  areaOrSpec: string;
  description: string;
}

export interface ConnectivityNode {
  id: string;
  name: string;
  category: 'IT & Business' | 'Transit & Highways' | 'Education' | 'Healthcare & Retail';
  driveTime: string;
  distance: string;
  detail: string;
}

export const PROJECT_META = {
  codename: 'NYATI CODENAME EQI',
  developer: 'Nyati Group',
  location: 'Tathawade, West Pune',
  coordinates: '18.6298° N, 73.7495° E',
  landParcel: '6.4 Acres',
  towersCount: '7 Iconic Towers',
  podiumArea: '2,00,000+ Sq. Ft.',
  status: 'Pre-Launch / Exclusive Priority Window',
  reraNote: 'MahaRERA registration details & tower-wise certificates available on request at the Experience Lounge and on maharera.maharashtra.gov.in.',
};

export const LEGACY_METRICS = [
  { value: '1997', label: 'Founded in Pune', sub: 'Nearly 3 decades of architectural trust' },
  { value: '68+', label: 'Landmarks Delivered', sub: 'Across Pune residential & commercial hubs' },
  { value: '40M+', label: 'Sq. Ft. Built', sub: 'Engineered with in-house Pune quality standards' },
  { value: '14,000+', label: 'Happy Families', sub: 'ET Legacy Brand in Real Estate Pune' },
];

export const RESIDENCES: ResidenceConfig[] = [
  {
    id: '2bhk-smart',
    tier: 'Smart',
    bhk: '2 BHK',
    carpetArea: '780 – 877 sq. ft.',
    balconyArea: '95 sq. ft.',
    totalUsable: '875 – 972 sq. ft.',
    facing: 'East / North-East Vastu Compliant',
    towers: 'Towers A, B & C',
    highlights: [
      'Zero-wastage rectilinear living & dining bay',
      'Full-width sit-out deck overlooking podium greens',
      'Dedicated utility dry balcony off the kitchen',
      'Digital biometric main door lock & video door phone',
    ],
    priceLabel: 'Priority Pre-Launch Price on Request',
    rooms: {
      living: "18'0\" × 11'2\"",
      kitchen: "10'6\" × 8'4\"",
      master: "13'0\" × 11'0\"",
      bed2: "11'6\" × 10'6\"",
      deck: "11'2\" × 5'6\"",
    },
  },
  {
    id: '3bhk-elegant',
    tier: 'Elegant & Regal',
    bhk: '3 BHK',
    carpetArea: '1,050 – 1,195 sq. ft.',
    balconyArea: '138 sq. ft.',
    totalUsable: '1,188 – 1,333 sq. ft.',
    facing: 'East / West Dual-Aspect',
    towers: 'Towers C, D & E',
    highlights: [
      'Expansive L-shaped living-dining pavilion',
      'Regal variant includes designer modular kitchen',
      'Three full bedrooms with cross-ventilation',
      'Walk-in wardrobe niche in Master Suite',
    ],
    priceLabel: 'Priority Pre-Launch Price on Request',
    rooms: {
      living: "21'4\" × 12'0\"",
      kitchen: "11'8\" × 9'0\"",
      master: "14'2\" × 11'6\"",
      bed2: "12'0\" × 10'8\"",
      bed3: "11'4\" × 10'4\"",
      deck: "12'0\" × 6'0\"",
    },
  },
  {
    id: '35bhk-majestic',
    tier: 'Majestic',
    bhk: '3.5 BHK',
    carpetArea: '1,340 – 1,460 sq. ft.',
    balconyArea: '165 sq. ft.',
    totalUsable: '1,505 – 1,625 sq. ft.',
    facing: 'Corner Panorama / Podium Facing',
    towers: 'Towers E & F',
    highlights: [
      'Private study / home-office suite with acoustic glazing',
      '270-degree corner skyline & podium vistas',
      'Italian-inspired vitrified slab flooring in living',
      'Separate staff / utility entry with powder room',
    ],
    priceLabel: 'Priority Pre-Launch Price on Request',
    rooms: {
      living: "23'0\" × 13'0\"",
      kitchen: "12'6\" × 9'6\"",
      master: "15'0\" × 12'0\"",
      bed2: "12'6\" × 11'0\"",
      bed3: "12'0\" × 10'6\"",
      deck: "14'0\" × 6'6\"",
    },
  },
  {
    id: '4bhk-luxe',
    tier: 'Royal & Luxe',
    bhk: '4 BHK',
    carpetArea: '1,580 – 1,689+ sq. ft.',
    balconyArea: '210 sq. ft.',
    totalUsable: '1,790 – 1,900+ sq. ft.',
    facing: 'Private Foyer / East-Facing Sky Deck',
    towers: 'Signature Tower G',
    highlights: [
      'Private elevator lobby & grand entrance foyer',
      'Bespoke modular kitchen with built-in hob & chimney',
      'Double-wide sunset deck with glass balustrades',
      'Two covered EV-ready basement parking bays',
    ],
    priceLabel: 'By Private Appointment Only',
    rooms: {
      living: "26'0\" × 14'0\"",
      kitchen: "14'0\" × 10'0\"",
      master: "16'0\" × 12'6\"",
      bed2: "13'0\" × 11'4\"",
      bed3: "12'6\" × 11'0\"",
      bed4: "12'0\" × 10'6\"",
      deck: "18'0\" × 7'0\"",
    },
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'infinity-pool',
    title: 'Horizon Infinity Pool & Kids Splash Deck',
    category: 'Wellness & Water',
    areaOrSpec: 'Temperature-Controlled',
    description: 'Elevated podium-level lap pool with sunken loungers, limestone sun deck, and poolside cabanas.',
  },
  {
    id: 'clubhouse',
    title: 'Multi-Tier Architectural Clubhouse',
    category: 'Social & Clubhouse',
    areaOrSpec: '25,000+ Sq. Ft.',
    description: 'Double-height travertine reception, banquet hall, private dining salon, and curated residents’ lounge.',
  },
  {
    id: 'coworking',
    title: 'Executive Co-Working & Library Pavilion',
    category: 'Social & Clubhouse',
    areaOrSpec: 'High-Speed Fiber',
    description: 'Acoustic focus pods, boardroom suite, espresso bar, and quiet reading terrace overlooking the courtyard.',
  },
  {
    id: 'gym',
    title: 'Techno-Gym & Movement Studio',
    category: 'Wellness & Water',
    areaOrSpec: '5,000 Sq. Ft.',
    description: 'Panoramic glass fitness studio paired with a serene yoga, pilates, and meditation lawn.',
  },
  {
    id: 'sports',
    title: 'Multi-Sport Arena & Squash Court',
    category: 'Sports & Active',
    areaOrSpec: 'Championship Grade',
    description: 'Floodlit multipurpose court, indoor badminton & squash, table tennis, and half-basketball court.',
  },
  {
    id: 'podium-park',
    title: 'Vehicle-Free Landscaped Sky Podium',
    category: 'Nature & Serenity',
    areaOrSpec: '2,00,000+ Sq. Ft.',
    description: 'Over two lakh sq. ft. of pedestrian-only botanical gardens, reflexology paths, and senior citizen alcoves.',
  },
  {
    id: 'kids-zone',
    title: 'Adventure Play Park & Crèche',
    category: 'Nature & Serenity',
    areaOrSpec: 'EPDM Soft-Turf',
    description: 'Age-zoned sensory play mounds, climbing walls, skating loop, and supervised indoor toddler studio.',
  },
  {
    id: 'sustainability',
    title: 'EV Charging & Smart Security Grid',
    category: 'Sports & Active',
    areaOrSpec: '24/7 5-Tier Security',
    description: 'Dedicated EV charging bays, solar-heated water, rainwater harvesting, and ANPR boom barriers.',
  },
];

export const CONNECTIVITY_NODES: ConnectivityNode[] = [
  {
    id: 'hinjewadi',
    name: 'Hinjawadi Rajiv Gandhi Infotech Park',
    category: 'IT & Business',
    driveTime: '8 Mins',
    distance: '4.2 km',
    detail: 'Seamless daily commute to Phase 1, 2 & 3 tech campuses via Wakad–Tathawade link.',
  },
  {
    id: 'expressway',
    name: 'NH-48 Pune Expressway Corridor',
    category: 'Transit & Highways',
    driveTime: '4 Mins',
    distance: '1.8 km',
    detail: 'Direct arterial access across West Pune, Baner, and Balewadi High Street.',
  },
  {
    id: 'brts',
    name: 'Aundh–Ravet BRTS Corridor',
    category: 'Transit & Highways',
    driveTime: '3 Mins',
    distance: '1.1 km',
    detail: 'Rapid transit spine connecting Tathawade to Wakad, Pimple Saudagar & Aundh.',
  },
  {
    id: 'schools',
    name: 'Podar & Orchids International Schools',
    category: 'Education',
    driveTime: '5 Mins',
    distance: '2.0 km',
    detail: 'Top ICSE, CBSE, and IB institutions plus Indira & JSPM University campuses nearby.',
  },
  {
    id: 'healthcare',
    name: 'Pulse & Aditya Birla Memorial Hospital',
    category: 'Healthcare & Retail',
    driveTime: '7 Mins',
    distance: '3.4 km',
    detail: 'Quaternary emergency and multispecialty care within minutes.',
  },
  {
    id: 'retail',
    name: 'Phoenix Mall of the Millennium, Wakad',
    category: 'Healthcare & Retail',
    driveTime: '10 Mins',
    distance: '4.8 km',
    detail: 'West Pune’s premier luxury retail, IMAX cinema, and fine-dining destination.',
  },
];
