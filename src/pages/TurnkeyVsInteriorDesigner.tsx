import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Comparison page for "X vs Y" questions people ask AI assistants. Every outside figure links to
// its source; keep UPDATED current whenever a price or a source figure changes.
const PATH = "/turnkey-vs-interior-designer-dubai";
const UPDATED = "December 9, 2026";
const UPDATED_ISO = "2026-12-09";
const TITLE = "Turnkey Furnishing vs Interior Designer vs DIY in Dubai (2026) | Aziza Home";
const DESCRIPTION =
  "Compare four ways to furnish a Dubai apartment: turnkey package, interior designer, DIY and furniture rental. Costs, what's included and the trade-offs.";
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
  <a href={s.url} target="_blank" rel="noopener" className="underline text-primary">
    {s.label.split(",")[0]}
  </a>
);

const rows: Array<{ label: string; cells: [string, string, string, string] }> = [
  {
    label: "What you pay for",
    cells: [
      "One fixed price: design, furniture, delivery, permits, installation and styling",
      "A design fee, then the furniture and contractors on top",
      "Furniture only; your own time does the rest",
      "A monthly fee for the furniture",
    ],
  },
  {
    label: "Typical cost, 1-bedroom",
    cells: [
      "Market: AED 7,500 to 54,000+ by tier. Aziza: AED 34,500 to 76,000",
      "Quoted per project",
      "About AED 15,000 to 35,000 for a 1 to 2-bedroom setup",
      "Monthly; terms vary by provider",
    ],
  },
  {
    label: "Price fixed up front",
    cells: ["Yes", "Usually not", "You control it", "Yes, per month"],
  },
  {
    label: "Who handles delivery, permits and building access",
    cells: ["The provider", "Usually the designer", "You", "The provider"],
  },
  {
    label: "Typical time",
    cells: [
      "7–20 days at Aziza, depending on package and layout",
      "Weeks to months",
      "Depends on stock and your schedule",
      "Fast for in-stock sets",
    ],
  },
  {
    label: "Best for",
    cells: [
      "Investors, holiday-home owners, owners living abroad",
      "Owner-occupiers who want a one-off design",
      "Tight budgets, owners who are on site",
      "Short stays or uncertain plans",
    ],
  },
  {
    label: "Limits",
    cells: [
      "Style stays within set themes; villas are quoted separately",
      "Cost and timeline vary most",
      "Time-heavy; quality varies",
      "You never own the furniture",
    ],
  },
];

const azizaPrices = [
  ["Studio", "26,000", "30,500", "52,500"],
  ["1 Bedroom", "34,500", "42,000", "76,000"],
  ["2 Bedroom", "46,000", "63,500", "98,500"],
  ["3 Bedroom", "60,500", "84,000", "115,000"],
];

const faqs = [
  {
    q: "Is a turnkey furnishing package cheaper than hiring an interior designer in Dubai?",
    a: "Usually it is more predictable rather than always cheaper. A turnkey package fixes the price for design, furniture, delivery, permits, installation and styling. A designer charges a fee and the furniture is bought on top, so the final cost depends on the choices made along the way.",
  },
  {
    q: "How much does it cost to furnish a 1-bedroom apartment in Dubai?",
    a: "Turnkey packages in the Dubai market range from about AED 7,500 (budget) to AED 54,000+ (premium) for a 1-bedroom, per Real Estate Club Dubai's mid-2026 figures. Aziza Home's 1-bedroom packages run from AED 34,500 (Essential) to AED 76,000 (Luxury), excluding VAT and appliances.",
  },
  {
    q: "Is it worth furnishing a rental apartment in Dubai?",
    a: "Furnished apartments in Dubai typically rent for 15–30% more than unfurnished equivalents, about 20% on average across the city, according to Real Estate Club Dubai (July 2026). Whether that pays back depends on the furnishing cost, the rent and how long the furniture lasts.",
  },
  {
    q: "How long does a turnkey package take?",
    a: "At Aziza Home, 7–20 days from confirmation and building access, depending on package and layout.",
  },
];

const TurnkeyVsInteriorDesigner = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Turnkey furnishing package vs interior designer vs DIY in Dubai (2026)",
    description: DESCRIPTION,
    dateModified: UPDATED_ISO,
    author: { "@type": "Organization", name: "Aziza Home", url: "https://www.azizahomes.com" },
    publisher: { "@type": "Organization", name: "Aziza Home", url: "https://www.azizahomes.com" },
    mainEntityOfPage: `https://www.azizahomes.com${PATH}`,
    citation: Object.values(SOURCES).map((s) => s.url),
  };

  return (
    <div className="min-h-screen bg-background">
      <MultilingualSEO title={TITLE} description={DESCRIPTION} keywords={KEYWORDS} path={PATH} />
      <StructuredData
        breadcrumbs={[
          { name: "Home", url: "https://www.azizahomes.com" },
          { name: "Turnkey vs Interior Designer", url: `https://www.azizahomes.com${PATH}` },
        ]}
        pageTitle="Turnkey Furnishing vs Interior Designer vs DIY in Dubai"
        pageDescription={DESCRIPTION}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>
      <Navigation />

      <main className="pt-24">
        <div className="container mx-auto px-4 pt-8">
          <BreadcrumbNav items={[{ label: "Turnkey vs Interior Designer" }]} />
        </div>

        <article className="container mx-auto px-4 py-10 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Turnkey Furnishing Package vs Interior Designer vs DIY in Dubai (2026)
          </h1>
          <p className="text-sm text-muted-foreground mb-8">Updated {UPDATED}</p>

          <p className="text-lg md:text-xl mb-6">
            For a rental apartment in Dubai, a turnkey package is usually the most predictable option: one fixed
            price covers design, furniture, delivery, permits, installation and styling. In 2026, Aziza Home's
            packages run from AED 26,000 (studio) to AED 115,000 (3-bedroom luxury), excluding VAT. Hiring an
            interior designer gives more customisation but a variable cost. DIY is cheapest but you manage every
            step. Renting furniture avoids a large upfront cost but adds a monthly fee.
          </p>
          <p className="text-muted-foreground mb-12">
            Disclosure: Aziza Home sells turnkey packages, so we have a side in this. The table below includes
            market figures from other sources and the cases where a turnkey package is the wrong choice.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mb-6">The four options side by side</h2>
          <div className="overflow-x-auto border rounded-lg mb-4">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-secondary/40">
                <tr>
                  <th className="text-left p-3"></th>
                  <th className="text-left p-3">Turnkey package</th>
                  <th className="text-left p-3">Interior designer</th>
                  <th className="text-left p-3">DIY (retail)</th>
                  <th className="text-left p-3">Furniture rental</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t align-top">
                    <th scope="row" className="text-left p-3 font-medium">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={i} className="p-3">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mb-12">
            Market package range: <Src s={SOURCES.recPackages} />. DIY setup cost: <Src s={SOURCES.pfFurnished} />.
            Aziza prices are "from" prices, October 2026, excluding VAT and appliances.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mb-4">Does furnishing pay off in Dubai?</h2>
          <p className="mb-4">
            Furnished apartments in Dubai typically rent for 15–30% more than unfurnished equivalents, about 20%
            on average across the city (<Src s={SOURCES.recFurnished} />). Property Finder puts the upfront setup
            for a 1 to 2-bedroom unit at around AED 15,000 to 35,000 if you buy the furniture yourself
            (<Src s={SOURCES.pfFurnished} />). Payback depends on that cost, the rent and how long the furniture
            lasts, so run it on your own unit before you commit.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-4">Where Aziza Home sits</h2>
          <p className="mb-6">
            Real Estate Club Dubai's mid-2026 bands for a 1-bedroom turnkey package are AED 7,500–12,500 (budget),
            12,500–30,000 (mid-range) and 30,000–54,000+ (premium) (<Src s={SOURCES.recPackages} />). Aziza Home's
            1-bedroom packages start at AED 34,500, so we are in the premium band. The price includes interior
            design, building permits and service-elevator bookings, styling, and a feature wall from the Premium
            tier up. If the lowest price is the goal, a budget package or DIY will cost less.
          </p>
          <div className="overflow-x-auto border rounded-lg mb-12">
            <table className="w-full min-w-[480px] text-sm">
              <thead className="bg-secondary/40">
                <tr>
                  <th className="text-left p-3">Layout (AED, from)</th>
                  <th className="text-left p-3">Essential</th>
                  <th className="text-left p-3">Premium</th>
                  <th className="text-left p-3">Luxury</th>
                </tr>
              </thead>
              <tbody>
                {azizaPrices.map(([layout, ...p]) => (
                  <tr key={layout} className="border-t">
                    <th scope="row" className="text-left p-3 font-medium">{layout}</th>
                    {p.map((v, i) => (
                      <td key={i} className="p-3 tabular-nums">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <blockquote className="border-l-4 border-primary pl-6 py-2 mb-12 text-lg italic">
            "Most of our clients have never stood in the apartment. The package exists so they can approve one
            price and one design and get the keys back photo-ready."
            <footer className="not-italic text-sm text-muted-foreground mt-2">Veronica Xu, founder, Aziza Home</footer>
          </blockquote>

          <h2 className="text-2xl md:text-3xl font-bold mb-4">Which one should you choose?</h2>
          <ul className="list-disc pl-6 space-y-2 mb-12">
            <li><strong>Turnkey package</strong> if the unit is an investment, you live abroad, or you want one price and one point of contact.</li>
            <li><strong>Interior designer</strong> if you will live there and want a one-off design, or the job includes renovation.</li>
            <li><strong>DIY</strong> if budget matters most and you can be in Dubai to receive deliveries and manage the building.</li>
            <li><strong>Furniture rental</strong> if you need the unit furnished for a short or uncertain period.</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold mb-6">Questions</h2>
          <Accordion type="single" collapsible className="w-full mb-12">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <h2 className="text-xl font-bold mb-3">Sources</h2>
          <ul className="text-sm space-y-1 mb-12">
            {Object.values(SOURCES).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener" className="underline text-primary">{s.label}</a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <Link to="/packages">
              <Button size="lg">
                See all packages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a
              href="https://wa.me/971559779635?text=Hi%20Aziza%20Home%2C%20I%27m%20comparing%20furnishing%20options%20for%20my%20Dubai%20apartment."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="outline">Ask on WhatsApp</Button>
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default TurnkeyVsInteriorDesigner;
