import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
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
import { LAYOUTS, PACKAGE_TIERS } from "@/data/brand";
import { highPriorityImgProps, trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";
import hero from "@/assets/portfolio-19.webp";
import g1 from "@/assets/portfolio-1.webp";
import g2 from "@/assets/package-3.webp";
import g3 from "@/assets/portfolio-10.webp";
import g4 from "@/assets/portfolio-20.webp";
import g5 from "@/assets/portfolio-15.webp";
import g6 from "@/assets/portfolio-18.webp";

const PATH = "/investors-furnishing-dubai";
const TITLE = "Dubai Apartment Furnishing Packages for Investors | Aziza Home";
const DESCRIPTION =
  "Turnkey apartment furnishing packages in Dubai for investors, landlords and holiday-home owners. Design, sourcing, tower permits, installation and styling from AED 26,000.";
const KEYWORDS =
  "dubai apartment furnishing packages, apartment furnishing dubai, investor furnishing dubai, rental-ready apartment dubai, holiday home furnishing dubai, airbnb furnishing dubai, turnkey furnishing dubai, furniture packages dubai";

const WA_LINK = whatsappUrl("Hi Aziza Home, I would like the investor furnishing package guide for my Dubai apartment.");

const PORTFOLIO_PLATES = [
  { src: g1, width: 1600, height: 1280, label: "Palace Emaar Beachfront, 2BR" },
  { src: g2, width: 1290, height: 895, label: "JVC 1BR rental-ready setup" },
  { src: g3, width: 998, height: 1280, label: "Business Bay investor apartment" },
  { src: g4, width: 1600, height: 1067, label: "Dubai Marina rental suite" },
  { src: g5, width: 1600, height: 1142, label: "Dubai Harbour holiday suite" },
  { src: g6, width: 1280, height: 1920, label: "Feature media wall installation" },
];

const ROI_PILLARS = [
  {
    title: "Listing photos that convert",
    desc: "Styled interiors stand out immediately on Property Finder, Bayut, Airbnb and Booking.com where first impressions drive enquiries.",
  },
  {
    title: "Move-in convenience for executive tenants",
    desc: "Relocating professionals and corporate tenants routinely pay a premium to avoid buying furniture and booking tower passes themselves.",
  },
  {
    title: "Faster handover to rental income",
    desc: "One Dubai studio manages procurement, building NOCs, service elevators, installation and styling in 7-20 days.",
  },
];

const INVESTOR_TIERS = [
  {
    name: "Essential",
    subtitle: "Clean and durable for long-term leases",
    desc: "Complete apartment furniture, curtains, rugs, lighting and decor with no wall works.",
    points: ["Complete room furniture", "Curtains, rugs and lighting", "Curated decor", "Permits, delivery and installation"],
  },
  {
    name: "Premium",
    subtitle: "Most chosen by ROI-focused investors",
    desc: "Everything in Essential plus a focal living-area feature wall and 1 to 4 wall finishes for stronger listing photos.",
    points: ["Complete apartment furnishing", "Designed living-room feature wall", "1 to 4 wallpaper or paint finishes", "Photo-ready styling"],
    featured: true,
  },
  {
    name: "Luxury",
    subtitle: "Prime waterfront towers & high-rate holiday homes",
    desc: "Full architectural wall treatments across living room and bedrooms with richer natural textures.",
    points: ["Complete apartment furnishing", "Living & bedroom feature walls", "Upgraded millwork & textiles", "Gallery-grade handover styling"],
  },
];

const STEPS = [
  { title: "Send apartment details", desc: "Share building name, floor plan, target rental strategy and handover date." },
  { title: "Select tier & style theme", desc: "Choose Essential, Premium or Luxury in one of seven curated palettes." },
  { title: "We furnish on site", desc: "Our team handles tower permits, deliveries, wall works, assembly and styling." },
  { title: "List or hand to your operator", desc: "Receive photo-ready keys in 7-20 days without flying to Dubai." },
];

const FAQS = [
  {
    q: "How long does investor furnishing take?",
    a: "Standard apartment packages complete in 7-20 days from confirmation and building access, depending on package tier and unit size.",
  },
  {
    q: "Can furnishing increase my Dubai rental income?",
    a: "Sourced Dubai market data (Real Estate Club Dubai, July 2026) shows furnished apartments typically command 15-30% higher rents than unfurnished equivalents, around 20% on average. Actual returns depend on tower, pricing, demand and management.",
  },
  {
    q: "Can I pick individual retail furniture items?",
    a: "Standard turnkey packages are curated by Aziza Home around seven cohesive style themes so delivery remains fast and price stays fixed. Custom briefs are quoted separately.",
  },
  {
    q: "Do you coordinate remotely with overseas landlords?",
    a: "Yes. Most of our investor clients live outside the UAE. You approve the scope remotely and we manage building access, installation and handover directly with you or your property manager.",
  },
  {
    q: "Are appliances included in the package prices?",
    a: "No. Listed prices exclude 5% VAT and kitchen/laundry appliances. We can quote an appliance package as a separate add-on.",
  },
];

const TOP_INVESTOR_AREAS = [
  { slug: "dubai-marina", name: "Dubai Marina" },
  { slug: "downtown-dubai", name: "Downtown Dubai" },
  { slug: "business-bay", name: "Business Bay" },
  { slug: "jumeirah-village-circle", name: "JVC" },
  { slug: "dubai-creek-harbour", name: "Dubai Creek Harbour" },
  { slug: "jumeirah-lakes-towers", name: "JLT" },
];

const InvestorsFurnishingDubai = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Apartment Furnishing for Investors",
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://www.azizahomes.com#localbusiness",
      name: "Aziza Home",
      areaServed: "Dubai, United Arab Emirates",
      url: "https://www.azizahomes.com",
    },
    areaServed: "Dubai",
    description: DESCRIPTION,
    offers: LAYOUTS.map((l) => ({
      "@type": "Offer",
      name: `${l.label} Furnishing Package`,
      priceCurrency: "AED",
      price: String(PACKAGE_TIERS[0].prices[l.key]),
    })),
  };

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO title={TITLE} description={DESCRIPTION} keywords={KEYWORDS} path={PATH} />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Architectural Split Investor Cover */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <BreadcrumbNav items={[{ label: "Investor Furnishing Dubai" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-heading font-semibold text-foreground leading-[0.97] tracking-[-0.025em]">
                  Furnish faster. Rent better in Dubai.
                </h1>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[52ch]">
                  Fixed-scope turnkey furnishing packages from AED 26,000 for Dubai investors, landlords and holiday-home owners. Design, sourcing, tower permits, installation and styling delivered in 7-20 days.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-5 pt-1">
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="cta_hero_whatsapp_investor_guide"
                    onClick={() =>
                      trackWhatsAppClick("cta_hero_whatsapp_investor_guide", "Get Investor Package Guide", PATH, true)
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Get investor package guide on WhatsApp</span>
                  </a>
                  <a
                    href="#investor-portfolio"
                    className="inline-flex items-center justify-center sm:justify-start min-h-[46px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    View delivered apartments
                  </a>
                </div>
                <p className="text-sm text-muted-foreground">
                  Studio, 1BR, 2BR &amp; 3BR packages · Remote handover for overseas owners
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <img
                    src={hero}
                    alt="Turnkey furnished Dubai investment apartment with skyline view"
                    width={1920}
                    height={1080}
                    decoding="async"
                    {...highPriorityImgProps}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Delivered Portfolio Proof */}
        <section id="investor-portfolio" className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground leading-[1.06]">
                  How turnkey furnishing lifts perceived property value
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base text-foreground/90 leading-relaxed">
                  Unfurnished units compete mainly on price. Styled move-in ready apartments compete on light, proportion and convenience.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PORTFOLIO_PLATES.map((plate, idx) => (
                <Reveal key={plate.label} as="figure" delay={(idx % 3) * 60} className="bg-background overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={plate.src}
                      alt={`${plate.label} furnished by Aziza Home`}
                      width={plate.width}
                      height={plate.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm font-medium text-foreground">
                    {plate.label}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ROI Pillars + Sourced Market Facts */}
        <section className="py-16 md:py-20 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
              Why furnished apartments lease faster
            </h2>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {ROI_PILLARS.map((pillar) => (
                <div key={pillar.title} className="space-y-2.5">
                  <h3 className="text-2xl font-heading font-semibold text-foreground">{pillar.title}</h3>
                  <p className="text-base text-foreground/90 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Rental performance is not guaranteed and depends on building demand, pricing, location and property management.
            </p>
          </div>
        </section>

        <MarketFacts />

        {/* 3 Investor Tiers */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
              Choose the tier that matches your rental strategy
            </h2>
            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
              {INVESTOR_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`p-7 flex flex-col gap-5 ${
                    tier.featured ? "bg-primary text-primary-foreground" : "bg-background text-foreground"
                  }`}
                >
                  <div className="space-y-1">
                    <h3 className="text-2xl font-heading font-semibold">{tier.name}</h3>
                    <p
                      className={`text-sm font-medium ${
                        tier.featured ? "text-primary-foreground/85" : "text-primary"
                      }`}
                    >
                      {tier.subtitle}
                    </p>
                  </div>
                  <p className={`text-base leading-relaxed ${tier.featured ? "text-primary-foreground/90" : "text-foreground/90"}`}>
                    {tier.desc}
                  </p>
                  <ul className="space-y-2.5 text-sm flex-1">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${tier.featured ? "text-primary-foreground" : "text-primary"}`}
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tufte Pricing Matrix */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Starting investor package prices
              </h2>
              <p className="text-base text-muted-foreground">
                Figures in AED, excluding 5% VAT and appliances. Appliance add-ons available for rental-ready setups.
              </p>
            </div>
            <div
              className="overflow-x-auto bg-secondary p-6 sm:p-8"
              tabIndex={0}
              role="region"
              aria-label="Starting package prices for Dubai investors in AED"
            >
              <table className="w-full min-w-[520px] border-collapse text-base">
                <thead>
                  <tr className="border-b-2 border-foreground/20">
                    <th scope="col" className="text-start py-3.5 pe-4 font-medium text-muted-foreground">Layout (from, AED)</th>
                    <th scope="col" className="text-end py-3.5 px-4 font-medium text-foreground">Essential</th>
                    <th scope="col" className="text-end py-3.5 px-4 font-semibold text-primary">Premium</th>
                    <th scope="col" className="text-end py-3.5 ps-4 font-medium text-foreground">Luxury</th>
                  </tr>
                </thead>
                <tbody>
                  {LAYOUTS.map((room) => (
                    <tr key={room.key} className="border-b border-foreground/10">
                      <th scope="row" className="text-start py-4 pe-4 font-medium text-foreground">{room.label}</th>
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

            {/* Process */}
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6">
              {STEPS.map((s) => (
                <li key={s.title} className="space-y-2">
                  <h3 className="text-xl font-heading font-semibold text-foreground">{s.title}</h3>
                  <p className="text-base text-foreground/85 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Investor FAQ + Area Links */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-14">
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                  Investor FAQ
                </h2>
                <p className="text-base text-foreground/85">
                  Explore guides for top Dubai rental communities:
                </p>
                <ul className="space-y-2 text-sm pt-2">
                  {TOP_INVESTOR_AREAS.map((area) => (
                    <li key={area.slug}>
                      <Link
                        to={`/furnishing/${area.slug}`}
                        className="text-primary font-medium underline underline-offset-4 hover:opacity-80"
                      >
                        Apartment furnishing in {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-8">
                <Accordion type="single" collapsible className="w-full space-y-3">
                  {FAQS.map((f, i) => (
                    <AccordionItem key={f.q} value={`item-${i}`} className="border-0 bg-background px-6">
                      <AccordionTrigger className="text-start text-base md:text-lg font-medium text-foreground py-5 hover:no-underline">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-5 max-w-[60ch]">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Ready to make your Dubai apartment rental-ready?
              </h2>
              <p className="text-base text-foreground/90">
                Send your building, layout and target date. We reply with our investor package guide and recommended tier.
              </p>
            </div>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="cta_final_whatsapp"
              onClick={() => trackWhatsAppClick("cta_final_whatsapp", "Get Investor Package Guide", PATH, true)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium shrink-0 hover:bg-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Get investor package guide</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-3 bg-background">
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="cta_sticky_mobile_whatsapp"
          onClick={() => trackWhatsAppClick("cta_sticky_mobile_whatsapp", "Get Package Guide", PATH, true)}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 bg-primary text-primary-foreground text-sm font-medium"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Get Investor Package Guide</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </a>
      </div>
      <div className="md:hidden h-16" aria-hidden="true" />

      <Footer />
    </div>
  );
};

export default InvestorsFurnishingDubai;
