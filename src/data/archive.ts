import { WeaveType } from "./catalog";

export type SpaceTypology =
  | "Resort Poolside"
  | "Private Villa Terrace"
  | "Boutique Cafe"
  | "Hospitality Lobby";

export interface ArchiveInstallation {
  id: string;
  title: string;
  typology: SpaceTypology;
  weaveUsed: WeaveType;
  location: string;
  year: string;
  image: string;
  pieceSlugs: string[];
}

export const ARCHIVE_TYPOLOGIES: ("All" | SpaceTypology)[] = [
  "All",
  "Resort Poolside",
  "Private Villa Terrace",
  "Boutique Cafe",
  "Hospitality Lobby",
];

export const ARCHIVE_INSTALLATIONS: ArchiveInstallation[] = [
  {
    id: "arch-01",
    title: "Islavida Beachfront Terrace",
    typology: "Resort Poolside",
    weaveUsed: "Crazy Weave",
    location: "Island Garden City of Samal",
    year: "2026",
    image: "/images/products/samal-arch-canopy.jpg",
    pieceSlugs: ["samal-arch-canopy", "islavida-waterfall-bar"],
  },
  {
    id: "arch-02",
    title: "Calinan Travertine Residence",
    typology: "Private Villa Terrace",
    weaveUsed: "Rib Type",
    location: "Calinan, Davao City",
    year: "2026",
    image: "/images/products/calinan-crescent-sectional.jpg",
    pieceSlugs: ["calinan-crescent-sectional"],
  },
  {
    id: "arch-03",
    title: "Talomo Poolside Pavilion",
    typology: "Boutique Cafe",
    weaveUsed: "Crazy Weave",
    location: "Talomo District, Davao City",
    year: "2025",
    image: "/images/products/talomo-bistro-set.jpg",
    pieceSlugs: ["talomo-bistro-set"],
  },
  {
    id: "arch-04",
    title: "Eden Ridge Stone Veranda",
    typology: "Private Villa Terrace",
    weaveUsed: "Crazy Weave",
    location: "Eden, Toril, Davao City",
    year: "2025",
    image: "/images/products/eden-driftwood-lounge.jpg",
    pieceSlugs: ["eden-driftwood-lounge"],
  },
  {
    id: "arch-05",
    title: "Lanang Courtyard Dining",
    typology: "Hospitality Lobby",
    weaveUsed: "Rib Type",
    location: "Lanang, Davao City",
    year: "2026",
    image: "/images/products/lanang-marble-dining.jpg",
    pieceSlugs: ["lanang-marble-dining", "buhangin-leaf-accent"],
  },
  {
    id: "arch-06",
    title: "Matina Infinity Deck",
    typology: "Resort Poolside",
    weaveUsed: "Rib Type",
    location: "Matina, Davao City",
    year: "2026",
    image: "/images/products/matina-sun-lounger.jpg",
    pieceSlugs: ["matina-sun-lounger"],
  },
];

