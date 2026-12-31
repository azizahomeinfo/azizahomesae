import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { ArrowRight, MessageCircle, Check, Minus } from "lucide-react";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import StyleThemesBand from "@/components/StyleThemesBand";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  LAYOUTS,
  PACKAGE_TIERS,
  formatAed,
  type LayoutKey,
  type TierKey,
} from "@/data/brand";
import { highPriorityImgProps, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";
import package1 from "@/assets/package-1.webp";
import package2 from "@/assets/package-2.webp";
import package3 from "@/assets/package-3.webp";

const TIER_PHOTOS: Record<TierKey, { src: string; width: number; height: number; alt: string }> = {
  essential: {
    src: package1,
    width: 896,
    height: 1152,
    alt: "Aziza Essential apartment furnishing package living area in Dubai",
  },
  premium: {
    src: package2,
    width: 1067,
    height: 1600,
    alt: "Aziza Premium apartment furnishing package with designed feature wall in Dubai",
  },
  luxury: {
    src: package3,
    width: 1290,
    height: 895,
    alt: "Aziza Luxury apartment furnishing package with full wall treatments and bespoke styling in Dubai",
  },
};

const TIER_COMPARISON: { label: string; cells: [string, string, string] }[] = [
  { label: "Furniture, rugs, curtains, lighting and decor", cells: ["Included", "Included", "Included"] },
  { label: "Decorative wall frames", cells: ["Included", "Included", "Included"] },
  { label: "Feature wall design", cells: ["None", "One living-area wall", "Living room and bedroom"] },
  { label: "Wallpaper or architectural paint", cells: ["None", "1 to 4 applications", "Integrated across rooms"] },
  { label: "Tower permits, delivery and installation", cells: ["Included", "Included", "Included"] },
  { label: "Best suited for", cells: ["Long-term rentals", "Holiday homes and higher yields", "Prime residences and own homes"] },
];

const INCLUDED = [
  "Interior design direction and room-by-room furniture plan",
  "Sourcing and purchasing every furniture and decor piece",
  "Delivery, building permits and service-elevator bookings",
  "Full assembly, placement and electrical lighting installation",
  "Wall treatments and feature walls (Premium and Luxury tiers)",
  "Soft furnishings, styling and photo-ready key handover",
];

const EXCLUDED = [
  "5% UAE VAT",
  "Kitchen and laundry appliances (quoted separately as an add-on)",
  "Villas and townhouses (quoted per floor plan after consultation)",
];

const PROCESS_STEPS = [
  {
    title: "Send your floor plan",
    text: "Share the building name, unit layout, target handover date and whether the unit is for rental, holiday home or personal use.",
  },
  {
    title: "Approve one design and price",
    text: "Review the style theme, room-by-room item list and fixed package price before anything is ordered.",
  },
  {
    title: "We coordinate building access and install",
    text: "Our Dubai team arranges permits, service elevators, deliveries, wall works and styling. You do not need to be in the UAE.",
  },
  {
    title: "Receive keys photo-ready",
    text: "We hand the finished unit directly to you, your leasing agent or your holiday-home operator.",
  },
];

const FAQS = [
  {
    q: "How much does a furniture package cost in Dubai?",
    a: "Aziza Home packages start from AED 26,000 for a studio, AED 34,500 for a 1-bedroom, AED 46,000 for a 2-bedroom and AED 60,500 for a 3-bedroom in the Essential tier. The Luxury tier runs from AED 52,500 for a studio to AED 115,000 for a 3-bedroom. All prices exclude 5% VAT and appliances.",
  },
  {
    q: "What is the difference between Essential, Premium and Luxury?",
    a: "All three tiers furnish the complete apartment. Essential includes all furniture, lighting, rugs, curtains and decor with no wall works. Premium adds one living-area feature wall plus 1 to 4 wallpaper or paint applications. Luxury adds feature walls in both living and bedrooms with upgraded materials and styling.",
  },
  {
    q: "Are appliances included in the package price?",
    a: "No. Appliances are excluded from the listed furniture package prices and can be quoted as a separate add-on package.",
  },
  {
    q: "Which package works best for an Airbnb or holiday home?",
    a: "Most short-term rental owners select Premium or Luxury because architectural feature walls and richer textures stand out immediately in listing photography. The unit must also meet Dubai Department of Economy and Tourism holiday-home requirements before listing.",
  },
  {
    q: "How long does turnkey furnishing take?",
    a: "7-20 days from confirmation and building access, depending on the package tier and apartment layout.",
  },
  {
    q: "Can Aziza Home furnish my apartment while I live abroad?",
    a: "Yes. Most of our clients are overseas owners. You approve the design direction, item list and price remotely while our Dubai studio handles permits, deliveries, installation and final styling.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const PackagesOverview = () => {
  const [selectedRoom, setSelectedRoom] = useState<LayoutKey>("1b");
  const { t } = useTranslation();

  const activeLayout = LAYOUTS.find((l) => l.key === selectedRoom) || LAYOUTS[1];

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:packages.title")}
        description={t("pages:packages.description")}
        keywords={t("pages:packages.keywords")}
        path="/packages"
        image="https://www.azizahomes.com/package-complete-new.jpg"
      />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Architectural Masthead + Tufte Pricing Matrix */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "Packages" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 pt-2">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  Apartment furniture packages in Dubai
                </h1>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[50ch]">
                  One fixed price from AED 26,000 for a studio to AED 115,000 for a 3-bedroom Luxury residence. Design, furniture, delivery, tower permits, installation and styling are included. 5% VAT and appliances are excluded.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={whatsappUrl("Hi Aziza Home, I would like the full package guide and item list for my Dubai apartment.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Request package guide on WhatsApp</span>
                  </a>
                  <Link
                    to="/turnkey-vs-interior-designer-dubai"
                    className="inline-flex items-center min-h-[46px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Compare turnkey vs designer vs DIY
                  </Link>
                </div>
              </div>
            </div>

            {/* Tufte-Clean Pricing Matrix: no vertical borders, no zebra stripes, right-aligned lining tabular numbers */}
            <section
              aria-labelledby="prices-heading"
              className="bg-secondary p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
                <h2
                  id="prices-heading"
                  className="text-2xl sm:text-3xl font-heading font-semibold text-foreground"
                >
                  Starting prices by apartment layout
                </h2>
                <p className="text-sm text-muted-foreground">
                  All figures in AED, excluding 5% VAT and appliances
                </p>
              </div>

              <div
                className="overflow-x-auto"
                tabIndex={0}
                role="region"
                aria-label="Package prices by apartment size in AED"
              >
                <table className="w-full min-w-[540px] table-fixed border-collapse text-base">
                  <colgroup>
                    <col className="w-[28%]" />
                    <col className="w-[24%]" />
                    <col className="w-[24%]" />
                    <col className="w-[24%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b-2 border-foreground/20">
                      <th scope="col" className="text-start py-3.5 pe-4 font-medium text-muted-foreground">
                        Layout
                      </th>
                      <th scope="col" className="text-end py-3.5 px-4 font-medium text-foreground">
                        Essential
                      </th>
                      <th scope="col" className="text-end py-3.5 px-4 font-semibold text-primary bg-primary/[0.04]">
                        Premium (Most chosen)
                      </th>
                      <th scope="col" className="text-end py-3.5 ps-4 font-medium text-foreground">
                        Luxury
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {LAYOUTS.map((room) => {
                      const active = selectedRoom === room.key;
                      return (
                        <tr
                          key={room.key}
                          onClick={() => setSelectedRoom(room.key)}
                          className={`border-b border-foreground/10 cursor-pointer transition-colors ${
                            active ? "bg-background/85" : "hover:bg-background/40"
                          }`}
                        >
                          <th scope="row" className="text-start py-2 pe-4 font-medium text-foreground">
                            <button
                              type="button"
                              aria-pressed={active}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedRoom(room.key);
                              }}
                              className="inline-flex items-center min-h-[44px] w-full text-start font-medium text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                            >
                              {room.label}
                            </button>
                          </th>
                          {PACKAGE_TIERS.map((tier, i) => (
                            <td
                              key={tier.id}
                              className={`text-end py-4 ${i === 2 ? "ps-4" : "px-4"} font-heading text-xl sm:text-2xl tabular-nums ${
                                tier.featured
                                  ? "font-semibold text-primary bg-primary/[0.04]"
                                  : "text-foreground"
                              }`}
                            >
                              {tier.prices[room.key].toLocaleString("en-US")}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
                <span>Click any layout row above or below to preview exact tier pricing.</span>
                <span>Villas and townhouses are quoted per floor plan.</span>
              </div>
            </section>
          </div>
        </section>

        {/* Detailed Tier Breakdown with Live Layout Selector */}
        <section className="py-16 md:py-24 bg-background" aria-labelledby="tiers-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <h2
                  id="tiers-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04]"
                >
                  Explore each package tier
                </h2>
                <p className="text-base text-muted-foreground">
                  Showing starting prices for a {activeLayout.label} apartment (7-20 days delivery).
                </p>
              </div>
              <div role="group" aria-label="Filter package prices by apartment size" className="flex flex-wrap gap-2">
                {LAYOUTS.map((room) => (
                  <button
                    key={room.key}
                    type="button"
                    aria-pressed={selectedRoom === room.key}
                    onClick={() => setSelectedRoom(room.key)}
                    className={`min-h-[44px] px-5 text-sm font-medium transition-colors ${
                      selectedRoom === room.key
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-secondary/75"
                    }`}
                  >
                    {room.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-20">
              {PACKAGE_TIERS.map((tier, index) => {
                const photo = TIER_PHOTOS[tier.id];
                const waHref = whatsappUrl(
                  `Hi Aziza Home, I would like to consult about ${tier.name} for a ${activeLayout.label} apartment in Dubai.`
                );
                return (
                  <Reveal
                    key={tier.id}
                    as="article"
                    className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          {...(index === 0 ? highPriorityImgProps : {})}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                    >
                      <div className="space-y-2">
                        <h3 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                          {tier.name}
                        </h3>
                        <p className="text-sm font-medium text-primary">
                          {tier.tagline}{tier.featured ? " (most chosen)" : ""}
                        </p>
                        <p className="text-base text-foreground/90 leading-relaxed max-w-[54ch] pt-1">
                          {tier.description}
                        </p>
                      </div>

                      {/* Highlighted Price Block */}
                      <div className="bg-secondary p-6 space-y-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-4">
                          <span className="text-sm font-medium text-foreground">
                            {activeLayout.label} starting price
                          </span>
                          <div className="text-end">
                            <p className="text-3xl sm:text-4xl font-heading font-semibold text-foreground tabular-nums">
                              {formatAed(tier.prices[selectedRoom])}
                            </p>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              Excludes 5% VAT and appliances
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {LAYOUTS.map((room) => (
                            <button
                              key={room.key}
                              type="button"
                              aria-pressed={selectedRoom === room.key}
                              onClick={() => setSelectedRoom(room.key)}
                              className={`p-3 min-h-[44px] text-start transition-colors ${
                                selectedRoom === room.key
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-background text-foreground hover:bg-background/80"
                              }`}
                            >
                              <span
                                className={`block text-sm ${
                                  selectedRoom === room.key
                                    ? "text-primary-foreground/85"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {room.shortLabel}
                              </span>
                              <span className="block font-heading text-lg font-semibold tabular-nums">
                                {tier.prices[room.key].toLocaleString("en-US")}
                              </span>
                            </button>
                          ))}
                        </div>

                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Consult on {tier.name} via WhatsApp</span>
                          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tufte Feature Comparison Matrix */}
        <section className="py-20 bg-secondary" aria-labelledby="compare-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2
                id="compare-heading"
                className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
              >
                Essential vs Premium vs Luxury
              </h2>
              <p className="text-base text-foreground/90">
                Every tier delivers a complete furnished apartment. The step up is architectural wall treatment and material richness.
              </p>
            </div>

            <div
              className="overflow-x-auto bg-background p-6 sm:p-8"
              tabIndex={0}
              role="region"
              aria-label="Essential vs Premium vs Luxury feature comparison"
            >
              <table className="w-full min-w-[640px] border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b-2 border-foreground/20">
                    <th scope="col" className="text-start py-3.5 pe-4 font-medium text-muted-foreground">
                      Scope item
                    </th>
                    <th scope="col" className="text-start py-3.5 px-4 font-semibold text-foreground">
                      Essential
                    </th>
                    <th scope="col" className="text-start py-3.5 px-4 font-semibold text-primary">
                      Premium
                    </th>
                    <th scope="col" className="text-start py-3.5 ps-4 font-semibold text-foreground">
                      Luxury
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {TIER_COMPARISON.map((row) => (
                    <tr key={row.label} className="border-b border-foreground/10 align-top">
                      <th scope="row" className="text-start py-4 pe-4 font-medium text-foreground">
                        {row.label}
                      </th>
                      {row.cells.map((cell, i) => (
                        <td
                          key={i}
                          className={`py-4 ${i === 2 ? "ps-4" : "px-4"} ${
                            i === 1 ? "font-medium text-foreground" : "text-foreground/85"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Included vs Excluded */}
            <div className="grid md:grid-cols-2 gap-8 pt-6">
              <div className="bg-background p-8 space-y-4">
                <h3 className="text-2xl font-heading font-semibold text-foreground">
                  What the price includes
                </h3>
                <ul className="space-y-3 text-base text-foreground/90">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-background p-8 space-y-4">
                <h3 className="text-2xl font-heading font-semibold text-foreground">
                  What is quoted separately
                </h3>
                <ul className="space-y-3 text-base text-foreground/90">
                  {EXCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Minus className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground pt-3 leading-relaxed">
                  Want a line-by-line room budget? Read our{" "}
                  <Link
                    to="/blog/cost-to-furnish-apartment-dubai"
                    className="text-primary underline underline-offset-4 font-medium"
                  >
                    2026 Dubai apartment furnishing cost guide
                  </Link>{" "}
                  or view a finished{" "}
                  <Link
                    to="/portfolio/palace-emaar-beachfront"
                    className="text-primary underline underline-offset-4 font-medium"
                  >
                    Luxury apartment at Palace Emaar Beachfront
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* All 7 Style Worlds Interactive Showcase */}
        <StyleThemesBand />

        {/* Process */}
        <section className="py-20 bg-secondary" aria-labelledby="process-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-12">
            <h2
              id="process-heading"
              className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
            >
              From floor plan to photo-ready keys
            </h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <li key={step.title} className="space-y-2.5">
                  <h3 className="text-xl font-heading font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-base text-foreground/85 leading-relaxed">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-background" aria-labelledby="pkg-faq-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2
                id="pkg-faq-heading"
                className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
              >
                Package questions
              </h2>
              <p className="text-base text-foreground/85">
                Clear scope before any order is placed.
              </p>
            </div>
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="w-full space-y-3">
                {FAQS.map((f, i) => (
                  <AccordionItem key={f.q} value={`item-${i}`} className="border-0 bg-secondary px-6">
                    <AccordionTrigger className="text-start text-base md:text-lg font-medium text-foreground py-5 hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-5 max-w-[58ch]">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Bottom Custom / Consultation CTA */}
        <section className="py-20 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Furnishing a villa, penthouse or custom floor plan?
              </h2>
              <p className="text-base text-foreground/90 leading-relaxed">
                Explore our{" "}
                <Link to="/villa-furnishing-dubai" className="text-primary underline underline-offset-4 font-medium">
                  villa furnishing service
                </Link>
                ,{" "}
                <Link to="/holiday-home-furnishing-dubai" className="text-primary underline underline-offset-4 font-medium">
                  holiday-home packages
                </Link>
                , or send your floor plan directly to our Dubai design team.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
              >
                <span>Request custom proposal</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PackagesOverview;
