import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { STYLE_THEMES, type TierKey } from "@/data/brand";
import Reveal from "@/components/Reveal";

const TIERS: { key: TierKey; labelKey: string; fallback: string }[] = [
  { key: "essential", labelKey: "hero.tierEssential", fallback: "Essential" },
  { key: "premium", labelKey: "hero.tierPremium", fallback: "Premium" },
  { key: "luxury", labelKey: "hero.tierLuxury", fallback: "Luxury" },
];

const StyleThemesBand = () => {
  const { t } = useTranslation();
  const [activeSlug, setActiveSlug] = useState(STYLE_THEMES[0].slug);
  const [activeTier, setActiveTier] = useState<TierKey>("premium");

  const activeTheme =
    STYLE_THEMES.find((theme) => theme.slug === activeSlug) || STYLE_THEMES[0];
  const activeTierObj = TIERS.find((item) => item.key === activeTier) || TIERS[1];
  const activeTierLabel = t(activeTierObj.labelKey, { defaultValue: activeTierObj.fallback });

  return (
    <section
      id="styles"
      aria-labelledby="styles-heading"
      className="py-24 md:py-32 bg-background"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
          <Reveal className="lg:col-span-7 space-y-4">
            <h2
              id="styles-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              {t("styles.heading", { defaultValue: "Seven style worlds, ready to specify" })}
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-base text-foreground/90 leading-relaxed max-w-[52ch]">
              {t("styles.subhead", {
                defaultValue:
                  "Every package is built around one of seven curated material directions, from our signature Japandi house style to darker smoked walnut and coastal ivory palettes.",
              })}
            </p>
          </Reveal>
        </div>

        {/* Interactive Style Selector + Live Architectural Preview */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Style rail */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div
              role="tablist"
              aria-label={t("styles.tablistAria", { defaultValue: "Aziza Home style themes" })}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
            >
              {STYLE_THEMES.map((theme) => {
                const selected = theme.slug === activeTheme.slug;
                return (
                  <button
                    key={theme.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    data-style-tab={theme.slug}
                    onClick={() => setActiveSlug(theme.slug)}
                    className={`w-full text-start px-5 py-3.5 min-h-[52px] flex items-center justify-between gap-4 transition-colors ${
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-secondary/75"
                    }`}
                  >
                    <span className="font-heading text-xl font-semibold leading-none">
                      {theme.name}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      {theme.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 inline-block"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-secondary p-6 space-y-3">
              <p className="text-base font-medium text-foreground">
                {t(`styles.themes.${activeTheme.slug}.summary`, {
                  defaultValue: activeTheme.summary,
                })}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("styles.materialsLabel", { defaultValue: "Materials" })}:{" "}
                {t(`styles.themes.${activeTheme.slug}.materials`, {
                  defaultValue: activeTheme.materials,
                })}
              </p>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 pt-1 hover:opacity-80"
              >
                <span>
                  {t("styles.compareInTheme", {
                    theme: activeTheme.name,
                    defaultValue: `Compare tiers in ${activeTheme.name}`,
                  })}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Live visual plate + tier switch */}
          <Reveal delay={100} className="lg:col-span-7 flex flex-col gap-4">
            <div className="grid sm:grid-cols-12 gap-4 flex-1">
              <figure className="sm:col-span-7 bg-secondary overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] sm:aspect-auto sm:flex-1 min-h-[280px] overflow-hidden">
                  <img
                    src={activeTheme.heroImage}
                    alt={`${activeTheme.name} style living room curated by Aziza Home`}
                    width={675}
                    height={429}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm text-foreground bg-secondary">
                  {t("styles.livingOverview", {
                    theme: activeTheme.name,
                    defaultValue: `${activeTheme.name} living area overview`,
                  })}
                </figcaption>
              </figure>

              <figure className="sm:col-span-5 bg-secondary overflow-hidden flex flex-col">
                <div className="relative aspect-[4/5] sm:aspect-auto sm:flex-1 min-h-[280px] overflow-hidden">
                  <img
                    src={activeTheme.tierImages[activeTier]}
                    alt={`${activeTheme.name} ${activeTierLabel} tier interior finish by Aziza Home`}
                    width={584}
                    height={793}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm text-foreground bg-secondary">
                  {t("styles.finishLabel", {
                    theme: activeTheme.name,
                    tier: activeTierLabel,
                    defaultValue: `${activeTheme.name} (${activeTierLabel} finish)`,
                  })}
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-secondary px-4 py-3">
              <span className="text-sm font-medium text-foreground">
                {t("styles.previewTier", { defaultValue: "Preview tier finish" })}
              </span>
              <div className="flex gap-2">
                {TIERS.map((tier) => (
                  <button
                    key={tier.key}
                    type="button"
                    onClick={() => setActiveTier(tier.key)}
                    aria-pressed={activeTier === tier.key}
                    className={`min-h-[44px] min-w-[44px] px-4 text-sm font-medium transition-colors ${
                      activeTier === tier.key
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-foreground hover:bg-background/80"
                    }`}
                  >
                    {t(tier.labelKey, { defaultValue: tier.fallback })}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default StyleThemesBand;
