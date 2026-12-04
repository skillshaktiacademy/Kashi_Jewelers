// Gupta Jewellers - Luxury Sample Dataset

export const INITIAL_RATES = {
  gold24k: 79850, // per 10g
  gold22k: 73200, // per 10g
  gold18k: 59900, // per 10g
  gold14k: 46600, // per 10g
  silver999: 94500, // per 1kg
  silver925: 87500, // per 1kg
  lastUpdated: new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
};

export const CATEGORIES = [
  {
    id: 'bridal',
    name: 'Bridal & Polki Sets',
    tagline: 'Imperial heirloom sets crafted for the royal bride',
    itemCount: 28,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'necklaces',
    name: 'Royal Gold Necklaces',
    tagline: 'Intricate temple, antique and contemporary 22K gold chokers',
    itemCount: 42,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'solitaires',
    name: 'Certified Solitaires & Rings',
    tagline: 'IGI & GIA certified diamonds with exceptional cut and fire',
    itemCount: 35,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'bangles',
    name: 'Antique Bangles & Kadas',
    tagline: 'Hand-carved peacocks, filigree patterns and royal nakshi work',
    itemCount: 31,
    image: 'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=1000&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'earrings',
    name: 'Heritage Jhumkas & Chandbalis',
    tagline: 'Cascading pearls, uncut polki and chandelier silhouettes',
    itemCount: 24,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop',
    featured: true
  },
  {
    id: 'silver',
    name: 'Pure Silver Art & Heirlooms',
    tagline: '92.5 Sterling silver chains, crafted puja utensils and anklets',
    itemCount: 19,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    featured: true
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'GJ-1001',
    name: 'Maharani Polki & Emerald Bridal Choker',
    category: 'bridal',
    collection: 'Royal Heritage',
    price: 485000,
    metal: '22K Antique Yellow Gold',
    grossWeight: '84.60 g',
    netGoldWeight: '62.40 g',
    gemstones: 'Uncut Syndicate Polki Diamonds (18.2 cts), Zambian Emerald Drops (24.0 cts)',
    purity: '22K (916 BIS Hallmarked)',
    certification: 'IGI Certified Natural Diamonds',
    sku: 'GJ-POLKI-849',
    description: 'An imperial heirloom masterpiece hand-forged by master karigars of Varanasi. Features floral jadau motifs set with luminous syndicate polki diamonds and crowned with natural tear-drop Zambian emeralds.',
    inStock: true,
    isTrending: true,
    isNew: false,
    rating: 5.0,
    reviewsCount: 14,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: true
  },
  {
    id: 'GJ-1002',
    name: 'The Celestial Crown Solitaire Ring',
    category: 'solitaires',
    collection: 'Imperial Diamond',
    price: 320000,
    metal: '18K Rose & White Gold',
    grossWeight: '5.80 g',
    netGoldWeight: '5.40 g',
    gemstones: '2.01 Carat Round Brilliant Center Diamond (VVS1, E Color, Excellent Cut)',
    purity: '18K (750 BIS Hallmarked)',
    certification: 'GIA Sealed Certificate #2491028',
    sku: 'GJ-SOL-201',
    description: 'A breathtaking two-carat center solitaire perched on a pavé-encrusted micro-eternity band. Designed with a hidden halo of brilliant diamonds to catch light from every angle.',
    inStock: true,
    isTrending: true,
    isNew: true,
    rating: 4.9,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: true
  },
  {
    id: 'GJ-1003',
    name: 'Devangana Temple Nakshi Gold Haar',
    category: 'necklaces',
    collection: 'Temple Antiques',
    price: 365000,
    metal: '22K Hallmarked Antique Gold',
    grossWeight: '58.20 g',
    netGoldWeight: '58.20 g',
    gemstones: 'Natural South Sea Pearls & Ruby accents',
    purity: '22K (916 BIS Hallmarked)',
    certification: 'BIS Hallmark with Unique HUID',
    sku: 'GJ-TMP-582',
    description: 'Depicting Goddess Lakshmi flanked by divine elephants. Intricately beaten and hand-engraved with matte antique polish and suspended south-sea pearl clusters.',
    inStock: true,
    isTrending: false,
    isNew: true,
    rating: 5.0,
    reviewsCount: 9,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: false
  },
  {
    id: 'GJ-1004',
    name: 'Mayur Royal Filigree Gold Kada (Pair)',
    category: 'bangles',
    collection: 'Royal Heritage',
    price: 295000,
    metal: '22K Yellow Gold with Antique Patina',
    grossWeight: '46.50 g',
    netGoldWeight: '46.50 g',
    gemstones: 'Cabochon Cut Burmese Rubies in peacock eyes',
    purity: '22K (916 BIS Hallmarked)',
    certification: 'BIS Hallmark with Unique HUID',
    sku: 'GJ-BNG-465',
    description: 'Pair of handcrafted openable kadas with peacock finials. Adorned with delicate jaali filigree work and screw-lock mechanism for effortless elegance.',
    inStock: true,
    isTrending: true,
    isNew: false,
    rating: 4.8,
    reviewsCount: 17,
    image: 'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: true
  },
  {
    id: 'GJ-1005',
    name: 'Noor-E-Chaman Chandbali Jhumkas',
    category: 'earrings',
    collection: 'Nawabi Heirloom',
    price: 185000,
    metal: '22K Gold & Kundan',
    grossWeight: '29.30 g',
    netGoldWeight: '22.10 g',
    gemstones: 'Basra seed pearls, fine cut Kundan crystals, Pink Tourmalines',
    purity: '22K (916 BIS Hallmarked)',
    certification: 'IGI Diamond & Gem Lab Certificate',
    sku: 'GJ-JHM-293',
    description: 'Magnificent cascading crescent moon earrings with delicate pearl bunches and Meenakari enamel art on the reverse side.',
    inStock: true,
    isTrending: true,
    isNew: true,
    rating: 5.0,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: false
  },
  {
    id: 'GJ-1006',
    name: 'Rajputana Heritage Silver Payal & Anklets',
    category: 'silver',
    collection: 'Sterling Heirlooms',
    price: 48000,
    metal: '92.5 Sterling Silver',
    grossWeight: '185.00 g',
    netGoldWeight: 'N/A',
    gemstones: 'Semi-precious Onyx beads and musical silver ghungroos',
    purity: '925 Sterling Silver Hallmarked',
    certification: '925 Purity Authenticity Card',
    sku: 'GJ-SLV-185',
    description: 'Traditional solid silver bridal anklet pair featuring floral embossing, intricate chain weave and soothing musical chiming bells.',
    inStock: true,
    isTrending: false,
    isNew: false,
    rating: 4.7,
    reviewsCount: 8,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: false
  },
  {
    id: 'GJ-1007',
    name: 'The Empress Oval Diamond Tennis Bracelet',
    category: 'solitaires',
    collection: 'Imperial Diamond',
    price: 540000,
    metal: '18K White Gold',
    grossWeight: '14.20 g',
    netGoldWeight: '12.80 g',
    gemstones: '6.45 Carats Total Oval Cut Diamonds (VS2+, F-G Color, Hand-matched)',
    purity: '18K (750 BIS Hallmarked)',
    certification: 'IGI International Lab Certificate',
    sku: 'GJ-DIA-645',
    description: 'A continuous ribbon of scintillating oval-cut diamonds, meticulously hand-selected for uniform brilliance and held by double-prong platinum settings.',
    inStock: true,
    isTrending: true,
    isNew: true,
    rating: 5.0,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: true
  },
  {
    id: 'GJ-1008',
    name: 'Suryavanshi Antique Mango Mala (Kante)',
    category: 'necklaces',
    collection: 'Temple Antiques',
    price: 410000,
    metal: '22K Yellow Gold Antique',
    grossWeight: '66.40 g',
    netGoldWeight: '66.40 g',
    gemstones: 'Burmese Ruby cabochons',
    purity: '22K (916 BIS Hallmarked)',
    certification: 'BIS Hallmark with Unique HUID',
    sku: 'GJ-MNG-664',
    description: 'The iconic traditional mango motif necklace symbolising abundance and fertility, finished with antique red patina and matched ear studs.',
    inStock: true,
    isTrending: false,
    isNew: false,
    rating: 4.9,
    reviewsCount: 11,
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop'
    ],
    showcase3dAvailable: false
  }
];

export const SALESMEN = [
  {
    id: 'SM-01',
    name: 'Vikram Mehta',
    role: 'Senior Gemologist & High Jewellery Specialist',
    phone: '+91 98390 12345',
    activeRequests: 2,
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'SM-02',
    name: 'Priya Sharma',
    role: 'Bridal Trousseau & Heritage Consultant',
    phone: '+91 98390 54321',
    activeRequests: 1,
    rating: 5.0,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'SM-03',
    name: 'Rajesh Verma',
    role: 'Polki & Antique Gold Specialist',
    phone: '+91 98390 98765',
    activeRequests: 0,
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop'
  }
];

export const INITIAL_SHOWROOM_REQUESTS = [
  {
    id: 'REQ-8821',
    customerName: 'Ananya Singhania',
    customerPhone: '+91 98765 43210',
    counter: 'Counter 03 - Bridal Lounge',
    productId: 'GJ-1001',
    productName: 'Maharani Polki & Emerald Bridal Choker',
    productSku: 'GJ-POLKI-849',
    productImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format&fit=crop',
    price: 485000,
    timestamp: '10 mins ago',
    status: 'in-presentation', // 'pending' | 'assigned' | 'in-presentation' | 'completed'
    assignedTo: 'Priya Sharma',
    notes: 'Bride looking for matching nath and maang tikka.'
  },
  {
    id: 'REQ-8822',
    customerName: 'Rohan Mehra',
    customerPhone: '+91 98111 22334',
    counter: 'Counter 01 - Solitaire Gallery',
    productId: 'GJ-1002',
    productName: 'The Celestial Crown Solitaire Ring',
    productSku: 'GJ-SOL-201',
    productImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop',
    price: 320000,
    timestamp: '25 mins ago',
    status: 'assigned',
    assignedTo: 'Vikram Mehta',
    notes: 'Client inquiring about GIA clarity grade and laser inscription.'
  },
  {
    id: 'REQ-8820',
    customerName: 'Devika Agarwal',
    customerPhone: '+91 99222 33445',
    counter: 'VIP Suite A',
    productId: 'GJ-1004',
    productName: 'Mayur Royal Filigree Gold Kada (Pair)',
    productSku: 'GJ-BNG-465',
    productImage: 'https://images.unsplash.com/photo-1611591475870-b184f475fdf9?q=80&w=400&auto=format&fit=crop',
    price: 295000,
    timestamp: '45 mins ago',
    status: 'completed',
    assignedTo: 'Vikram Mehta',
    notes: 'Order confirmed with custom sizing.'
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    tagline: 'Imperial Bridal Trousseau 2026',
    title: 'Elegance That Becomes Your Legacy.',
    subtitle: 'Discover exquisite 22K antique gold, uncut Syndicate Polki, and certified solitaires hand-forged to celebrate every milestone of life.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1600&auto=format&fit=crop',
    primaryCta: 'Explore Collection',
    secondaryCta: 'Experience 3D Showroom'
  },
  {
    id: 2,
    tagline: 'Mastery of Light & Fire',
    title: 'Certified Solitaires Crafted For Eternity.',
    subtitle: 'Each solitaire is hand-selected by our GIA gemologists for unmatched cut brilliance, zero fluorescence, and everlasting radiance.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1600&auto=format&fit=crop',
    primaryCta: 'View Solitaire Gallery',
    secondaryCta: 'Customize in 3D'
  },
  {
    id: 3,
    tagline: 'Sacred Temple Nakshi Heirlooms',
    title: 'Divine Heritage Carved in Pure 22K Gold.',
    subtitle: 'Preserving thousand-year-old architectural temple jewellery techniques by master heritage artisans of Varanasi.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1600&auto=format&fit=crop',
    primaryCta: 'View Temple Craft',
    secondaryCta: 'Calculate Gold Value'
  }
];

export const MODEL_EDITORIALS = [
  {
    id: 'ED-01',
    title: 'The Nizam Royal Court',
    subtitle: 'Featuring the Noor-E-Avadh Polki Collar & Colombian Emerald Drops',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop',
    designerQuote: '"Jewellery is not mere ornament; it is the physical poetry of lineage and timeless grace."'
  },
  {
    id: 'ED-02',
    title: 'Modern Solitaire Grace',
    subtitle: 'The 3-Carat Emerald Cut Solitaire Pendant in 18K Platinum Alloy',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    designerQuote: '"Clean geometric proportions marrying contemporary architecture with classic brilliance."'
  },
  {
    id: 'ED-03',
    title: 'Varanasi Temple Heirlooms',
    subtitle: 'Hand-chiseled 22K Lakshmi Mala with natural South Sea baroque pearls',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop',
    designerQuote: '"Generations of sacred craftsmanship etched into pure Indian gold."'
  }
];

export const REVIEWS = [
  {
    id: 'REV-01',
    author: 'Kavita Singhania',
    city: 'Varanasi',
    rating: 5,
    title: 'Exceptional Bridal Trousseau Experience',
    comment: 'Gupta Jewellers created our complete wedding jewellery set. The transparency in gold weight, purity testing on their in-house Karatmeter, and the warmth of the staff was truly unforgettable.',
    date: '2 weeks ago',
    verified: true,
    approved: true
  },
  {
    id: 'REV-02',
    author: 'Aditya & Meera Kapoor',
    city: 'New Delhi',
    rating: 5,
    title: 'Flawless 2-Carat Solitaire Engagement Ring',
    comment: 'The digital showroom preview and 3D inspection gave us absolute confidence. When we visited the boutique to view the ring, it sparkled beyond words. GIA sealed certificate verified immediately.',
    date: '1 month ago',
    verified: true,
    approved: true
  },
  {
    id: 'REV-03',
    author: 'Dr. Rameshwar Nath',
    city: 'Lucknow',
    rating: 5,
    title: 'Our Family Jeweller for Three Generations',
    comment: 'My grandfather bought gold coins here 40 years ago; today I bought my daughter’s wedding polki set. Gupta Jewellers remains the benchmark of integrity, design purity and fair pricing.',
    date: '3 weeks ago',
    verified: true,
    approved: true
  }
];

export const TRUST_PILLARS = [
  {
    title: '100% BIS Hallmarked',
    subtitle: 'Laser engraved with unique 6-digit HUID code for foolproof purity assurance',
    icon: 'ShieldCheck'
  },
  {
    title: 'IGI & GIA Certified',
    subtitle: 'Each natural diamond is authenticated by the world’s leading gemological institutes',
    icon: 'Gem'
  },
  {
    title: 'Complete Price Transparency',
    subtitle: 'Zero hidden costs. Clear itemised breakdown of gold weight, making charges & GST',
    icon: 'Scale'
  },
  {
    title: 'Lifetime Buyback & Exchange',
    subtitle: 'Assured 100% gold exchange value and guaranteed buyback policy across India',
    icon: 'RefreshCw'
  }
];

