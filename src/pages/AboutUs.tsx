import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { BRAND_CONTACT } from "@/data/brand";
import { highPriorityImgProps } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";
import founderImage from "@/assets/founder-veronica.webp";
import teamImage from "@/assets/team-photo.webp";

const PRINCIPLES = [
  {
    title: "Fixed scope before ordering",
    description:
      "Every client receives a clear style direction, a room-by-room item list and one transparent price before procurement starts.",
  },
  {
    title: "Built for Dubai light and living",
    description:
      "Natural oak, linen, travertine and quiet Japandi proportion create calm spaces that photograph cleanly and age well across long-term and short-stay tenancies.",
  },
  {
    title: "Site-first execution without a showroom",
    description:
      "Instead of asking owners to visit showrooms across the city, our team comes directly to your apartment or villa, handles building permits and delivers the unit photo-ready.",
  },
];

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:about.title")}
        description={t("pages:about.description")}
        keywords={t("pages:about.keywords")}
        path="/about"
        image="https://www.azizahomes.com/founder-veronica.jpg"
      />
      <StructuredData />
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Masthead */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "About Us" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  About Aziza Home
                </h1>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <p className="text-base md:text-lg text-foreground leading-relaxed max-w-[50ch]">
                  A Dubai interior design studio turning bare apartment and villa handovers into calm, move-in ready Japandi homes.
                </p>
                {/* Plain brand disambiguation for visitors and AI answer engines */}
                <p className="text-sm text-muted-foreground max-w-[52ch]">
                  {BRAND_CONTACT.disambiguation}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Story */}
        <section className="py-16 md:py-24 bg-secondary" aria-labelledby="founder-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <h2
                id="founder-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04]"
              >
                Veronica Xu, Founder
              </h2>
              <div className="space-y-4 text-base text-foreground/90 leading-relaxed max-w-[56ch]">
                <p>
                  Veronica Xu founded Aziza Home in Dubai in 2022 to solve a recurring frustration for property owners: furnishing a newly handed-over Dubai apartment typically meant weeks of showroom trips, missed deliveries, tower permit rejections and mismatched furniture.
                </p>
                <p>
                  Her design language merges Japanese wabi-sabi calm with functional Scandinavian craft. Rather than treating every apartment as an open-ended consulting project, Veronica built fixed-scope packages with clear layout pricing so investors, landlords and relocating families know what they are getting before work begins.
                </p>
                <p>
                  Today the studio delivers apartments and villas across Dubai Marina, Downtown, Emaar Beachfront, Business Bay, Palm Jumeirah, JVC and Dubai Hills in 7-20 days from confirmation and building access.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative w-full h-[440px] sm:h-[540px] overflow-hidden bg-background">
                <img
                  src={founderImage}
                  alt="Veronica Xu, founder of Aziza Home, seated inside a completed Dubai residence"
                  width={1196}
                  height={1600}
                  decoding="async"
                  {...highPriorityImgProps}
                  className="w-full h-full object-cover object-[center_72%]"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Studio Team */}
        <section className="py-16 md:py-24 bg-background" aria-labelledby="team-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[5/4] overflow-hidden bg-secondary">
                <img
                  src={teamImage}
                  alt="Aziza Home interior design and project coordination team in Dubai"
                  width={896}
                  height={990}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-6 space-y-5">
              <h2
                id="team-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04]"
              >
                Designers, buyers and site coordinators under one roof
              </h2>
              <div className="space-y-4 text-base text-foreground/90 leading-relaxed max-w-[56ch]">
                <p>
                  Turning around a complete apartment in under three weeks is an operational craft as much as a design one. Our designers specify every piece against the actual floor plan while our procurement and site coordinators manage suppliers, joinery teams, building security NOCs and service-elevator slots.
                </p>
                <p>
                  Because we operate without a retail showroom, our team meets you at your property (or over video call if you live overseas) and channels your budget into materials, millwork and styling rather than retail floor overhead.
                </p>
              </div>
              <div className="flex flex-wrap gap-5 pt-2">
                <Link
                  to="/portfolio/palace-emaar-beachfront"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
                >
                  <span>Read the Palace Emaar Beachfront case study</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
                >
                  <span>See package pricing</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Working Principles */}
        <section className="py-20 bg-secondary" aria-labelledby="principles-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-12">
            <h2
              id="principles-heading"
              className="text-3xl sm:text-4xl font-heading font-semibold text-foreground"
            >
              How we work
            </h2>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {PRINCIPLES.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 70} className="space-y-3">
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-base text-foreground/90 leading-relaxed max-w-[40ch]">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;
