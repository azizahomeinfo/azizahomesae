import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useLocation, Link, Navigate } from "react-router-dom";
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
import { getIntentPage } from "@/data/intentPages";
import { locationPages } from "@/data/locationPages";
import { LAYOUTS, PACKAGE_TIERS } from "@/data/brand";
import { highPriorityImgProps, trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";

const BASE_URL = "https://www.azizahomes.com";

const IntentFurnishing = () => {
  const location = useLocation();
  const page = getIntentPage(location.pathname.replace(/\/+$/, ""));

  if (!page) {
    return <Navigate to="/404" replace />;
  }

  const waLink = whatsappUrl(page.whatsappMessage);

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
    serviceType: page.h1,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}#localbusiness`,
      name: "Aziza Home",
      url: BASE_URL,
    },
    areaServed: "Dubai, United Arab Emirates",
    description: page.metaDescription,
  };

  const areas = page.areaSlugs
    .map((s) => locationPages.find((p) => p.slug === s))
    .filter(Boolean) as typeof locationPages;

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={page.title}
        description={page.metaDescription}
        keywords={page.keywords}
        path={page.path}
      />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Architectural Split Cover */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <BreadcrumbNav
              items={[
                { label: "Services", href: "/services" },
                { label: page.badge },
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
                    data-cta="cta_hero_whatsapp_intent"
                    onClick={() => trackWhatsAppClick("cta_hero_whatsapp_intent", "Start on WhatsApp", page.path)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Discuss my project on WhatsApp</span>
                  </a>
                  <Link
                    to="/portfolio/palace-emaar-beachfront"
                    className="inline-flex items-center justify-center sm:justify-start min-h-[46px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    View Palace Emaar Beachfront
                  </Link>
                </div>
                <p className="text-sm text-muted-foreground">
                  All Dubai communities · Full remote coordination for overseas owners
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[5/4] overflow-hidden bg-secondary">
                  <img
                    src={page.heroImage}
                    alt={page.heroAlt}
                    width={1600}
                    height={1279}
                    decoding="async"
                    {...highPriorityImgProps}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Context & What Is Included */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                How Aziza Home approaches {page.badge.toLowerCase()}
              </h2>
              <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed max-w-[60ch]">
                {page.intro.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-5 bg-background p-6 sm:p-8 space-y-5">
              <h3 className="text-2xl font-heading font-semibold text-foreground">
                What is included
              </h3>
              <ul className="space-y-3 text-base text-foreground/90">
                {page.included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
              Why owners choose Aziza Home
            </h2>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {page.benefits.map((b, idx) => (
                <Reveal key={b.title} delay={idx * 70} className="space-y-2.5">
                  <h3 className="text-2xl font-heading font-semibold text-foreground">{b.title}</h3>
                  <p className="text-base text-foreground/90 leading-relaxed max-w-[40ch]">{b.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Table (when applicable) */}
        {page.showPricing && (
          <section className="py-16 md:py-24 bg-secondary" aria-labelledby="intent-pricing-heading">
            <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
              <div className="space-y-2">
                <h2
                  id="intent-pricing-heading"
                  className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
                >
                  Starting package prices
                </h2>
                {page.pricingNote && (
                  <p className="text-base text-foreground/85 max-w-[60ch]">{page.pricingNote}</p>
                )}
              </div>

              <div
                className="overflow-x-auto bg-background p-6 sm:p-8"
                tabIndex={0}
                role="region"
                aria-label="Starting apartment package prices in AED"
              >
                <table className="w-full min-w-[520px] border-collapse text-base">
                  <thead>
                    <tr className="border-b-2 border-foreground/20">
                      <th scope="col" className="text-start py-3.5 pe-4 font-medium text-muted-foreground">
                        Layout (from, AED)
                      </th>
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

              <p className="text-sm text-muted-foreground">
                Prices exclude 5% VAT and appliances.{" "}
                <Link to="/packages" className="text-primary underline underline-offset-4 font-medium">
                  Inspect all 7 style themes &amp; package inclusions
                </Link>
                .
              </p>
            </div>
          </section>
        )}

        {page.path === "/holiday-home-furnishing-dubai" && <MarketFacts holidayHome />}

        {/* FAQ */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Frequently asked questions
              </h2>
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

        {/* Area Cross-Links */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
              {page.areasHeading}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {areas.map((n) => (
                <Link
                  key={n.slug}
                  to={`/furnishing/${n.slug}`}
                  className="group bg-background p-6 space-y-2.5 transition-colors hover:bg-card"
                >
                  <h3 className="text-2xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                    {n.areaName}
                  </h3>
                  <p className="text-sm text-foreground/85 line-clamp-2 leading-relaxed">{n.subtitle}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary pt-1">
                    <span>View area guide</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
            {page.relatedBlog && (
              <p className="text-sm text-foreground/90">
                Related reading:{" "}
                <Link to={page.relatedBlog.href} className="text-primary font-medium underline underline-offset-4">
                  {page.relatedBlog.title}
                </Link>
              </p>
            )}
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Ready to discuss your property?
              </h2>
              <p className="text-base text-foreground/90">
                Send your community, layout and target date. We reply with a recommended scope and pricing guide.
              </p>
            </div>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="cta_final_whatsapp"
              onClick={() => trackWhatsAppClick("cta_final_whatsapp", "Start on WhatsApp", page.path)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium shrink-0 hover:bg-accent transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Start on WhatsApp</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-3 bg-background">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="cta_sticky_mobile_whatsapp"
          onClick={() => trackWhatsAppClick("cta_sticky_mobile_whatsapp", "Get Package Guide", page.path)}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 bg-primary text-primary-foreground text-sm font-medium"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Get Package Guide</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </a>
      </div>
      <div className="md:hidden h-16" aria-hidden="true" />

      <Footer />
    </div>
  );
};

export default IntentFurnishing;
