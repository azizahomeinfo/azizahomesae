import { useState } from "react";
import { Link } from "react-router-dom";
import { Play, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import walkthroughPoster from "@/assets/portfolio-15.webp";
import { BRAND_CONTACT } from "@/data/brand";
import Reveal from "@/components/Reveal";

const YOUTUBE_VIDEO_ID = "BnkV-TlYDJQ";

const FACT_KEYS = ["founded", "turnaround", "themes", "remote"] as const;

const About = () => {
  const { t } = useTranslation();
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-secondary"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial narrative */}
          <Reveal className="lg:col-span-6 space-y-6">
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              {t("about.heading", { defaultValue: "One team from bare handover to keys back" })}
            </h2>
            <div className="space-y-4 text-base text-foreground/90 leading-relaxed max-w-[56ch]">
              <p>
                {t("about.p1", {
                  defaultValue:
                    "Aziza Home pairs the calm restraint of Japanese craft with Scandinavian function to furnish apartments and villas across Dubai. Clients approve one design direction, one room-by-room item list and one fixed price before a single piece is ordered.",
                })}
              </p>
              <p>
                {t("about.p2", {
                  defaultValue:
                    "Most of our clients live overseas. Our Dubai studio coordinates directly with building management for delivery permits and service-elevator bookings, oversees installation and wall treatments, and hands over the unit photo-ready for tenants, holiday-home operators or your own move-in.",
                })}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("about.disambiguation", { defaultValue: BRAND_CONTACT.disambiguation })}
              </p>
            </div>
            <div className="flex flex-wrap gap-6 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
              >
                <span>
                  {t("about.meetFounder", {
                    defaultValue: "Meet founder Veronica Xu and the studio",
                  })}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                <span>
                  {t("about.exploreServices", { defaultValue: "Explore our services" })}
                </span>
              </Link>
            </div>
          </Reveal>

          {/* Zero-CLS click-to-load studio walkthrough facade (zero iframe/JS until clicked) */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden bg-background">
              {!videoOpen ? (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label={t("about.playVideoAria", {
                    defaultValue: "Play Aziza Home completed apartment walkthrough film",
                  })}
                  className="group relative w-full h-full block text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <img
                    src={walkthroughPoster}
                    alt="Sunlit waterfront bedroom suite delivered by Aziza Home in Dubai"
                    width={1600}
                    height={1142}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#1e1c1a]/25 group-hover:bg-[#1e1c1a]/35 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Play className="w-7 h-7 ms-0.5 rtl:rotate-180" fill="currentColor" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute bottom-4 start-4 bg-background/95 text-foreground px-4 py-2 text-sm font-medium">
                    {t("about.watchFilm", { defaultValue: "Watch completed handover film" })}
                  </span>
                </button>
              ) : (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                  title="Aziza Home completed apartment walkthrough"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </Reveal>
        </div>

        {/* Verified factual architectural ledger (semantic dt=label, dd=value via flex-col-reverse) */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
          {FACT_KEYS.map((key, idx) => (
            <Reveal key={key} delay={idx * 60} className="flex flex-col-reverse gap-2">
              <dt className="text-sm text-foreground/90 leading-relaxed max-w-[26ch]">
                {t(`about.facts.${key}.label`)}
              </dt>
              <dd className="text-4xl md:text-5xl font-heading font-semibold text-primary tabular-nums lining-nums leading-none">
                {t(`about.facts.${key}.value`)}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
