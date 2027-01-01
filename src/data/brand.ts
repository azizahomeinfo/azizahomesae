// Single source of truth for verified Aziza Home packages, pricing, 7 style themes,
// and factual studio metadata. Matches public/llms.txt and workspace package pricing.

export type LayoutKey = "studio" | "1b" | "2b" | "3b";
export type TierKey = "essential" | "premium" | "luxury";

export interface LayoutMeta {
  key: LayoutKey;
  label: string;
  shortLabel: string;
}

export const LAYOUTS: LayoutMeta[] = [
  { key: "studio", label: "Studio", shortLabel: "Studio" },
  { key: "1b", label: "1 Bedroom", shortLabel: "1 BR" },
  { key: "2b", label: "2 Bedrooms", shortLabel: "2 BR" },
  { key: "3b", label: "3 Bedrooms", shortLabel: "3 BR" },
];

export interface PackageTier {
  id: TierKey;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  bestFor: string;
  wallDesign: string;
  wallpaperOrPaint: string;
  prices: Record<LayoutKey, number>;
  featured?: boolean;
}

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: "essential",
    name: "Aziza Essential",
    shortName: "Essential",
    tagline: "Complete move-in furnishing without wall works",
    description:
      "All furniture, decorative wall frames, rugs, lighting, curtains and table decor for the entire apartment. Clean, durable and ready for long-term tenants.",
    bestFor: "Long-term rentals and fast handovers",
    wallDesign: "None",
    wallpaperOrPaint: "None",
    prices: {
      studio: 26000,
      "1b": 34500,
      "2b": 46000,
      "3b": 60500,
    },
  },
  {
    id: "premium",
    name: "Aziza Premium",
    shortName: "Premium",
    tagline: "Everything in Essential plus a living room feature wall",
    description:
      "Complete furnishing paired with one designed living-area feature wall and 1 to 4 wallpaper or paint applications tailored to your layout.",
    bestFor: "Holiday homes and higher rental yields",
    wallDesign: "One living-area feature wall",
    wallpaperOrPaint: "1 to 4 applications",
    prices: {
      studio: 30500,
      "1b": 42000,
      "2b": 63500,
      "3b": 84000,
    },
    featured: true,
  },
  {
    id: "luxury",
    name: "Aziza Luxury",
    shortName: "Luxury",
    tagline: "Full architectural wall design across living and bedrooms",
    description:
      "Upgraded feature walls in both the living room and bedroom, custom joinery accents, richer natural textures and gallery-grade styling.",
    bestFor: "Prime residences and high-rate holiday homes",
    wallDesign: "Living room and bedroom feature walls",
    wallpaperOrPaint: "Integrated wall treatments",
    prices: {
      studio: 52500,
      "1b": 76000,
      "2b": 98500,
      "3b": 115000,
    },
  },
];

export const formatAed = (amount: number): string =>
  `AED ${amount.toLocaleString("en-US")}`;

export interface StyleTheme {
  slug: string;
  name: string;
  palette: [string, string, string];
  materials: string;
  summary: string;
  heroImage: string;
  tierImages: Record<TierKey, string>;
}

export const STYLE_THEMES: StyleTheme[] = [
  {
    slug: "japandi",
    name: "Japandi",
    palette: ["#E8E2D6", "#8B735B", "#3C422B"],
    materials: "Pale oak, linen weave, fluted timber, travertine",
    summary: "Our house style: Japanese calm paired with warm Scandinavian craft.",
    heroImage: "/catalog/japandi/hero.jpeg",
    tierImages: {
      essential: "/catalog/japandi/essential.jpeg",
      premium: "/catalog/japandi/premium.jpeg",
      luxury: "/catalog/japandi/luxury.jpeg",
    },
  },
  {
    slug: "aura",
    name: "Aura",
    palette: ["#F1EDE6", "#C8B8A2", "#59534B"],
    materials: "Ivory boucle, brushed champagne brass, soft stone",
    summary: "Bright coastal softness built to reflect Dubai Marina and Harbour light.",
    heroImage: "/catalog/aura/hero.jpeg",
    tierImages: {
      essential: "/catalog/aura/essential.jpeg",
      premium: "/catalog/aura/premium.jpeg",
      luxury: "/catalog/aura/luxury.jpeg",
    },
  },
  {
    slug: "terra",
    name: "Terra",
    palette: ["#E3D7C8", "#9E7858", "#4A3C31"],
    materials: "Smoked walnut, warm clay textiles, honed marble",
    summary: "Grounded timber walls and desert earth tones with tactile warmth.",
    heroImage: "/catalog/terra/hero.jpeg",
    tierImages: {
      essential: "/catalog/terra/essential.jpeg",
      premium: "/catalog/terra/premium.jpeg",
      luxury: "/catalog/terra/luxury.jpeg",
    },
  },
  {
    slug: "modern-elite",
    name: "Modern Elite",
    palette: ["#E5E3DF", "#74716B", "#262523"],
    materials: "Charcoal veneer, veined stone, crisp architectural lines",
    summary: "Tailored executive clarity suited to Downtown and Business Bay towers.",
    heroImage: "/catalog/modern-elite/hero.jpeg",
    tierImages: {
      essential: "/catalog/modern-elite/essential.jpeg",
      premium: "/catalog/modern-elite/premium.jpeg",
      luxury: "/catalog/modern-elite/luxury.jpeg",
    },
  },
  {
    slug: "prestige",
    name: "Prestige",
    palette: ["#ECE6DC", "#A68F72", "#3A342D"],
    materials: "Panelled moulding, warm bronze, velvet upholstery",
    summary: "Refined hotel-suite proportion with classic architectural panelling.",
    heroImage: "/catalog/prestige/hero.jpeg",
    tierImages: {
      essential: "/catalog/prestige/essential.jpeg",
      premium: "/catalog/prestige/premium.jpeg",
      luxury: "/catalog/prestige/luxury.jpeg",
    },
  },
  {
    slug: "regal",
    name: "Regal",
    palette: ["#EFECE5", "#B59C78", "#2E2B26"],
    materials: "Sculpted marble, deep walnut, curated statement lighting",
    summary: "Formal presence designed for larger residences and prime waterfront views.",
    heroImage: "/catalog/regal/hero.jpeg",
    tierImages: {
      essential: "/catalog/regal/essential.jpeg",
      premium: "/catalog/regal/premium.jpeg",
      luxury: "/catalog/regal/luxury.jpeg",
    },
  },
  {
    slug: "minimalistic",
    name: "Minimalistic",
    palette: ["#F3F2EE", "#C5C2BA", "#31302D"],
    materials: "Matte limestone, low-profile seating, monochrome linen",
    summary: "Quiet restraint with clean sightlines and zero visual clutter.",
    heroImage: "/catalog/minimalistic/hero.jpeg",
    tierImages: {
      essential: "/catalog/minimalistic/essential.jpeg",
      premium: "/catalog/minimalistic/premium.jpeg",
      luxury: "/catalog/minimalistic/luxury.jpeg",
    },
  },
];

export const BRAND_CONTACT = {
  whatsappDigits: "971559779635",
  phoneDisplay: "+971 55 977 9635",
  phoneHref: "tel:+971559779635",
  email: "info@azizahomes.com",
  emailHref: "mailto:info@azizahomes.com",
  hours: "Monday to Friday, 9:00 AM - 6:00 PM GST",
  location: "Dubai, UAE (on-site consultations across all Dubai communities; no showroom)",
  foundedYear: 2022,
  timeline: "7-20 days from confirmation and building access",
  disambiguation:
    "Aziza Home is an independent Dubai interior design studio founded in 2022 and is not affiliated with Azizi Developments.",
} as const;

export const DUBAI_AREAS: ReadonlyArray<{ slug: string; name: string }> = [
  { slug: "dubai-marina", name: "Dubai Marina" },
  { slug: "downtown-dubai", name: "Downtown Dubai" },
  { slug: "business-bay", name: "Business Bay" },
  { slug: "jumeirah-village-circle", name: "Jumeirah Village Circle" },
  { slug: "palm-jumeirah", name: "Palm Jumeirah" },
  { slug: "dubai-hills-estate", name: "Dubai Hills Estate" },
  { slug: "city-walk", name: "City Walk" },
  { slug: "jbr", name: "JBR (Jumeirah Beach Residence)" },
  { slug: "dubai-creek-harbour", name: "Dubai Creek Harbour" },
  { slug: "damac-hills", name: "Damac Hills" },
  { slug: "arabian-ranches", name: "Arabian Ranches" },
  { slug: "meydan", name: "Meydan & MBR City" },
  { slug: "jumeirah-lakes-towers", name: "JLT (Jumeirah Lakes Towers)" },
];
