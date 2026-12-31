import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import ClientInfoDialog from "@/components/ClientInfoDialog";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
import package1 from "@/assets/package-1.webp";
import package2 from "@/assets/package-2.webp";
import package3 from "@/assets/package-3.webp";

type RoomType = "studio" | "1b" | "2b" | "3b";

interface Package {
  id: string;
  name: string;
  description: string;
  image: string;
  badge?: string;
  prices: {
    studio: string;
    "1b": string;
    "2b": string;
    "3b": string;
  };
}

const packages: Package[] = [
  {
    id: "essential",
    name: "Aziza Essential Furnishing",
    description: "All furniture, decorative wall frames, rugs, lighting and table décor for the whole apartment. Everything for a complete, stylish home, without wall design.",
    image: package1,
    prices: {
      studio: "26,000 AED",
      "1b": "34,500 AED",
      "2b": "46,000 AED",
      "3b": "60,500 AED",
    },
  },
  {
    id: "premium",
    name: "Aziza Premium Furnishing",
    description: "Everything in Essential, plus one designed feature wall and 1–4 wallpaper or paint applications, depending on the size of your apartment.",
    image: package2,
    badge: "Most Popular",
    prices: {
      studio: "30,500 AED",
      "1b": "42,000 AED",
      "2b": "63,500 AED",
      "3b": "84,000 AED",
    },
  },
  {
    id: "luxury",
    name: "Aziza Luxury Furnishing",
    description: "Everything in Essential, plus feature-wall design throughout the apartment, with upgraded materials and styling.",
    image: package3,
    prices: {
      studio: "52,500 AED",
      "1b": "76,000 AED",
      "2b": "98,500 AED",
      "3b": "115,000 AED",
    },
  },
];

const roomTypes = [
  { value: "studio" as RoomType, label: "Studio" },
  { value: "1b" as RoomType, label: "1 Bedroom" },
  { value: "2b" as RoomType, label: "2 Bedrooms" },
  { value: "3b" as RoomType, label: "3 Bedrooms" },
];

/** One line per question a buyer asks before choosing a tier. Wording follows TIER_TEXT in the workspace catalog. */
const tierRows: { label: string; cells: [string, string, string] }[] = [
  { label: "Furniture, rugs, lighting and décor", cells: ["Yes", "Yes", "Yes"] },
  { label: "Decorative wall frames", cells: ["Yes", "Yes", "Yes"] },
  { label: "Feature wall design", cells: ["No", "One feature wall", "Throughout the apartment"] },
  { label: "Wallpaper or paint", cells: ["No", "1–4 applications", "Part of the wall design"] },
  { label: "Good fit for", cells: ["Long-term rentals", "Holiday homes and higher rents", "Premium holiday homes and own homes"] },
];

const included = [
  "Interior design and a furniture plan for your layout",
  "Sourcing and buying every item",
  "Delivery, building permits and service-elevator bookings",
  "Assembly and installation",
  "Soft furnishings and styling",
  "A photo-ready handover",
];

const notIncluded = [
  "5% VAT",
  "Appliances, which are quoted as a separate package",
  "Villas and townhouses, which are quoted per project",
];

const steps = [
  { title: "Tell us about the apartment", text: "Send the floor plan, the building and how you will use it: rental, holiday home or your own home." },
  { title: "Approve one design and one price", text: "You get the design, a room-by-room item list and the price before anything is ordered." },
  { title: "We furnish it", text: "We buy, deliver, install and style everything, and arrange building access. You don't need to be in Dubai." },
  { title: "Get the keys back ready", text: "The apartment is handed over photo-ready, to you, your agent or your holiday home operator." },
];

// Shown on the page and emitted as FAQPage from this one list. Prices follow `packages` above.
const faqs = [
  {
    q: "How much does a furniture package cost in Dubai?",
    a: "Aziza Home's packages start from AED 26,000 for a studio, AED 34,500 for a 1-bedroom, AED 46,000 for a 2-bedroom and AED 60,500 for a 3-bedroom in the Essential tier. The Luxury tier starts from AED 52,500 for a studio and AED 115,000 for a 3-bedroom. Prices exclude 5% VAT and appliances.",
  },
  {
    q: "What is the difference between Essential, Premium and Luxury?",
    a: "All three furnish the whole apartment. Essential has no wall design. Premium adds one designed feature wall and 1–4 wallpaper or paint applications. Luxury extends feature-wall design throughout the apartment, with upgraded materials and styling.",
  },
  {
    q: "Are appliances included?",
    a: "No. Appliances are quoted as a separate package.",
  },
  {
    q: "Which package is best for an Airbnb or holiday home?",
    a: "Most holiday-home owners choose Premium or Luxury, because the feature walls show in the listing photos. The apartment also has to meet the official holiday home requirements before you can list it.",
  },
  {
    q: "How long does it take?",
    a: "7–20 days from confirmation and building access, depending on package and layout.",
  },
  {
    q: "Can you furnish my apartment while I am abroad?",
    a: "Yes. Many of our clients live outside the UAE. You approve the design, the item list and the price remotely, and we handle building access, delivery and installation.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const PackagesOverview = () => {
  const [selectedRoom, setSelectedRoom] = useState<RoomType>("studio");
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <MultilingualSEO 
        title={t('pages:packages.title')}
        description={t('pages:packages.description')}
        keywords={t('pages:packages.keywords')}
        path="/packages"
        image="https://www.azizahomes.com/package-complete-new.jpg"
      />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navigation />
      
      <main id="main-content" className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <BreadcrumbNav items={[{ label: "Packages" }]} />
          {/* Header: the answer first (price, scope, what is excluded), then the full price table */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Apartment Furniture Packages in Dubai
            </h1>
            <p className="text-lg text-muted-foreground">
              Aziza Home furnishes your whole apartment for one price, from AED 26,000 for a studio to AED 115,000 for
              a 3-bedroom Luxury package. Design, furniture, delivery, building permits, installation and styling are
              included. VAT and appliances are not.
            </p>
          </div>

          <section className="max-w-4xl mx-auto mb-16" aria-labelledby="prices-heading">
            <h2 id="prices-heading" className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Package prices by apartment size
            </h2>
            <div className="overflow-x-auto border rounded-lg" tabIndex={0} role="region" aria-label="Package prices by apartment size">
              <table className="w-full text-sm md:text-base">
                <thead className="bg-secondary/40">
                  <tr>
                    <th className="text-left px-2 py-3 md:px-3">From, in AED</th>
                    {packages.map((p) => (
                      <th key={p.id} className="text-left px-2 py-3 md:px-3 capitalize">{p.id}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {roomTypes.map((room) => (
                    <tr key={room.value} className="border-t">
                      <th scope="row" className="text-left px-2 py-3 md:px-3 font-medium">{room.label}</th>
                      {packages.map((p) => (
                        <td key={p.id} className="px-2 py-3 md:px-3 tabular-nums">{p.prices[room.value].replace(" AED", "")}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground mt-3 text-center">
              Prices exclude VAT and appliances. Not sure a package is right for you?{" "}
              <Link to="/turnkey-vs-interior-designer-dubai" className="underline text-primary">
                Compare turnkey, interior designer, DIY and rental
              </Link>
              .
            </p>
          </section>

          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">See each package</h2>

          {/* Room Type Selector */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {roomTypes.map((room) => (
              <Button
                key={room.value}
                variant={selectedRoom === room.value ? "default" : "outline"}
                onClick={() => setSelectedRoom(room.value)}
                className="min-w-[120px]"
              >
                {room.label}
              </Button>
            ))}
          </div>

          {/* Packages Grid */}
          <div className="space-y-16">
            {packages.map((pkg, index) => (
              <div
                key={pkg.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 relative">
                  {pkg.badge && (
                    <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">
                      {pkg.badge}
                    </Badge>
                  )}
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                    <img
                      src={pkg.image}
                      alt={`${pkg.name} - Complete Furnishing Package for Studio 1BR 2BR 3BR Apartments Dubai Marina Downtown Creek Harbour Business Bay from ${Object.values(pkg.prices)[0]}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">{pkg.name}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Price Display */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-baseline justify-between mb-6">
                      <span className="text-sm text-muted-foreground">
                        {roomTypes.find((r) => r.value === selectedRoom)?.label}
                      </span>
                      <div className="text-right">
                        <p className="text-3xl font-bold">
                          from {pkg.prices[selectedRoom]}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Prices exclude VAT and appliances.
                        </p>
                      </div>
                    </div>

                    <a href={`https://wa.me/971559779635?text=${encodeURIComponent(`Hi Aziza Home, I'd like to consult about the ${pkg.name} package (${roomTypes.find((r) => r.value === selectedRoom)?.label}).`)}`} target="_blank" rel="noopener noreferrer" className="block">
                      <Button className="w-full" size="lg">
                        Consult on WhatsApp
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </div>

                  {/* All Room Prices */}
                  <div className="grid grid-cols-2 gap-3">
                    {roomTypes.map((room) => (
                      <button
                        key={room.value}
                        onClick={() => setSelectedRoom(room.value)}
                        className={`p-3 rounded-md border transition-smooth text-left ${
                          selectedRoom === room.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="text-xs text-muted-foreground mb-1">
                          {room.label}
                        </div>
                        <div className="font-semibold">
                          from {pkg.prices[room.value]}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <section className="max-w-4xl mx-auto mt-20" aria-labelledby="compare-heading">
            <h2 id="compare-heading" className="text-2xl md:text-3xl font-bold mb-6">
              Essential vs Premium vs Luxury
            </h2>
            <div className="overflow-x-auto border rounded-lg" tabIndex={0} role="region" aria-label="Essential vs Premium vs Luxury comparison">
              <table className="w-full min-w-[600px] text-sm">
                <thead className="bg-secondary/40">
                  <tr>
                    <th className="p-3"><span className="sr-only">Feature</span></th>
                    {packages.map((p) => (
                      <th key={p.id} className="text-left p-3 capitalize">{p.id}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tierRows.map((r) => (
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
          </section>

          <section className="max-w-4xl mx-auto mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">What the price includes</h2>
              <ul className="list-disc pl-6 space-y-2">
                {included.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">What it doesn't include</h2>
              <ul className="list-disc pl-6 space-y-2">
                {notIncluded.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="max-w-4xl mx-auto mt-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">How it works</h2>
            <ol className="grid gap-6 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <h3 className="font-semibold mb-1">{i + 1}. {s.title}</h3>
                  <p className="text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted-foreground">
              See a finished Luxury apartment:{" "}
              <Link to="/portfolio/palace-emaar-beachfront" className="underline text-primary">
                two-bedroom at Palace, Emaar Beachfront
              </Link>
              . Furnishing a short-let? See{" "}
              <Link to="/holiday-home-furnishing-dubai" className="underline text-primary">
                holiday home furnishing in Dubai
              </Link>
              .
            </p>
          </section>

          <section className="max-w-4xl mx-auto mt-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Questions about our packages</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-accent/10 rounded-lg p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Can't find exactly what you're looking for? We offer <a href="/services" className="text-primary hover:underline font-medium">custom furnishing packages</a> tailored to your specific needs and preferences. For a line-by-line budget, see <a href="/blog/cost-to-furnish-apartment-dubai" className="text-primary hover:underline font-medium">how much it costs to furnish an apartment in Dubai</a>, or check out our <a href="/blog" className="text-primary hover:underline font-medium">blog for expert tips</a> on choosing the right package for your property.
            </p>
            <Link to="/contact" onClick={() => window.scrollTo(0, 0)}>
              <Button size="lg" variant="default">
                Contact Us for Custom Package
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <ClientInfoDialog delay={15000} />
    </div>
  );
};

export default PackagesOverview;
