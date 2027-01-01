import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LAYOUTS, PACKAGE_TIERS } from "@/data/brand";
import { whatsappUrl } from "@/lib/whatsapp";
import studioPlate from "@/assets/case-palace-emaar-beachfront-3.webp";

const PATH = "/turnkey-vs-interior-designer-dubai";
const UPDATED = "December 9, 2026";
const UPDATED_ISO = "2026-12-09";
const TITLE = "Turnkey Furnishing vs Interior Designer vs DIY in Dubai (2026) | Aziza Home";
const DESCRIPTION =
  "Compare four ways to furnish a Dubai apartment: turnkey package, interior designer, DIY and furniture rental. Sourced market costs, scope and trade-offs.";
const KEYWORDS =
  "turnkey furnishing vs interior designer dubai, furniture package dubai cost, furnish apartment dubai, furniture rental vs buying dubai";

const SOURCES = {
  recFurnished: {
    label: "Real Estate Club Dubai, Furnished vs Unfurnished Rental in Dubai (updated 16 Jul 2026)",
    url: "https://realestateclubdubai.com/blog/renting/furnished-vs-unfurnished-rental-dubai-2026-price-gap-pros-cons",
  },
  recPackages: {
    label: "Real Estate Club Dubai, Furniture Packages for Dubai Apartments 2026 (23 Jun 2026)",
    url: "https://realestateclubdubai.com/blog/property-management/furniture-packages-new-dubai-apartments-2026-cost-airbnb-vs-long-let",
  },
  pfFurnished: {
    label: "Property Finder, Furnished vs Unfurnished: What's the Deal? (12 Nov 2026)",
    url: "https://www.propertyfinder.ae/blog/furnished-vs-unfurnished-whats-the-deal/",
  },
};

const Src = ({ s }: { s: { label: string; url: string } }) => (
  <a
    href={s.url}
    target="_blank"
    rel="noopener noreferrer"
    className="underline underline-offset-4 text-primary hover:opacity-80"
  >
    {s.label.split(",")[0]}
  </a>
);

const COMPARISON_ROWS: Array<{ label: string; cells: [string, string, string, string] }> = [
  {
    label: "What you pay for",
    cells: [
      "One fixed price: design, furniture, delivery, permits, installation and styling",
      "A design fee, then furniture and contractors billed separately",
      "Furniture only; your own time covers permits, delivery and assembly",
      "A recurring monthly fee for rented pieces",
    ],
  },
  {
    label: "Typical cost (1-bedroom)",
    cells: [
      "Market: AED 7,500 to 54,000+ by tier. Aziza: AED 34,500 to 76,000",
      "Quoted per project (variable final spend)",
      "About AED 15,000 to 35,000 for a 1 to 2-bedroom setup",
      "Monthly; contract minimums vary by provider",
    ],
  },
  {
    label: "Price fixed up front",
    cells: ["Yes", "Usually not", "You control it", "Yes, per month"],
  },
  {
    label: "Permits & elevator bookings",
    cells: ["The provider", "Usually the designer", "You manage building access", "The provider"],
  },
  {
    label: "Typical timeline",
    cells: [
      "7-20 days at Aziza, depending on tier and layout",
      "Weeks to several months",
      "Depends on stock and your availability in Dubai",
      "Fast for in-stock standard sets",
    ],
  },
  {
    label: "Best suited for",
    cells: [
      "Investors, holiday-home owners, overseas landlords",
      "Owner-occupiers wanting a bespoke renovation or one-off interior",
      "Tight budgets with an owner physically on site in Dubai",
      "Short stays or uncertain holding periods",
    ],
  },
  {
    label: "Trade-offs",
    cells: [
      "Style stays within curated themes; villas quoted separately",
      "Highest cost and schedule variance",
      "Time-heavy coordination; uneven finish quality",
      "You never own the furniture",
    ],
  },
];

// Tufte-clean 1-Bedroom Dubai Furnishing Cost Spectrum data (sourced figures only)
const COST_BANDS = [
  { label: "Budget turnkey", min: 7.5, max: 12.5, note: "AED 7.5k-12.5k (basic retail set)", highlight: false },
  { label: "Mid-range turnkey", min: 12.5, max: 30, note: "AED 12.5k-30k (market median)", highlight: false },
  { label: "DIY retail (1-2BR)", min: 15, max: 35, note: "AED 15k-35k (Property Finder)", highlight: false },
  { label: "Premium market", min: 30, max: 54, note: "AED 30k-54k+ (Real Estate Club)", highlight: false },
  { label: "Aziza Home 1BR", min: 34.5, max: 76, note: "AED 34.5k-76k (Essential to Luxury)", highlight: true },
];

const FAQS = [
  {
    q: "Is a turnkey furnishing package cheaper than hiring an interior designer in Dubai?",
    a: "It is primarily more predictable rather than always cheaper. A turnkey package fixes the price for design, furniture, delivery, permits, installation and styling before ordering. An independent designer bills a design fee with furniture and fit-out added on top, so final spend varies.",
  },
  {
    q: "How much does it cost to furnish a 1-bedroom apartment in Dubai?",
    a: "Market turnkey packages range from about AED 7,500 (budget) to AED 54,000+ (premium) for a 1-bedroom per Real Estate Club Dubai's mid-2026 figures. Aziza Home's 1-bedroom packages run from AED 34,500 (Essential) to AED 76,000 (Luxury), excluding 5% VAT and appliances.",
  },
  {
    q: "Is it worth furnishing a rental apartment in Dubai?",
    a: "Furnished apartments in Dubai typically rent for 15-30% more than unfurnished equivalents, averaging around 20% citywide according to Real Estate Club Dubai (July 2026). Payback depends on upfront cost, achievable rent and durability.",
  },
  {
    q: "How long does a turnkey package take?",
    a: "At Aziza Home, standard apartment installations complete in 7-20 days from confirmation and building access, depending on tier and layout.",
  },
];

const TurnkeyVsInteriorDesigner = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turnkey furnishing package vs interior designer vs DIY in Dubai (2026)",
    image: "https://www.azizahomes.com/og-image.jpg",
    description: DESCRIPTION,
    datePublished: "2026-07-01",
    dateModified: UPDATED_ISO,
    author: { "@type": "Organization", name: "Aziza Home", url: "https://www.azizahomes.com" },
    publisher: { "@type": "Organization", name: "Aziza Home", url: "https://www.azizahomes.com" },
    mainEntityOfPage: `https://www.azizahomes.com${PATH}`,
    citation: Object.values(SOURCES).map((s) => s.url),
  };

  const maxK = 90;
  const xPos = (k: number) => 158 + (k / maxK) * 410;

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO title={TITLE} description={DESCRIPTION} keywords={KEYWORDS} path={PATH} />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        <article className="py-10 md:py-16">
          <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "Turnkey vs Interior Designer" }]} />

            <header className="space-y-4 pt-2 mb-8">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-heading font-semibold text-foreground leading-[1.02] tracking-[-0.02em]">
                Turnkey furnishing package vs interior designer vs DIY in Dubai (2026)
              </h1>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1 border-b border-foreground/15 pb-4">
                <p className="text-sm text-muted-foreground">Updated {UPDATED}</p>
                <nav aria-label="Jump to section" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <a href="#compare-four-heading" className="text-foreground/80 hover:text-primary underline underline-offset-4">Comparison</a>
                  <a href="#spectrum-heading" className="text-foreground/80 hover:text-primary underline underline-offset-4">Market band</a>
                  <a href="#aziza-matrix-heading" className="text-foreground/80 hover:text-primary underline underline-offset-4">Pricing</a>
                  <a href="#verdict-heading" className="text-foreground/80 hover:text-primary underline underline-offset-4">Verdict</a>
                  <a href="#faq-heading" className="text-foreground/80 hover:text-primary underline underline-offset-4">FAQ</a>
                </nav>
              </div>
            </header>

            <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed max-w-[66ch] mb-12">
              <p>
                For a Dubai investment apartment or holiday home, a turnkey package is typically the most predictable path: one fixed price covers design direction, furniture, delivery, tower permits, installation and styling. In 2026, Aziza Home packages run from AED 26,000 (studio) to AED 115,000 (3-bedroom Luxury), excluding 5% VAT and appliances. Hiring an independent interior designer gives full customisation with variable final spend. DIY lowers upfront spend but requires you on site in Dubai. Furniture rental avoids upfront capital in exchange for ongoing monthly fees.
              </p>
              <p className="text-sm text-muted-foreground">
                Disclosure: Aziza Home sells turnkey furnishing packages, so we have a point of view. Every outside market number below links to its primary source, and we state plainly when a turnkey package is not the best fit.
              </p>
            </div>

            {/* Tufte-Clean 4-Option Comparison Table */}
            <section className="mb-16" aria-labelledby="compare-four-heading">
              <h2
                id="compare-four-heading"
                className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-5"
              >
                The four furnishing paths side by side
              </h2>
              <div
                className="overflow-x-auto bg-secondary p-5 sm:p-7"
                tabIndex={0}
                role="region"
                aria-label="Comparison of four Dubai apartment furnishing options"
              >
                <table className="w-full min-w-[700px] border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="border-b-2 border-foreground/20">
                      <th scope="col" className="text-start py-3.5 pe-4 font-medium text-muted-foreground">
                        Criterion
                      </th>
                      <th scope="col" className="text-start py-3.5 px-3 font-semibold text-primary">
                        Turnkey package
                      </th>
                      <th scope="col" className="text-start py-3.5 px-3 font-semibold text-foreground">
                        Interior designer
                      </th>
                      <th scope="col" className="text-start py-3.5 px-3 font-semibold text-foreground">
                        DIY (retail)
                      </th>
                      <th scope="col" className="text-start py-3.5 ps-3 font-semibold text-foreground">
                        Furniture rental
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.label} className="border-b border-foreground/10 align-top">
                        <th scope="row" className="text-start py-4 pe-4 font-medium text-foreground">
                          {row.label}
                        </th>
                        {row.cells.map((cell, i) => (
                          <td
                            key={i}
                            className={`py-4 ${i === 3 ? "ps-3" : "px-3"} ${
                              i === 0 ? "text-foreground font-medium" : "text-foreground/85"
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
              <p className="text-sm text-muted-foreground mt-3">
                Market package range: <Src s={SOURCES.recPackages} />. DIY setup estimate: <Src s={SOURCES.pfFurnished} />. Aziza figures are starting prices excluding 5% VAT and appliances.
              </p>
            </section>

            {/* Tufte Inline SVG Cost Spectrum Chart (1-Bedroom Market Bands vs Aziza Home) */}
            <section className="mb-16 bg-secondary p-6 sm:p-8" aria-labelledby="spectrum-heading">
              <div className="space-y-1.5 mb-6">
                <h2
                  id="spectrum-heading"
                  className="text-2xl sm:text-3xl font-heading font-semibold text-foreground"
                >
                  Aziza Home sits in Dubai's premium 1-bedroom turnkey band
                </h2>
                <p className="text-sm text-muted-foreground">
                  Sourced 2026 cost ranges for furnishing a 1-bedroom Dubai apartment (AED thousands, excl. VAT)
                </p>
              </div>

              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="1-bedroom furnishing cost spectrum chart">
                <svg
                  viewBox="0 0 900 248"
                  className="w-full min-w-[600px] h-auto"
                  role="img"
                  aria-label="Horizontal range chart showing 1-bedroom Dubai furnishing costs: Budget turnkey AED 7.5k to 12.5k, Mid-range AED 12.5k to 30k, DIY retail AED 15k to 35k, Premium market AED 30k to 54k+, and Aziza Home Essential to Luxury AED 34.5k to 76k."
                >
                  {/* Range-frame x-axis ticks */}
                  {[0, 20, 40, 60, 80].map((tick) => {
                    const x = xPos(tick);
                    return (
                      <g key={tick}>
                        <line x1={x} y1={16} x2={x} y2={208} stroke="#1e1c1a" strokeOpacity={0.08} strokeWidth={1} />
                        <text
                          x={x}
                          y={230}
                          textAnchor="middle"
                          fill="#4e4943"
                          fontSize="12"
                          fontFamily="Montserrat, system-ui, sans-serif"
                        >
                          {tick === 0 ? "0" : `${tick}k`}
                        </text>
                      </g>
                    );
                  })}
                  <line x1={xPos(7.5)} y1={208} x2={xPos(76)} y2={208} stroke="#4e4943" strokeWidth={1} />

                  {COST_BANDS.map((band, idx) => {
                    const y = 34 + idx * 36;
                    const x1 = xPos(band.min);
                    const x2 = xPos(band.max);
                    const fill = band.highlight ? "#384129" : "#8d877f";
                    return (
                      <g key={band.label}>
                        <text
                          x={144}
                          y={y + 4}
                          textAnchor="end"
                          fill={band.highlight ? "#1e1c1a" : "#4e4943"}
                          fontWeight={band.highlight ? "600" : "400"}
                          fontSize="13"
                          fontFamily="Georgia, serif"
                        >
                          {band.label}
                        </text>
                        <rect
                          x={x1}
                          y={y - 7}
                          width={Math.max(4, x2 - x1)}
                          height={band.highlight ? 14 : 10}
                          fill={fill}
                        />
                        <text
                          x={x2 + 12}
                          y={y + 4}
                          fill={band.highlight ? "#384129" : "#4e4943"}
                          fontWeight={band.highlight ? "600" : "400"}
                          fontSize="12.5"
                          fontFamily="Georgia, serif"
                        >
                          {band.note}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </section>

            {/* Rental Payback + Where Aziza Sits */}
            <section className="space-y-6 mb-14 max-w-[66ch]">
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground">
                Does furnishing pay off in Dubai?
              </h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Furnished apartments in Dubai typically rent for 15-30% more than unfurnished equivalents, averaging around 20% citywide (<Src s={SOURCES.recFurnished} />). Property Finder estimates upfront DIY furniture spend for a 1 to 2-bedroom unit at AED 15,000 to 35,000 (<Src s={SOURCES.pfFurnished} />). Payback depends on your tower's rent spread, occupancy and furniture lifespan, so test the numbers against your own building before choosing a tier.
              </p>

              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground pt-4">
                Where Aziza Home sits in the market
              </h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Real Estate Club Dubai places 1-bedroom turnkey packages into budget (AED 7,500-12,500), mid-range (AED 12,500-30,000) and premium (AED 30,000-54,000+) bands (<Src s={SOURCES.recPackages} />). Starting at AED 34,500 for a 1-bedroom, Aziza Home sits in the premium tier: pricing includes interior design, tower permits, service-elevator bookings, installation, styling and designed feature walls from Premium upward. If lowest possible upfront spend is your primary constraint, a budget set or DIY retail purchase will cost less.
              </p>
            </section>

            {/* Aziza Full Matrix */}
            <section className="mb-14" aria-labelledby="aziza-matrix-heading">
              <h2 id="aziza-matrix-heading" className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-4">
                Aziza Home starting package prices
              </h2>
              <div
                className="overflow-x-auto bg-secondary p-5 sm:p-7"
                tabIndex={0}
                role="region"
                aria-label="Aziza Home starting package prices in AED"
              >
                <table className="w-full min-w-[480px] border-collapse text-base">
                  <thead>
                    <tr className="border-b-2 border-foreground/20">
                      <th scope="col" className="text-start py-3 pe-4 font-medium text-muted-foreground">Layout (AED, from)</th>
                      <th scope="col" className="text-end py-3 px-4 font-medium text-foreground">Essential</th>
                      <th scope="col" className="text-end py-3 px-4 font-semibold text-primary">Premium</th>
                      <th scope="col" className="text-end py-3 ps-4 font-medium text-foreground">Luxury</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LAYOUTS.map((room) => (
                      <tr key={room.key} className="border-b border-foreground/10">
                        <th scope="row" className="text-start py-3.5 pe-4 font-medium text-foreground">{room.label}</th>
                        {PACKAGE_TIERS.map((tier, i) => (
                          <td
                            key={tier.id}
                            className={`text-end py-3.5 ${i === 2 ? "ps-4" : "px-4"} font-heading text-xl tabular-nums ${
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
            </section>

            {/* Founder Pull-Quote paired with real studio photography */}
            <div className="mb-14 grid md:grid-cols-12 gap-6 items-stretch">
              <figure className="md:col-span-5 bg-secondary overflow-hidden">
                <img
                  src={studioPlate}
                  alt="Delivered Aziza Home boucle lounge with walnut joinery in Dubai"
                  width={1280}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full min-h-[220px] object-cover"
                />
              </figure>
              <blockquote className="md:col-span-7 bg-secondary p-6 sm:p-8 flex flex-col justify-center space-y-3">
                <p className="text-xl sm:text-2xl font-heading text-foreground leading-snug">
                  "Most of our clients have never stood in the apartment. The package exists so they can approve one price and one design and get the keys back photo-ready."
                </p>
                <footer className="text-sm font-medium text-foreground/75">
                  Veronica Xu, founder, Aziza Home
                </footer>
              </blockquote>
            </div>

            {/* Decision Summary */}
            <section className="mb-14 max-w-[66ch] space-y-4">
              <h2 id="verdict-heading" className="text-2xl sm:text-3xl font-heading font-semibold text-foreground scroll-mt-24">
                Which option fits your situation?
              </h2>
              <ul className="space-y-3 text-base md:text-lg text-foreground/90">
                <li>
                  <strong className="text-foreground">Turnkey package:</strong> best if the unit is a rental investment, you live overseas, or you want one fixed price and one studio accountable from design to handover.
                </li>
                <li>
                  <strong className="text-foreground">Independent interior designer:</strong> best if you are renovating a long-term family home and want completely custom architecture.
                </li>
                <li>
                  <strong className="text-foreground">DIY retail:</strong> best if minimising cash spend matters most and you are physically in Dubai to receive deliveries and arrange building passes.
                </li>
                <li>
                  <strong className="text-foreground">Furniture rental:</strong> best for short or uncertain occupancy where you prefer monthly payments over ownership.
                </li>
              </ul>
            </section>

            {/* FAQ */}
            <section className="mb-14">
              <h2 id="faq-heading" className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-5 scroll-mt-24">
                Common questions
              </h2>
              <Accordion type="single" collapsible className="w-full space-y-3">
                {FAQS.map((f, i) => (
                  <AccordionItem key={f.q} value={`item-${i}`} className="border-0 bg-secondary px-6">
                    <AccordionTrigger className="text-start text-base md:text-lg font-medium text-foreground py-5 hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-5 max-w-[60ch]">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* Sources */}
            <section className="mb-14 space-y-2.5">
              <h2 className="text-xl font-heading font-semibold text-foreground">Primary sources</h2>
              <ul className="space-y-1.5 text-sm text-foreground/85">
                {Object.values(SOURCES).map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 text-primary hover:opacity-80"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Next Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/packages"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
              >
                <span>See all packages &amp; 7 style themes</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl("Hi Aziza Home, I am comparing furnishing options for my Dubai apartment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-secondary text-foreground text-sm font-medium hover:bg-secondary/75 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default TurnkeyVsInteriorDesigner;
