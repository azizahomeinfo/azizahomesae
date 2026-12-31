import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PACKAGE_TIERS, formatAed, type LayoutKey } from "@/data/brand";
import { highPriorityImgProps, whatsappUrl } from "@/lib/whatsapp";
import plateWide from "@/assets/case-palace-emaar-beachfront-1.webp";
import plateTall from "@/assets/case-palace-emaar-beachfront-2.webp";

export type EstimatorKey = LayoutKey | "villa";

interface HeroProps {
  layout: EstimatorKey;
  onLayoutChange: (next: EstimatorKey) => void;
}

const formatLocalizedPrice = (amount: number, lang: string): string =>
  lang === "ar" ? `${amount.toLocaleString("en-US")} د.إ` : formatAed(amount);

const Hero = ({ layout, onLayoutChange }: HeroProps) => {
  const { t, i18n } = useTranslation();

  const scrollToContact = () => {
    if (typeof window === "undefined") return;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const layoutTabs: { key: EstimatorKey; label: string }[] = [
    { key: "studio", label: t("hero.layoutStudio", { defaultValue: "Studio" }) },
    { key: "1b", label: t("hero.layout1br", { defaultValue: "1 BR" }) },
    { key: "2b", label: t("hero.layout2br", { defaultValue: "2 BR" }) },
    { key: "3b", label: t("hero.layout3br", { defaultValue: "3 BR" }) },
    { key: "villa", label: t("hero.layoutVilla", { defaultValue: "Villa" }) },
  ];

  const tierLabels: Record<string, string> = {
    essential: t("hero.tierEssential", { defaultValue: "Essential" }),
    premium: t("hero.tierPremium", { defaultValue: "Premium" }),
    luxury: t("hero.tierLuxury", { defaultValue: "Luxury" }),
  };

  const activeLayoutLabel =
    layoutTabs.find((l) => l.key === layout)?.label ??
    t("hero.layoutVilla", { defaultValue: "Villa" });

  return (
    <section id="hero" className="pt-[72px] bg-background">
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8 pt-6 pb-10 lg:pt-9 lg:pb-12 space-y-5 lg:space-y-7">
        {/* Top Editorial Masthead Row */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-10 items-start lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="text-[2.65rem] sm:text-6xl lg:text-[4.65rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
              {t("hero.title")
                .split("|")
                .map((line, i) => (
                  <span key={i} className="block">
                    {line.trim()}
                  </span>
                ))}
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-[46ch]">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
              <button
                type="button"
                onClick={scrollToContact}
                className="w-full sm:w-auto shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium transition-colors hover:bg-accent"
              >
                <span>{t("hero.cta")}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
              <Link
                to="/portfolio/palace-emaar-beachfront"
                className="inline-flex items-center justify-start min-h-[44px] text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary whitespace-nowrap"
              >
                {t("hero.caseStudyLink", { defaultValue: "Emaar Beachfront case study" })}
              </Link>
            </div>
          </div>
        </div>

        {/* Asymmetric Twin Architectural Plates with Editorial Captions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          <figure className="md:col-span-8 flex flex-col bg-secondary overflow-hidden">
            <div className="relative overflow-hidden aspect-[16/10] md:aspect-auto md:h-[400px] lg:h-[430px]">
              <img
                src={plateWide}
                alt={t("hero.plateLiving", {
                  defaultValue: "Palace Emaar Beachfront, Living & Dining",
                })}
                width={1280}
                height={1024}
                decoding="async"
                {...highPriorityImgProps}
                className="w-full h-full object-cover az-hero-drift"
              />
            </div>
            <figcaption className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm text-foreground bg-secondary">
              <span className="font-medium">
                {t("hero.plateLiving", { defaultValue: "Palace Emaar Beachfront, Living & Dining" })}
              </span>
              <span className="text-foreground/75">
                {t("hero.plateLivingMeta", { defaultValue: "Luxury tier, 15-day handover" })}
              </span>
            </figcaption>
          </figure>

          <figure className="md:col-span-4 flex flex-col bg-secondary overflow-hidden">
            <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[400px] lg:h-[430px]">
              <img
                src={plateTall}
                alt={t("hero.plateSuite", {
                  defaultValue: "Primary Suite, arched feature wall",
                })}
                width={1280}
                height={1024}
                decoding="async"
                className="w-full h-full object-cover object-[center_70%] sepia-[0.06] saturate-[0.96]"
              />
            </div>
            <figcaption className="px-4 py-2.5 text-sm text-foreground bg-secondary">
              <span className="font-medium">
                {t("hero.plateSuite", { defaultValue: "Primary Suite, arched feature wall" })}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Live Instant Starting-Price Estimator Strip (synced with Packages section, bidi-safe) */}
        <div className="bg-secondary p-5 sm:px-6 sm:py-5 grid lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-sm font-medium text-foreground">
              {t("hero.estimatorLabel", {
                defaultValue: "Starting apartment package price (excl. 5% VAT & appliances)",
              })}
            </p>
            <div
              role="group"
              aria-label={t("hero.estimatorAria", { defaultValue: "Select property layout" })}
              className="flex flex-wrap gap-2"
            >
              {layoutTabs.map((item) => {
                const selected = item.key === layout;
                return (
                  <button
                    key={item.key}
                    type="button"
                    data-hero-interactive={item.key}
                    aria-pressed={selected}
                    onClick={() => onLayoutChange(item.key)}
                    className={`min-h-[44px] min-w-[44px] px-3.5 sm:px-4 text-sm font-medium transition-colors border ${
                      selected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-foreground/15 hover:border-foreground/45"
                    }`}
                  >
                    <span dir="auto">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {layout === "villa" ? (
            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xl sm:text-2xl font-heading font-semibold text-foreground">
                  {t("hero.villaHeading", { defaultValue: "Quoted per floor plan" })}
                </p>
                <p className="text-sm text-foreground/75 max-w-[46ch]">
                  {t("hero.villaDesc", {
                    defaultValue:
                      "Whole-home villa and townhouse packages covering living, dining, bedrooms and outdoor spaces.",
                  })}
                </p>
              </div>
              <a
                href={whatsappUrl("Hi Aziza Home, I would like a furnishing quote for my Dubai villa or townhouse.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-primary text-primary-foreground text-sm font-medium shrink-0 hover:bg-accent transition-colors"
              >
                <span>{t("hero.villaCta", { defaultValue: "Request villa quote" })}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-6">
              {PACKAGE_TIERS.map((tier) => {
                const formatted = formatLocalizedPrice(tier.prices[layout], i18n.language);
                return (
                  <Link
                    key={tier.id}
                    to="/packages"
                    aria-label={`${tierLabels[tier.id]} ${activeLayoutLabel}: ${formatted}`}
                    className="group block space-y-0.5 transition-opacity hover:opacity-80"
                  >
                    <span className="block text-sm text-foreground/75 group-hover:text-primary transition-colors">
                      {tierLabels[tier.id]}
                    </span>
                    <span className="block text-xl sm:text-2xl font-heading font-semibold text-foreground tabular-nums">
                      <span dir="ltr" className="inline-block">
                        {formatted}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
