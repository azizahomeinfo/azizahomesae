import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { highPriorityImgProps, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";

import palace1 from "@/assets/case-palace-emaar-beachfront-1.webp";
import palace2 from "@/assets/case-palace-emaar-beachfront-2.webp";
import palace3 from "@/assets/case-palace-emaar-beachfront-3.webp";
import palace4 from "@/assets/case-palace-emaar-beachfront-4.webp";
import palace5 from "@/assets/case-palace-emaar-beachfront-5.webp";
import palace6 from "@/assets/case-palace-emaar-beachfront-6.webp";
import portfolio1 from "@/assets/portfolio-1.webp";
import diningNew from "@/assets/dining-new.webp";
import bedroomNew from "@/assets/bedroom-new.webp";
import package2 from "@/assets/package-2.webp";
import package3 from "@/assets/package-3.webp";
import portfolio4 from "@/assets/portfolio-4.webp";
import portfolio5 from "@/assets/portfolio-5.webp";
import portfolio7 from "@/assets/portfolio-7.webp";
import portfolio8 from "@/assets/portfolio-8.webp";
import portfolio9 from "@/assets/portfolio-9.webp";
import portfolio10 from "@/assets/portfolio-10.webp";
import portfolio11 from "@/assets/portfolio-11.webp";
import portfolio12 from "@/assets/portfolio-12.webp";
import portfolio13 from "@/assets/portfolio-13.webp";
import portfolio15 from "@/assets/portfolio-15.webp";
import portfolio16 from "@/assets/portfolio-16.webp";
import portfolio17 from "@/assets/portfolio-17.webp";
import portfolio18 from "@/assets/portfolio-18.webp";
import portfolio19 from "@/assets/portfolio-19.webp";
import portfolio20 from "@/assets/portfolio-20.webp";
import portfolio21 from "@/assets/portfolio-21.webp";
import portfolioMr076 from "@/assets/portfolio-mr076.webp";
import portfolio22 from "@/assets/portfolio-22.webp";
import portfolio23 from "@/assets/portfolio-23.webp";

type Category = "all" | "living" | "bedroom" | "walls" | "details";

interface GalleryPlate {
  src: string;
  width: number;
  height: number;
  category: Exclude<Category, "all">;
  title: string;
  location: string;
}

const PLATES: GalleryPlate[] = [
  { src: palace1, width: 1280, height: 1024, category: "living", title: "Open-plan coastal living & dining", location: "Palace Emaar Beachfront" },
  { src: palace2, width: 1280, height: 1024, category: "bedroom", title: "Arched plaster primary bedroom", location: "Palace Emaar Beachfront" },
  { src: palace3, width: 1280, height: 1024, category: "living", title: "Ivory boucle lounge & fluted wall", location: "Palace Emaar Beachfront" },
  { src: palace5, width: 1280, height: 1024, category: "walls", title: "Floating walnut media console", location: "Palace Emaar Beachfront" },
  { src: diningNew, width: 960, height: 1280, category: "living", title: "Round marble & walnut dining corner", location: "Dubai Harbour" },
  { src: bedroomNew, width: 960, height: 1280, category: "bedroom", title: "Textured wall art & serene suite", location: "Dubai Marina" },
  { src: portfolio18, width: 1280, height: 1920, category: "walls", title: "Backlit slatted media wall", location: "Dubai Hills" },
  { src: palace6, width: 1280, height: 1024, category: "details", title: "Sculptural entrance console & mirror", location: "Palace Emaar Beachfront" },
  { src: palace4, width: 854, height: 1280, category: "details", title: "Backlit ceramic display shelving", location: "Palace Emaar Beachfront" },
  { src: portfolio19, width: 1600, height: 1279, category: "living", title: "Modular seating & warm timber tables", location: "Emaar Beachfront" },
  { src: portfolio15, width: 1600, height: 1142, category: "bedroom", title: "Illuminated headboard arch with sea view", location: "Dubai Harbour" },
  { src: portfolio16, width: 1600, height: 1280, category: "living", title: "Bright apartment lounge styling", location: "City Walk" },
  { src: portfolio10, width: 998, height: 1280, category: "living", title: "Compact neutral investor living setup", location: "Business Bay" },
  { src: portfolio12, width: 960, height: 1280, category: "living", title: "Warm limestone & linen sitting room", location: "Dubai Marina" },
  { src: portfolio17, width: 1290, height: 904, category: "living", title: "Open-plan waterfront apartment", location: "Dubai Creek Harbour" },
  { src: portfolio20, width: 1290, height: 895, category: "bedroom", title: "Soft neutral guest bedroom", location: "Arabian Ranches" },
  { src: portfolio21, width: 1182, height: 886, category: "living", title: "Contemporary dining & living flow", location: "Meydan" },
  { src: portfolio22, width: 1600, height: 1074, category: "living", title: "Japandi living room arrangement", location: "JLT" },
  { src: package2, width: 1067, height: 1600, category: "walls", title: "Designed architectural feature wall", location: "Downtown Dubai" },
  { src: package3, width: 1290, height: 895, category: "bedroom", title: "Full-suite luxury bedroom finish", location: "JVC" },
  { src: portfolioMr076, width: 1067, height: 1600, category: "details", title: "Sculptural vessel & walnut styling", location: "Dubai Marina" },
  { src: portfolio11, width: 960, height: 1280, category: "details", title: "Linen drapery & warm stone accents", location: "Dubai Harbour" },
  { src: portfolio13, width: 960, height: 1280, category: "details", title: "Coastal soft furnishings detail", location: "JBR" },
  { src: portfolio23, width: 1200, height: 1600, category: "walls", title: "Vertical fluted timber accent", location: "Downtown Dubai" },
  { src: portfolio4, width: 960, height: 1280, category: "details", title: "Minimalist coffee table vignette", location: "Dubai Marina" },
  { src: portfolio5, width: 960, height: 1280, category: "bedroom", title: "Layered textiles & warm lighting", location: "Business Bay" },
  { src: portfolio7, width: 990, height: 1280, category: "details", title: "Ceramic decor & natural wood", location: "Dubai Harbour" },
  { src: portfolio8, width: 1280, height: 960, category: "living", title: "Open dining sightline", location: "Downtown Dubai" },
  { src: portfolio9, width: 1280, height: 960, category: "bedroom", title: "Minimalist upholstered bed frame", location: "Dubai Marina" },
];

const FILTERS: { key: Category; label: string }[] = [
  { key: "all", label: "All rooms" },
  { key: "living", label: "Living & Dining" },
  { key: "bedroom", label: "Bedrooms" },
  { key: "walls", label: "Feature & Media Walls" },
  { key: "details", label: "Materials & Styling" },
];

const ProjectGallery = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePlates =
    activeCategory === "all"
      ? PLATES
      : PLATES.filter((plate) => plate.category === activeCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % visiblePlates.length));
      else if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + visiblePlates.length) % visiblePlates.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, visiblePlates.length]);

  const activeLightbox = lightboxIdx !== null ? visiblePlates[lightboxIdx] : null;

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:portfolio.title")}
        description={t("pages:portfolio.description")}
        keywords={t("pages:portfolio.keywords")}
        path="/portfolio"
        image="https://www.azizahomes.com/portfolio-1-3.jpg"
      />
      <StructuredData />
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Masthead */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "Portfolio" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  Completed Dubai interiors
                </h1>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[48ch]">
                  Photographed in delivered Dubai residences. Every apartment shown was designed, sourced, installed and styled end to end by Aziza Home.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Flagship Case Study Feature */}
        <section className="py-14 md:py-20 bg-secondary" aria-labelledby="featured-case-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <h2
                id="featured-case-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04]"
              >
                Palace, Emaar Beachfront
              </h2>
              <p className="text-sm font-medium text-primary">
                Dubai Harbour, Luxury tier, completed in 15 days
              </p>
              <p className="text-base text-foreground/90 leading-relaxed max-w-[48ch]">
                A bare handover two-bedroom transformed into a calm coastal residence with ivory boucle seating, walnut joinery, backlit display shelving and an arched plaster bedroom wall overlooking Dubai Harbour.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  to="/portfolio/palace-emaar-beachfront"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                >
                  <span>Read full case study</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
                <Link
                  to="/packages"
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                >
                  See Luxury package pricing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[5/4] overflow-hidden bg-background">
                <img
                  src={portfolio1}
                  alt="Palace Emaar Beachfront living and dining room furnished by Aziza Home"
                  width={1600}
                  height={1280}
                  decoding="async"
                  {...highPriorityImgProps}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Room Gallery */}
        <section className="py-16 md:py-24 bg-background" aria-labelledby="gallery-grid-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h2
                  id="gallery-grid-heading"
                  className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
                >
                  Browse by room and detail
                </h2>
                <p className="text-base text-muted-foreground">
                  Select any photograph to inspect full resolution.
                </p>
              </div>
              <div role="group" aria-label="Filter gallery by room" className="flex flex-wrap gap-2">
                {FILTERS.map((filter) => (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={activeCategory === filter.key}
                    onClick={() => {
                      setActiveCategory(filter.key);
                      setLightboxIdx(null);
                    }}
                    className={`min-h-[44px] px-4 text-sm font-medium transition-colors ${
                      activeCategory === filter.key
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-secondary/75"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visiblePlates.map((plate, idx) => (
                <Reveal key={`${plate.title}-${idx}`} as="figure" delay={(idx % 3) * 50} className="group bg-secondary overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Open full view of ${plate.title}, ${plate.location}`}
                    className="relative aspect-[4/3] overflow-hidden bg-muted block w-full text-start cursor-zoom-in"
                  >
                    <img
                      src={plate.src}
                      alt={`${plate.title} in ${plate.location} furnished by Aziza Home`}
                      width={plate.width}
                      height={plate.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="px-4 py-3 flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-medium text-foreground">{plate.title}</span>
                    <span className="text-muted-foreground shrink-0">{plate.location}</span>
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Consultation Strip */}
        <section className="py-20 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Ready for a similar transformation in your Dubai building?
              </h2>
              <p className="text-base text-foreground/90 leading-relaxed">
                Send your floor plan and building name. We reply with recommended style themes, exact layout pricing and availability.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <a
                href={whatsappUrl("Hi Aziza Home, I saw your portfolio and would like to furnish my Dubai property.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
              >
                <span>Start on WhatsApp</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </a>
              <Link
                to="/packages"
                className="inline-flex items-center justify-center min-h-[48px] px-6 bg-background text-foreground text-sm font-medium hover:bg-background/80 transition-colors"
              >
                View package matrix
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Accessible Lightbox Modal */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          className="fixed inset-0 z-[70] bg-[#141311]/92 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-sm sm:text-base font-medium">
                {activeLightbox.title} ({activeLightbox.location})
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close image viewer"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative bg-black flex items-center justify-center max-h-[76vh] overflow-hidden">
              <img
                src={activeLightbox.src}
                alt={`${activeLightbox.title} in ${activeLightbox.location}`}
                className="max-h-[76vh] w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-between text-white">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + visiblePlates.length) % visiblePlates.length)
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 bg-white/10 hover:bg-white/20 text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-sm text-white/80 tabular-nums">
                {lightboxIdx + 1} / {visiblePlates.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % visiblePlates.length)}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 bg-white/10 hover:bg-white/20 text-sm font-medium"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProjectGallery;
