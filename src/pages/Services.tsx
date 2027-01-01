import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { highPriorityImgProps, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";
import serviceHolidayHome from "@/assets/case-palace-emaar-beachfront-3.webp";
import serviceExpatRelocate from "@/assets/service-expat-generated.webp";
import serviceInvestor from "@/assets/service-investor.webp";
import serviceInteriorDesign from "@/assets/service-interior-design.webp";

const SERVICES = [
  {
    id: "holiday-home",
    title: "Holiday Home & Airbnb Furnishing",
    summary:
      "Turnkey short-term rental setups composed for listing photography, high guest turnover and Dubai holiday-home standards.",
    detail:
      "We supply durable commercial-grade upholstery, layered lighting, blackout curtains, full bedroom linen readiness and signature feature walls across Dubai Marina, JBR, Downtown, Palm Jumeirah and Business Bay.",
    startingPrice: "From AED 26,000 (Studio) to AED 115,000 (3BR Luxury)",
    guideLink: { to: "/holiday-home-furnishing-dubai", label: "Read the holiday-home furnishing guide" },
    image: serviceHolidayHome,
    width: 1280,
    height: 1024,
    alt: "Completed holiday home living room with ivory boucle sofa and fluted feature wall in Dubai Harbour",
  },
  {
    id: "investor",
    title: "Investor Rental Furnishing",
    summary:
      "Fixed-scope furnishing for Dubai landlords and overseas investors preparing new handover units for long-term leases.",
    detail:
      "Approve one curated style direction and one fixed price remotely. Our Dubai studio manages tower permits, service-elevator bookings, deliveries, installation and final styling so your apartment enters the rental market in 7-20 days.",
    startingPrice: "Essential, Premium and Luxury tiers by layout",
    guideLink: { to: "/investors-furnishing-dubai", label: "Explore investor furnishing packages" },
    image: serviceInvestor,
    width: 1280,
    height: 960,
    alt: "Turnkey investor apartment living and dining area furnished by Aziza Home in Dubai",
  },
  {
    id: "expat",
    title: "Expat Relocation Home Setup",
    summary:
      "Land in Dubai to a fully furnished, styled home without spending weeks coordinating retail deliveries and building passes.",
    detail:
      "Whether you are moving into a Downtown apartment or a family villa in Dubai Hills or Arabian Ranches, we complete design, sourcing, curtains, lighting and installation ahead of your arrival date.",
    startingPrice: "Apartments from AED 26,000; villas quoted per floor plan",
    guideLink: { to: "/villa-furnishing-dubai", label: "See villa and townhouse furnishing" },
    image: serviceExpatRelocate,
    width: 1536,
    height: 1152,
    alt: "Move-in ready Japandi Dubai residence prepared for relocating expats by Aziza Home",
  },
  {
    id: "interior-design",
    title: "Custom Interior Design & Fit-Out",
    summary:
      "Bespoke space planning, architectural wall treatments, custom joinery and full-home furnishing for unique floor plans.",
    detail:
      "For penthouses, multi-bedroom villas and tailored residential briefs beyond our three standard tiers, our designers prepare mood boards, room-by-room FF&E schedules and end-to-end site coordination.",
    startingPrice: "Quoted per project after brief consultation",
    guideLink: { to: "/contact", label: "Start a custom project brief" },
    image: serviceInteriorDesign,
    width: 1280,
    height: 960,
    alt: "Custom Japandi interior design and wall joinery by Aziza Home in Dubai",
  },
];

const Services = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:services.title")}
        description={t("pages:services.description")}
        keywords={t("pages:services.keywords")}
        path="/services"
      />
      <StructuredData />
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Masthead */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "Services" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  Turnkey furnishing &amp; interior design in Dubai
                </h1>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[50ch]">
                  One studio handling design direction, sourcing, tower delivery permits, wall treatments, installation and photo-ready styling across all Dubai communities.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/packages"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <span>View package prices</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/portfolio/palace-emaar-beachfront"
                    className="inline-flex items-center min-h-[46px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Inspect a completed project
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alternating Architectural Service Spreads */}
        <section className="py-12 md:py-20 bg-secondary" aria-label="Core services">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-16 md:space-y-24">
            {SERVICES.map((service, index) => (
              <Reveal
                key={service.id}
                as="article"
                className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-background">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={service.width}
                      height={service.height}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      {...(index === 0 ? highPriorityImgProps : {})}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground leading-[1.06]">
                    {service.title}
                  </h2>
                  <p className="text-base md:text-lg text-foreground leading-relaxed max-w-[54ch]">
                    {service.summary}
                  </p>
                  <p className="text-base text-foreground/85 leading-relaxed max-w-[54ch]">
                    {service.detail}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    {service.startingPrice}
                  </p>
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <a
                      href={whatsappUrl(`Hi Aziza Home, I would like to discuss: ${service.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Consult on WhatsApp</span>
                    </a>
                    <Link
                      to={service.guideLink.to}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      <span>{service.guideLink.label}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Closing Comparison & Consultation CTA */}
        <section className="py-20 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Deciding between a turnkey package and a bespoke interior designer?
              </h2>
              <p className="text-base text-foreground/90 leading-relaxed">
                Read our side-by-side breakdown of{" "}
                <Link
                  to="/turnkey-vs-interior-designer-dubai"
                  className="text-primary underline underline-offset-4 font-medium"
                >
                  turnkey packages vs interior designers vs DIY in Dubai
                </Link>
                , or browse our{" "}
                <Link to="/blog" className="text-primary underline underline-offset-4 font-medium">
                  ROI and furnishing guides
                </Link>
                .
              </p>
            </div>
            <a
              href={whatsappUrl("Hi Aziza Home, I would like to discuss furnishing my Dubai property.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium shrink-0 hover:bg-accent transition-colors"
            >
              <span>Message our Dubai team</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
