import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import package1 from "@/assets/package-1.webp";
import package2 from "@/assets/package-2.webp";
import package3 from "@/assets/package-3.webp";
import { LAYOUTS, PACKAGE_TIERS, formatAed, type LayoutKey, type TierKey } from "@/data/brand";
import { whatsappUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";

interface PackagesProps {
  selectedLayout: LayoutKey;
  onLayoutChange: (layout: LayoutKey) => void;
}

const TIER_IMAGES: Record<TierKey, { src: string; width: number; height: number }> = {
  essential: { src: package1, width: 896, height: 1152 },
  premium: { src: package2, width: 1067, height: 1600 },
  luxury: { src: package3, width: 1290, height: 895 },
};

const formatLocalizedPrice = (amount: number, lang: string): string =>
  lang === "ar" ? `${amount.toLocaleString("en-US")} د.إ` : formatAed(amount);

const Packages = ({ selectedLayout, onLayoutChange }: PackagesProps) => {
  const { t, i18n } = useTranslation();
  const activeLayout = LAYOUTS.find((l) => l.key === selectedLayout) || LAYOUTS[0];
  const activeLayoutLabel = t(`packages.layouts.${activeLayout.key}`, {
    defaultValue: activeLayout.label,
  });

  return (
    <section
      id="packages"
      className="py-24 md:py-32 bg-background"
      aria-labelledby="packages-heading"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <Reveal className="lg:col-span-6 space-y-4">
            <h2
              id="packages-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              {t("packages.heading", { defaultValue: "Fixed-scope furnishing packages" })}
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 space-y-4">
            <p className="text-base text-foreground/90 leading-relaxed max-w-[54ch]">
              {t("packages.subhead", {
                defaultValue:
                  "Select your apartment size to see transparent starting prices. Every tier covers design, furniture, curtains, rugs, lighting, delivery, tower permits and styling. Prices exclude 5% VAT and appliances.",
              })}
            </p>
            {/* Interactive Layout Selector (synchronized with Hero estimator) */}
            <div
              role="group"
              aria-label={t("packages.chooseLayoutAria", {
                defaultValue: "Choose apartment layout",
              })}
              className="flex flex-wrap gap-2 pt-1"
            >
              {LAYOUTS.map((layout) => {
                const active = layout.key === selectedLayout;
                const label = t(`packages.layouts.${layout.key}`, {
                  defaultValue: layout.label,
                });
                return (
                  <button
                    key={layout.key}
                    type="button"
                    data-layout-tab={layout.key}
                    aria-pressed={active}
                    onClick={() => onLayoutChange(layout.key)}
                    className={`min-h-[44px] px-5 text-sm font-medium transition-colors border ${
                      active
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-secondary text-foreground border-foreground/15 hover:border-foreground/45"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Three-tier architectural comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {PACKAGE_TIERS.map((tier, idx) => {
            const media = TIER_IMAGES[tier.id];
            const isFeatured = Boolean(tier.featured);
            const price = formatLocalizedPrice(tier.prices[selectedLayout], i18n.language);
            const tierName = t(`packages.tiers.${tier.id}.name`, { defaultValue: tier.name });
            const tierShort = t(`packages.tiers.${tier.id}.shortName`, {
              defaultValue: tier.shortName,
            });
            const tierDesc = t(`packages.tiers.${tier.id}.description`, {
              defaultValue: tier.description,
            });
            const tierWall = t(`packages.tiers.${tier.id}.wallDesign`, {
              defaultValue: tier.wallDesign,
            });
            const tierBest = t(`packages.tiers.${tier.id}.bestFor`, {
              defaultValue: tier.bestFor,
            });
            const waHref = whatsappUrl(
              `Hi Aziza Home, I am interested in the ${tier.name} package for a ${activeLayout.label} apartment in Dubai.`
            );

            return (
              <Reveal
                key={tier.id}
                as="article"
                delay={idx * 80}
                className={`flex flex-col overflow-hidden ${
                  isFeatured
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={media.src}
                    alt={`${tierName} ${activeLayoutLabel}`}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="p-7 flex flex-col flex-1 gap-5">
                  <div className="space-y-1.5">
                    <h3 className="text-2xl font-heading font-semibold">{tierName}</h3>
                    <p className="text-3xl font-heading font-semibold tabular-nums lining-nums pt-1">
                      <span dir="ltr" className="inline-block">
                        {price}
                      </span>
                    </p>
                    <p
                      className={`text-sm ${
                        isFeatured ? "text-primary-foreground/85" : "text-muted-foreground"
                      }`}
                    >
                      {t("packages.startingPrice", {
                        layout: activeLayoutLabel,
                        defaultValue: `Starting price for ${activeLayoutLabel}`,
                      })}
                      {isFeatured
                        ? ` ${t("packages.mostChosen", { defaultValue: "(most chosen)" })}`
                        : ""}
                    </p>
                  </div>

                  <p
                    className={`text-base leading-relaxed flex-1 ${
                      isFeatured ? "text-primary-foreground/90" : "text-foreground/90"
                    }`}
                  >
                    {tierDesc}
                  </p>

                  <dl
                    className={`space-y-2 text-sm pt-2 ${
                      isFeatured ? "text-primary-foreground/85" : "text-foreground/85"
                    }`}
                  >
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0">
                        {t("packages.featureWallLabel", { defaultValue: "Feature wall" })}
                      </dt>
                      <dd className="font-medium text-end">{tierWall}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0">
                        {t("packages.bestFitLabel", { defaultValue: "Best fit" })}
                      </dt>
                      <dd className="font-medium text-end">{tierBest}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-2.5 pt-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-5 text-sm font-medium transition-colors ${
                        isFeatured
                          ? "bg-background text-foreground hover:bg-background/90"
                          : "bg-primary text-primary-foreground hover:bg-accent"
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {t("packages.askWhatsapp", {
                          tier: tierShort,
                          defaultValue: `Ask about ${tierShort} on WhatsApp`,
                        })}
                      </span>
                    </a>
                    <Link
                      to="/packages"
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] text-sm font-medium underline underline-offset-4 ${
                        isFeatured
                          ? "text-primary-foreground hover:opacity-80"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      <span>
                        {t("packages.seeMatrix", {
                          defaultValue: "See full matrix & inclusions",
                        })}
                      </span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Comparison callout */}
        <Reveal
          delay={120}
          className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-secondary px-6 py-5"
        >
          <p className="text-base text-foreground max-w-[60ch]">
            {t("packages.villaCallout", {
              defaultValue:
                "Villas and townhouses are quoted per floor plan. Comparing turnkey packages against hiring an independent designer or buying retail yourself?",
            })}
          </p>
          <Link
            to="/turnkey-vs-interior-designer-dubai"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 shrink-0 hover:opacity-80"
          >
            <span>
              {t("packages.compareCta", { defaultValue: "Read the 2026 cost comparison" })}
            </span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Packages;
