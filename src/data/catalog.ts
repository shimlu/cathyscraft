export type CollectionCategory =
  | "All Collections"
  | "Loungers & Daybeds"
  | "Sectionals & Sofas"
  | "Dining & Accent"
  | "Hospitality & Resort";

export type WeaveType = "Crazy Weave" | "Rib Type";

export interface FiberTone {
  name: string;
  hex: string;
  description: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categories: Exclude<CollectionCategory, "All Collections">[];
  primaryCategory: Exclude<CollectionCategory, "All Collections">;
  defaultWeave: WeaveType;
  availableWeaves: WeaveType[];
  specLine: string;
  shortDescription: string;
  dimensions: string;
  frameSpec: string;
  uvRating: string;
  cushionSpec: string;
  leadTime: string;
  image: string;
  featured: boolean;
  idealFor: string;
}

export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  "All Collections",
  "Loungers & Daybeds",
  "Sectionals & Sofas",
  "Dining & Accent",
  "Hospitality & Resort",
];

export const FIBER_TONES: FiberTone[] = [
  {
    name: "Natural Honey",
    hex: "#B88B58",
    description: "Sun-warmed golden rattan tone suited to travertine terraces.",
  },
  {
    name: "Driftwood Grey",
    hex: "#9E9B95",
    description: "Weathered coastal silver-grey for minimalist stone decks.",
  },
  {
    name: "Espresso Bark",
    hex: "#3A2A22",
    description: "Deep roasted earth tone with subtle natural grain variation.",
  },
  {
    name: "Charcoal",
    hex: "#232422",
    description: "Architectural matte obsidian weave for high-contrast pavilions.",
  },
];

export const WEAVE_SPECS: Record<
  WeaveType,
  {
    title: string;
    code: string;
    summary: string;
    tensionNote: string;
    idealSetting: string;
  }
> = {
  "Crazy Weave": {
    title: 'Signature "Crazy Weave"',
    code: "WEAVE INDEX 01",
    summary:
      "Organic, multi-directional hand-woven pattern delivering sculptural depth and tactile warmth.",
    tensionNote:
      "Cross-locked hand tension distributes load evenly across irregular curves.",
    idealSetting: "Poolside decks, garden verandas, and resort lounges.",
  },
  "Rib Type": {
    title: 'Sleek "Rib Type" Texture',
    code: "WEAVE INDEX 02",
    summary:
      "Clean, linear architectural ribbing tailored for contemporary villas and minimalist resorts.",
    tensionNote:
      "Precision vertical cord alignment wrapped taut over concealed non-rust frames.",
    idealSetting: "Modern terraces, hotel courtyards, and architectural dining.",
  },
};

export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: "cc-01",
    slug: "samal-arch-canopy",
    name: "Samal Arch Canopy Booth",
    categories: ["Loungers & Daybeds", "Hospitality & Resort"],
    primaryCategory: "Loungers & Daybeds",
    defaultWeave: "Crazy Weave",
    availableWeaves: ["Crazy Weave", "Rib Type"],
    specLine: "Crazy Weave · UV Synthetic Rattan · Non-Rust Frame",
    shortDescription:
      "Circular-arch poolside canopy enclosing facing lounge benches and a central woven table.",
    dimensions: "260 cm W × 190 cm D × 225 cm H",
    frameSpec: "Powder-coated marine-grade aluminum, non-rust architecture",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Quick-dry outdoor foam with removable water-repellent linen",
    leadTime: "3–4 Weeks · Made in Toril, Davao",
    image: "/images/products/samal-arch-canopy.jpg",
    featured: true,
    idealFor: "Resort Poolside & Flagship Cabanas",
  },
  {
    id: "cc-02",
    slug: "calinan-crescent-sectional",
    name: "Calinan Crescent Sectional",
    categories: ["Sectionals & Sofas", "Hospitality & Resort"],
    primaryCategory: "Sectionals & Sofas",
    defaultWeave: "Rib Type",
    availableWeaves: ["Rib Type", "Crazy Weave"],
    specLine: "Rib Type · UV Synthetic Rattan · Non-Rust Frame",
    shortDescription:
      "Sweeping semi-circular sectional paired with an oval smoked-glass ribbed coffee table.",
    dimensions: "340 cm Span × 110 cm D × 78 cm H",
    frameSpec: "Welded non-rust aluminum chassis with recessed glides",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "High-resilience marine-grade foam in Sun-Bleached Sand",
    leadTime: "3–4 Weeks · Made in Toril, Davao",
    image: "/images/products/calinan-crescent-sectional.jpg",
    featured: true,
    idealFor: "Private Villa Terraces & Resort Lounges",
  },
  {
    id: "cc-03",
    slug: "eden-driftwood-lounge",
    name: "Eden Driftwood Lounge Suite",
    categories: ["Sectionals & Sofas", "Hospitality & Resort"],
    primaryCategory: "Sectionals & Sofas",
    defaultWeave: "Crazy Weave",
    availableWeaves: ["Crazy Weave", "Rib Type"],
    specLine: "Crazy Weave · Driftwood Fiber · Non-Rust Frame",
    shortDescription:
      "Sculpted three-seater sofa, twin cocoon armchairs, and oval glass-top table in Driftwood Grey.",
    dimensions: "Sofa 215 cm W · Armchairs 88 cm W · Table 115 cm W",
    frameSpec: "Corrosion-proof tubular aluminum internal structure",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Solution-dyed weather-resistant acrylic upholstery",
    leadTime: "2–3 Weeks · Made in Toril, Davao",
    image: "/images/products/eden-driftwood-lounge.jpg",
    featured: true,
    idealFor: "Covered Verandas & Penthouse Terraces",
  },
  {
    id: "cc-04",
    slug: "talomo-bistro-set",
    name: "Talomo Open-Weave Bistro",
    categories: ["Dining & Accent", "Hospitality & Resort"],
    primaryCategory: "Dining & Accent",
    defaultWeave: "Crazy Weave",
    availableWeaves: ["Crazy Weave"],
    specLine: "Crazy Weave · UV Synthetic Rattan · Non-Rust Frame",
    shortDescription:
      "Pair of high-back open crazy-weave armchairs with a tempered-glass poolside bistro table.",
    dimensions: "Chairs 62 × 64 × 92 cm · Table 75 cm Ø × 74 cm H",
    frameSpec: "Slimline non-rust powder-coated aluminum legs",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Optional tailored tie-on outdoor seat pad",
    leadTime: "10–14 Days · Made in Toril, Davao",
    image: "/images/products/talomo-bistro-set.jpg",
    featured: true,
    idealFor: "Poolside Cafes & Balcony Suites",
  },
  {
    id: "cc-05",
    slug: "lanang-marble-dining",
    name: "Lanang Pedestal Dining Set",
    categories: ["Dining & Accent", "Hospitality & Resort"],
    primaryCategory: "Dining & Accent",
    defaultWeave: "Rib Type",
    availableWeaves: ["Rib Type"],
    specLine: "Rib Type · Honed Stone Top · Non-Rust Frame",
    shortDescription:
      "Four vertical-ribbed armchairs circling a veined stone-top hourglass pedestal table.",
    dimensions: "Table 120 cm Ø × 75 cm H · Chairs 60 × 62 × 78 cm",
    frameSpec: "Reinforced non-rust aluminum hourglass pedestal",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Tailored quick-dry outdoor seat cushions",
    leadTime: "2–3 Weeks · Made in Toril, Davao",
    image: "/images/products/lanang-marble-dining.jpg",
    featured: true,
    idealFor: "Resort Dining Pavilions & Private Patios",
  },
  {
    id: "cc-06",
    slug: "toril-cocoon-chair",
    name: "Toril Ribbed Cocoon Chair",
    categories: ["Loungers & Daybeds", "Dining & Accent"],
    primaryCategory: "Loungers & Daybeds",
    defaultWeave: "Rib Type",
    availableWeaves: ["Rib Type", "Crazy Weave"],
    specLine: "Rib Type · UV Synthetic Rattan · Non-Rust Frame",
    shortDescription:
      "Architectural circular cocoon shell in open espresso ribbing on an X-braced base.",
    dimensions: "108 cm W × 92 cm D × 145 cm H",
    frameSpec: "Cross-braced non-rust aluminum & steel-core support",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Deep enveloping cushion set with three bolster pillows",
    leadTime: "2 Weeks · Made in Toril, Davao",
    image: "/images/products/toril-cocoon-chair.jpg",
    featured: true,
    idealFor: "Reading Verandas & Garden Retreats",
  },
  {
    id: "cc-07",
    slug: "piedad-six-seater-dining",
    name: "Piedad Six-Seater Dining",
    categories: ["Dining & Accent", "Hospitality & Resort"],
    primaryCategory: "Dining & Accent",
    defaultWeave: "Crazy Weave",
    availableWeaves: ["Crazy Weave", "Rib Type"],
    specLine: "Tight Flat Weave · Tempered Glass · Non-Rust Frame",
    shortDescription:
      "Full-scale six-chair architectural dining table with woven frame apron and glass surface.",
    dimensions: "Table 180 × 100 × 75 cm · 6 Armchairs",
    frameSpec: "Heavy-duty resort-grade non-rust aluminum frame",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Contoured woven seat; optional upholstered pad",
    leadTime: "2–3 Weeks · Made in Toril, Davao",
    image: "/images/products/piedad-six-seater-dining.jpg",
    featured: false,
    idealFor: "Family Verandas & Resort Restaurants",
  },
  {
    id: "cc-08",
    slug: "islavida-waterfall-bar",
    name: "Islavida Waterfall Bar Set",
    categories: ["Hospitality & Resort", "Dining & Accent"],
    primaryCategory: "Hospitality & Resort",
    defaultWeave: "Crazy Weave",
    availableWeaves: ["Crazy Weave", "Rib Type"],
    specLine: "Resort Flat Weave · UV Synthetic Rattan · Non-Rust Frame",
    shortDescription:
      "Architectural waterfall-edge woven bar counter paired with four tuck-under stools.",
    dimensions: "Bar Table 150 × 75 × 102 cm · 4 Stools 40 × 40 × 74 cm",
    frameSpec: "Marine-grade non-rust aluminum with footrest crossbars",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Woven all-weather seat; weatherproof cushion optional",
    leadTime: "2–3 Weeks · Made in Toril, Davao",
    image: "/images/products/islavida-waterfall-bar.jpg",
    featured: false,
    idealFor: "Beachfront Bars & Poolside Terraces",
  },
  {
    id: "cc-09",
    slug: "buhangin-leaf-accent",
    name: "Buhangin Botanical Accent Pair",
    categories: ["Dining & Accent", "Loungers & Daybeds"],
    primaryCategory: "Dining & Accent",
    defaultWeave: "Rib Type",
    availableWeaves: ["Rib Type"],
    specLine: "Sculptural Rib · Botanical Finish · Non-Rust Frame",
    shortDescription:
      "Twin high-back leaf-silhouette chairs on open drum bases with matching round side table.",
    dimensions: "Chairs 72 × 72 × 138 cm · Side Table 55 cm Ø × 52 cm H",
    frameSpec: "Custom-bent non-rust aluminum botanical armature",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Round tailored outdoor cushion in warm chalk linen",
    leadTime: "2–3 Weeks · Made in Toril, Davao",
    image: "/images/products/buhangin-leaf-accent.jpg",
    featured: false,
    idealFor: "Boutique Hotel Lobbies & Sunlit Atriums",
  },
  {
    id: "cc-10",
    slug: "matina-sun-lounger",
    name: "Matina Poolside Sun Lounger",
    categories: ["Loungers & Daybeds", "Hospitality & Resort"],
    primaryCategory: "Loungers & Daybeds",
    defaultWeave: "Rib Type",
    availableWeaves: ["Rib Type", "Crazy Weave"],
    specLine: "Rib Type · Multi-Position Back · Non-Rust Frame",
    shortDescription:
      "Low-profile resort sun loungers with five-position reclining backrest and woven side table.",
    dimensions: "205 cm L × 76 cm W × 34 cm H",
    frameSpec: "Anodized non-rust aluminum deck frame with rear wheels",
    uvRating: "3,000-hour tropical UV-stabilized virgin HDPE",
    cushionSpec: "Sun-bleached sand quick-dry reticulated foam mattress",
    leadTime: "2 Weeks · Made in Toril, Davao",
    image: "/images/products/matina-sun-lounger.jpg",
    featured: false,
    idealFor: "Infinity Pool Decks & Coastal Resorts",
  },
];

