import { ArrowRight, MessageCircle } from "lucide-react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import MarketFacts from "@/components/MarketFacts";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getLocationPage, locationPages, locationPricing } from "@/data/locationPages";
import { LAYOUTS, PACKAGE_TIERS } from "@/data/brand";
import { highPriorityImgProps, trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";

const BASE_URL = "https://www.azizahomes.com";

const STEPS = [
  { title: "Send apartment details", desc: "Share building name, unit layout, timeline and rental or personal goal." },
  { title: "Approve package & theme", desc: "Choose Essential, Premium or Luxury with one of seven style directions." },
  { title: "Permits, delivery & install", desc: "We book tower permits and service elevators, install and style on site." },
  { title: "List, lease or move in", desc: "Receive your keys photo-ready in 7-20 days, even if you live overseas." },
];

const LocationFurnishing = () => {
  const { slug } = useParams<{ slug: string }>();
  const page = getLocationPage(slug);

  if (!page) {
    return <Navigate to="/404" replace />;
  }

  const PATH = `/furnishing/${page.slug}`;
  const shortArea = page.areaName.split(" (")[0];
  const waLink = whatsappUrl(`Hi Aziza Home, I would like to furnish my property in ${page.areaName}.`);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: `Apartment Furnishing in ${page.areaName}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}#localbusiness`,
      name: "Aziza Home",
      url: BASE_URL,
    },
    areaServed: {
      "@type": "Place",
      name: `${page.areaName}, Dubai, United Arab Emirates`,
    },
    description: page.metaDescription,
    offers: locationPricing.map((p) => ({
      "@type": "Offer",
      name: `${p.layout} Furnishing Package - ${page.areaName}`,
      priceCurrency: "AED",
      price: p.essential.replace(/[^0-9.]/g, ""),
    })),
  };

  const nearbyPages = page.nearby
    .map((s) => locationPages.find((p) => p.slug === s))
    .filter(Boolean) as typeof locationPages;

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={page.title}
        description={page.metaDescription}
        keywords={page.keywords}
        path={PATH}
      />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Architectural Split Area Cover (unobstructed real photography) */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <BreadcrumbNav
              items={[
                { label: "Packages", href: "/packages" },
                { label: page.areaName },
              ]}
            />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  {page.h1}
                </h1>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[52ch]">
                  {page.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-5 pt-1">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="cta_hero_whatsapp_location"
                    onClick={() => trackWhatsAppClick("cta_hero_whatsapp_location", `Furnish My ${shortArea} Property`, PATH)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Furnish my {shortArea} property</span>
                  </a>
                  <Link
                    to="/packages"
                    className="inline-flex items-center justify-center sm:justify-start min-h-[46px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Compare all package tiers
                  </Link>
                </div>
                <p className="text-sm text-muted-foreground">
                  Dubai-based studio · Full remote coordination for overseas owners · 7-20 days turnaround
                </p>
              </div>

              <div className="lg:col-span-6">
                <figure className="bg-secondary overflow-hidden">
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <img
                      src={page.heroImage}
                      alt={page.heroAlt}
                      width={1280}
                      height={1024}
                      decoding="async"
                      {...highPriorityImgProps}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                    Turnkey Japandi apartment styling delivered across {page.areaName}.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Local Context + Buildings Directory */}
        <section className="py-16 md:py-24 bg-secondary" aria-labelledby="area-context-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <h2
                id="area-context-heading"
                className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
              >
                Furnishing in {page.areaName}
              </h2>
              <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed max-w-[60ch]">
                {page.intro.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-5 bg-background p-6 sm:p-8 space-y-5">
              <h3 className="text-2xl font-heading font-semibold text-foreground">
                Towers &amp; communities we serve in {shortArea}
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-foreground/90">
                {page.popularBuildings.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">
                Plus all other residential towers and villas in {page.areaName}, including full building management NOC and service-elevator scheduling.
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="cta_area_whatsapp"
                onClick={() => trackWhatsAppClick("cta_area_whatsapp", "Send Property Details", PATH)}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send my {shortArea} floor plan</span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* Why Furnish in This Area */}
        <section className="py-16 md:py-24 bg-background" aria-labelledby="why-area-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2
              id="why-area-heading"
              className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
            >
              Why owners furnish in {page.areaName}
            </h2>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {page.whyFurnish.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 70} className="space-y-2.5">
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-base text-foreground/90 leading-relaxed max-w-[40ch]">
                    {item.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tufte-Clean Starting Package Pricing Matrix */}
        <section className="py-16 md:py-24 bg-secondary" aria-labelledby="area-pricing-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <h2
                  id="area-pricing-heading"
                  className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
                >
                  Starting package prices for {shortArea}
                </h2>
                <p className="text-base text-foreground/85 max-w-[58ch]">
                  The same transparent fixed-scope pricing applies across all of Dubai. Figures in AED, excluding 5% VAT and appliances.
                </p>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 shrink-0"
              >
                <span>See full inclusions &amp; 7 style themes</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>

            <div
              className="overflow-x-auto bg-background p-6 sm:p-8"
              tabIndex={0}
              role="region"
              aria-label={`Starting package prices for ${page.areaName}`}
            >
              <table className="w-full min-w-[520px] border-collapse text-base">
                <thead>
                  <tr className="border-b-2 border-foreground/20">
                    <th scope="col" className="text-start py-3.5 pe-4 font-medium text-muted-foreground">
                      Layout (from, AED)
                    </th>
                    <th scope="col" className="text-end py-3.5 px-4 font-medium text-foreground">
                      Essential
                    </th>
                    <th scope="col" className="text-end py-3.5 px-4 font-semibold text-primary">
                      Premium
                    </th>
                    <th scope="col" className="text-end py-3.5 ps-4 font-medium text-foreground">
                      Luxury
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {LAYOUTS.map((room) => (
                    <tr key={room.key} className="border-b border-foreground/10">
                      <th scope="row" className="text-start py-4 pe-4 font-medium text-foreground">
                        {room.label}
                      </th>
                      {PACKAGE_TIERS.map((tier, i) => (
                        <td
                          key={tier.id}
                          className={`text-end py-4 ${i === 2 ? "ps-4" : "px-4"} font-heading text-xl sm:text-2xl tabular-nums ${
                            tier.featured ? "font-semibold text-primary" : "text-foreground"
                          }`}
                        >
                          {tier.prices[room.key].toLocaleString("en-US")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Appliance add-on packages are available for holiday-home and rental-ready handovers.
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="cta_pricing_whatsapp"
                onClick={() => trackWhatsAppClick("cta_pricing_whatsapp", "Get Full Package Guide", PATH)}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Get full package guide on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Real 2026 Anonymised Projects in This Area (when available) */}
        {page.recentProjects && page.recentProjects.length > 0 && (
          <section className="py-16 md:py-20 bg-background" aria-labelledby="recent-projects-heading">
            <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-6">
              <div className="space-y-2">
                <h2
                  id="recent-projects-heading"
                  className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
                >
                  Recent Aziza Home projects in {page.areaName}
                </h2>
                <p className="text-base text-muted-foreground">
                  Completed and active 2026 installations in {page.areaName}. Owner identities and unit numbers remain private.
                </p>
              </div>
              <div
                className="overflow-x-auto bg-secondary p-6 sm:p-8"
                tabIndex={0}
                role="region"
                aria-label={`Recent ${page.areaName} projects`}
              >
                <table className="w-full min-w-[460px] border-collapse text-base">
                  <thead>
                    <tr className="border-b-2 border-foreground/20">
                      <th scope="col" className="text-start py-3 pe-4 font-medium text-muted-foreground">Unit type</th>
                      <th scope="col" className="text-start py-3 px-4 font-medium text-muted-foreground">Use</th>
                      <th scope="col" className="text-end py-3 ps-4 font-medium text-muted-foreground">Started</th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.recentProjects.map((p, i) => (
                      <tr key={i} className="border-b border-foreground/10">
                        <td className="py-3.5 pe-4 font-medium text-foreground">{p.unit}</td>
                        <td className="py-3.5 px-4 text-foreground/85">{p.purpose ?? "Residential"}</td>
                        <td className="py-3.5 ps-4 text-end text-muted-foreground tabular-nums">{p.started}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <MarketFacts place={page.areaName} />

        {/* Process */}
        <section className="py-16 md:py-24 bg-secondary" aria-labelledby="area-process-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2
              id="area-process-heading"
              className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
            >
              From bare handover to ready home in {shortArea}
            </h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {STEPS.map((s) => (
                <li key={s.title} className="space-y-2">
                  <h3 className="text-xl font-heading font-semibold text-foreground">{s.title}</h3>
                  <p className="text-base text-foreground/85 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Area FAQ */}
        <section className="py-16 md:py-24 bg-background" aria-labelledby="area-faq-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2
                id="area-faq-heading"
                className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
              >
                {shortArea} furnishing FAQ
              </h2>
              <p className="text-base text-muted-foreground">
                Answers on permits, holiday homes, remote delivery and timelines.
              </p>
            </div>
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="w-full space-y-3">
                {page.faqs.map((f, i) => (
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

        {/* Nearby Areas & Internal Guides */}
        <section className="py-16 md:py-24 bg-secondary" aria-labelledby="nearby-areas-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2
              id="nearby-areas-heading"
              className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
            >
              Nearby Dubai communities we furnish
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {nearbyPages.map((n) => (
                <Link
                  key={n.slug}
                  to={`/furnishing/${n.slug}`}
                  className="group bg-background p-6 space-y-3 transition-colors hover:bg-card"
                >
                  <h3 className="text-2xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                    {n.areaName}
                  </h3>
                  <p className="text-sm text-foreground/85 line-clamp-2 leading-relaxed">
                    {n.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary pt-1">
                    <span>Read {n.areaName.split(" (")[0]} guide</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-foreground/90 pt-2">
              {page.relatedBlog && (
                <span>
                  Related guide:{" "}
                  <Link to={page.relatedBlog.href} className="text-primary font-medium underline underline-offset-4">
                    {page.relatedBlog.title}
                  </Link>
                </span>
              )}
              {page.relatedBlog?.href !== "/blog/cost-to-furnish-apartment-dubai" && (
                <span>
                  Budgeting?{" "}
                  <Link
                    to="/blog/cost-to-furnish-apartment-dubai"
                    className="text-primary font-medium underline underline-offset-4"
                  >
                    How much it costs to furnish an apartment in Dubai (2026)
                  </Link>
                </span>
              )}
              <span>
                Real project:{" "}
                <Link
                  to="/portfolio/palace-emaar-beachfront"
                  className="text-primary font-medium underline underline-offset-4"
                >
                  Palace, Emaar Beachfront case study
                </Link>
              </span>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Ready to furnish your {shortArea} property?
              </h2>
              <p className="text-base text-foreground/90 leading-relaxed">
                Send us your building, apartment size and handover date. We reply with the matching package guide and availability.
              </p>
            </div>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="cta_final_whatsapp"
              onClick={() => trackWhatsAppClick("cta_final_whatsapp", "Start on WhatsApp", PATH)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium shrink-0 hover:bg-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Start on WhatsApp</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* Clean mobile WhatsApp bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-3 bg-background">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="cta_sticky_mobile_whatsapp"
          onClick={() => trackWhatsAppClick("cta_sticky_mobile_whatsapp", "Get Package Guide", PATH)}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 bg-primary text-primary-foreground text-sm font-medium"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Get {shortArea} Package Guide</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </a>
      </div>
      <div className="md:hidden h-16" aria-hidden="true" />

      <Footer />
    </div>
  );
};

export default LocationFurnishing;
