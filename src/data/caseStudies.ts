// Real project case studies ("/portfolio/<slug>").
// Every entry documents a REAL completed project with facts provided by the owner
// and the project's own photographs. Never invent metrics or client details.

import palace1 from "@/assets/case-palace-emaar-beachfront-1.webp";
import palace2 from "@/assets/case-palace-emaar-beachfront-2.webp";
import palace3 from "@/assets/case-palace-emaar-beachfront-3.webp";
import palace4 from "@/assets/case-palace-emaar-beachfront-4.webp";
import palace5 from "@/assets/case-palace-emaar-beachfront-5.webp";
import palace6 from "@/assets/case-palace-emaar-beachfront-6.webp";

export interface CaseStudyImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface CaseStudyData {
  slug: string;
  building: string;
  area: string;
  areaSlug?: string;
  packageTier: "Essential" | "Premium" | "Luxury";
  timeline: string;
  title: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  subtitle: string;
  sections: { heading: string; paragraphs: string[] }[];
  images: CaseStudyImage[];
  heroIndex: number;
}

export const caseStudies: CaseStudyData[] = [
  {
    slug: "palace-emaar-beachfront",
    building: "Palace, Emaar Beachfront",
    area: "Emaar Beachfront, Dubai Harbour",
    areaSlug: "dubai-marina",
    packageTier: "Luxury",
    timeline: "15 days",
    title: "Palace, Emaar Beachfront - Luxury Furnishing Project | Aziza Home",
    metaDescription:
      "Real project: complete Luxury-tier furnishing of an apartment in Palace, Emaar Beachfront with custom feature walls, designer furniture and sea-view styling by Aziza Home.",
    keywords:
      "palace emaar beachfront furnishing, emaar beachfront apartment furnishing, palace beach residence interior, dubai harbour apartment furnishing, luxury furniture package dubai, emaar beachfront interior design",
    h1: "Palace, Emaar Beachfront",
    subtitle:
      "A complete Luxury-tier transformation on Dubai Harbour, from bare developer handover to sea-view sanctuary.",
    sections: [
      {
        heading: "The Brief & Setting",
        paragraphs: [
          "This apartment in Palace at Emaar Beachfront arrived as a bare handover unit: white walls, stone floors, and open sea views across Dubai Harbour toward the Marina skyline. The owner chose our Luxury package to bring the interior up to the standard of the tower, and the full transformation completed in 15 days.",
          "The design direction pairs warm minimalism with the waterfront light: ivory boucle seating, walnut millwork, natural stone, and restrained touches of sage green and terracotta that pick up the tones off the water.",
        ],
      },
      {
        heading: "Living & Dining",
        paragraphs: [
          "The open-plan living area is anchored by a modular boucle sofa and matching ottoman around a sculptural marble coffee table on turned-timber sphere legs, layered over a textured champagne rug. A sage-green barrel chair adds soft colour against the stone palette, while an olive tree brings greenery indoors.",
          "The dining corner carries the same material language: a round marble-top table on a conical walnut base ringed by sculptural keyhole-back chairs in ash and boucle, giving a compact four-seat layout that photographs cleanly without crowding circulation.",
        ],
      },
      {
        heading: "The Feature Wall",
        paragraphs: [
          "The focal wall follows the Luxury tier's signature millwork: a recessed television framed in crisp white joinery, a floating walnut console with warm LED underlighting, and backlit display shelving styled with ceramics and architecture monographs. Wall moulding and fluted panelling paired with three scalloped brass sconces give the wall depth flat paint cannot match.",
        ],
      },
      {
        heading: "The Primary Bedroom",
        paragraphs: [
          "The bedroom centres on a full-height arched plaster feature wall echoing the curve of the upholstered headboard, flanked by walnut piers with linear sconces. A sculptural fabric pendant hangs above crisp white bedding layered with terracotta and olive textiles, opening onto a furnished balcony overlooking the water.",
        ],
      },
      {
        heading: "Handover",
        paragraphs: [
          "Fifteen days after starting, the owner received a fully styled, photography-ready residence: every room furnished, curtains hung, shelves dressed and the balcony prepared for guests. Building permits, service-elevator bookings and installation at Emaar Beachfront were managed end to end by our Dubai studio.",
        ],
      },
    ],
    images: [
      {
        src: palace1,
        width: 1280,
        height: 1024,
        alt: "Open-plan living and dining room in Palace Emaar Beachfront with marble dining table, boucle sofa and sea view furnished by Aziza Home",
        caption: "Open-plan living and dining with sea views across Dubai Harbour",
      },
      {
        src: palace2,
        width: 1280,
        height: 1024,
        alt: "Bedroom in Palace Emaar Beachfront with arched plaster feature wall, walnut sconce piers and terracotta accent cushions",
        caption: "Primary bedroom with full-height arched feature wall and balcony access",
      },
      {
        src: palace3,
        width: 1280,
        height: 1024,
        alt: "Ivory modular boucle sofa with marble coffee table and panelled feature wall in Palace Emaar Beachfront living room",
        caption: "Modular boucle seating against classic wall moulding and fluted panelling",
      },
      {
        src: palace4,
        width: 854,
        height: 1280,
        alt: "Backlit walnut display shelves styled with ceramics beside green armchair in Palace Emaar Beachfront",
        caption: "Backlit display shelving detail",
      },
      {
        src: palace5,
        width: 1280,
        height: 1024,
        alt: "Media feature wall with recessed TV, floating walnut console and LED lighting in Palace Emaar Beachfront",
        caption: "Custom media wall with floating walnut console and integrated lighting",
      },
      {
        src: palace6,
        width: 1280,
        height: 1024,
        alt: "Entrance vignette in Palace Emaar Beachfront with sculptural plaster mirror, abstract art and walnut-top console",
        caption: "Entrance console with sculptural plaster mirror and curated artwork",
      },
    ],
    heroIndex: 0,
  },
];

export const getCaseStudy = (slug: string | undefined): CaseStudyData | undefined =>
  caseStudies.find((c) => c.slug === slug);
