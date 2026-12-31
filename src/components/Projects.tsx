import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import portfolio19 from "@/assets/portfolio-19.webp";
import diningNew from "@/assets/dining-new.webp";
import portfolio18 from "@/assets/portfolio-18.webp";
import portfolio20 from "@/assets/portfolio-20.webp";
import Reveal from "@/components/Reveal";

const ROOM_MEDIA = [
  {
    id: "living" as const,
    image: portfolio19,
    width: 1600,
    height: 1279,
    href: "/portfolio/palace-emaar-beachfront",
    colClass: "md:col-span-7",
    aspectClass: "aspect-[5/4] md:aspect-auto md:h-[500px]",
    descWidth: "max-w-[54ch]",
    delay: 0,
  },
  {
    id: "dining" as const,
    image: diningNew,
    width: 960,
    height: 1280,
    href: "/portfolio",
    colClass: "md:col-span-5",
    aspectClass: "aspect-[4/5] md:aspect-auto md:h-[500px]",
    descWidth: "max-w-[44ch]",
    delay: 90,
  },
  {
    id: "media" as const,
    image: portfolio18,
    width: 1280,
    height: 1920,
    href: "/portfolio",
    colClass: "md:col-span-5",
    aspectClass: "aspect-[4/5] md:aspect-auto md:h-[480px]",
    descWidth: "max-w-[44ch]",
    delay: 60,
  },
  {
    id: "bedroom" as const,
    image: portfolio20,
    width: 1290,
    height: 895,
    href: "/portfolio/palace-emaar-beachfront",
    colClass: "md:col-span-7",
    aspectClass: "aspect-[5/4] md:aspect-auto md:h-[480px]",
    descWidth: "max-w-[54ch]",
    delay: 140,
  },
];

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 bg-secondary"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <Reveal className="lg:col-span-7 space-y-4">
            <h2
              id="portfolio-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              {t("projects.heading", { defaultValue: "Completed Dubai interiors" })}
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-base text-foreground/90 leading-relaxed max-w-[50ch]">
              {t("projects.subhead", {
                defaultValue:
                  "Photographed in real Dubai handovers. We deliver every room complete with furniture, curtains, lighting, rugs and styling.",
              })}
            </p>
            <div className="flex flex-wrap gap-6">
              <Link
                to="/portfolio/palace-emaar-beachfront"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
              >
                <span>
                  {t("projects.caseStudyCta", {
                    defaultValue: "Read the Emaar Beachfront case study",
                  })}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                <span>{t("projects.fullGalleryCta", { defaultValue: "Full gallery" })}</span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Architectural Plate Grid (4 distinct rooms, zero repetition of Hero plates) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {ROOM_MEDIA.map((item) => {
            const title = t(`projects.rooms.${item.id}.title`);
            const room = t(`projects.rooms.${item.id}.room`);
            const description = t(`projects.rooms.${item.id}.description`);

            return (
              <Reveal key={item.id} as="article" delay={item.delay} className={`${item.colClass} group`}>
                <Link to={item.href} className="block space-y-4">
                  <div className={`relative overflow-hidden bg-background ${item.aspectClass}`}>
                    <img
                      src={item.image}
                      alt={`${title} - ${description}`}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="text-sm font-medium text-primary">{room}</p>
                    <p className={`text-base text-foreground/85 ${item.descWidth}`}>
                      {description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
