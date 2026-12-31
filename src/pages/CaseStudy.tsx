import { ArrowRight, MessageCircle } from "lucide-react";
import { useParams, Link, Navigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { Helmet } from "react-helmet-async";
import { getCaseStudy, caseStudies } from "@/data/caseStudies";
import { locationPages } from "@/data/locationPages";
import { highPriorityImgProps, trackWhatsAppClick, whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";

const BASE_URL = "https://www.azizahomes.com";

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getCaseStudy(slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const PATH = `/portfolio/${project.slug}`;
  const waLink = whatsappUrl(
    `Hi Aziza Home, I saw your ${project.building} project and would like a similar furnishing setup for my property.`
  );
  const hero = project.images[project.heroIndex];
  const areaPage = project.areaSlug
    ? locationPages.find((p) => p.slug === project.areaSlug)
    : undefined;
  const otherProjects = caseStudies.filter((c) => c.slug !== project.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.building} - ${project.packageTier} Furnishing Project`,
    image: project.images.map((i) => `${BASE_URL}${i.src}`),
    datePublished: "2026-07-01",
    dateModified: "2026-12-09",
    author: { "@type": "Organization", name: "Aziza Home", url: BASE_URL },
    publisher: {
      "@type": "Organization",
      name: "Aziza Home",
      logo: { "@type": "ImageObject", url: `${BASE_URL}/aziza-logo.png` },
    },
    description: project.metaDescription,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}${PATH}` },
  };

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={project.title}
        description={project.metaDescription}
        keywords={project.keywords}
        path={PATH}
        image="https://www.azizahomes.com/portfolio-1-3.jpg"
      />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Architectural Monograph Cover */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <BreadcrumbNav
              items={[
                { label: "Portfolio", href: "/portfolio" },
                { label: project.building },
              ]}
            />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  {project.h1}
                </h1>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[48ch]">
                  {project.subtitle}
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="cta_hero_whatsapp_case"
                  onClick={() => trackWhatsAppClick("cta_hero_whatsapp_case", "Get a Similar Setup", PATH)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Request a similar setup</span>
                </a>
              </div>
            </div>

            {/* Lead Architectural Plate */}
            <figure className="bg-secondary overflow-hidden">
              <div className="relative w-full h-[300px] sm:h-[460px] lg:h-[600px] overflow-hidden">
                <img
                  src={hero.src}
                  alt={hero.alt}
                  width={hero.width}
                  height={hero.height}
                  decoding="async"
                  {...highPriorityImgProps}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-sm text-foreground">
                {hero.caption}
              </figcaption>
            </figure>

            {/* Project Facts Strip (timeline stays in narrative per studio policy) */}
            <dl className="grid sm:grid-cols-3 gap-6 bg-secondary p-6 sm:p-8">
              <div>
                <dt className="text-sm text-muted-foreground">Residence</dt>
                <dd className="text-xl font-heading font-semibold text-foreground mt-1">
                  {project.building}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">District</dt>
                <dd className="text-xl font-heading font-semibold text-foreground mt-1">
                  {project.area}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Package tier</dt>
                <dd className="text-xl font-heading font-semibold text-foreground mt-1">
                  {project.packageTier}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Narrative + Interleaved Architectural Plates */}
        <section className="py-14 md:py-20 bg-background">
          <div className="mx-auto max-w-[1040px] px-5 sm:px-8 space-y-16 md:space-y-24">
            {project.sections.map((section, idx) => {
              const plate = project.images[idx + 1];
              return (
                <Reveal key={section.heading} as="article" className="space-y-8">
                  <div className="max-w-[64ch] space-y-4">
                    <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="text-base md:text-lg text-foreground/90 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                  {plate && (
                    <figure className="bg-secondary overflow-hidden">
                      <img
                        src={plate.src}
                        alt={plate.alt}
                        width={plate.width}
                        height={plate.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto max-h-[680px] object-cover"
                      />
                      <figcaption className="px-5 py-3 text-sm text-muted-foreground">
                        {plate.caption}
                      </figcaption>
                    </figure>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Cross-links & Next Step */}
        <section className="py-20 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                  Want this level of finish in your unit?
                </h2>
                <p className="text-base text-foreground/90 leading-relaxed">
                  This apartment used our {project.packageTier} package. Send your building name and floor plan on WhatsApp and we will share the exact tier recommendation and layout pricing.
                </p>
              </div>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="cta_final_whatsapp_case"
                onClick={() => trackWhatsAppClick("cta_final_whatsapp_case", "Start My Project on WhatsApp", PATH)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium shrink-0 hover:bg-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Start my project on WhatsApp</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm pt-2">
              <Link to="/packages" className="inline-flex items-center min-h-[44px] text-primary font-medium underline underline-offset-4">
                View all package prices
              </Link>
              {areaPage && (
                <Link
                  to={`/furnishing/${areaPage.slug}`}
                  className="inline-flex items-center min-h-[44px] text-primary font-medium underline underline-offset-4"
                >
                  Apartment furnishing in {areaPage.areaName}
                </Link>
              )}
              <Link to="/portfolio" className="inline-flex items-center min-h-[44px] text-foreground font-medium underline underline-offset-4">
                Back to full portfolio
              </Link>
            </div>

            {otherProjects.length > 0 && (
              <div className="grid sm:grid-cols-3 gap-6 pt-4">
                {otherProjects.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/portfolio/${c.slug}`}
                    className="group bg-background p-6 space-y-2 transition-colors hover:bg-card"
                  >
                    <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary">
                      {c.building}
                    </h3>
                    <p className="text-sm text-muted-foreground">{c.packageTier} package</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudy;
