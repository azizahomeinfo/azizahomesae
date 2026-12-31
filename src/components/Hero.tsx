import heroImage from "@/assets/case-palace-emaar-beachfront-1.webp";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useABVariant } from "@/hooks/useABVariant";
import { highPriorityImgProps } from "@/lib/whatsapp";

const Hero = () => {
  const { t } = useTranslation();
  const { variant, ready, trackClick } = useABVariant("hero_headline_v1");

  const scrollToSection = (id: string) => {
    if (typeof window === "undefined") return;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const titleKey = variant === "B" ? "hero.titleB" : "hero.title";
  const subtitleKey = variant === "B" ? "hero.subtitleB" : "hero.subtitle";
  const ctaText = variant === "B" ? t("hero.ctaB") : t("hero.cta");

  const handleCtaClick = () => {
    trackClick();
    scrollToSection("contact");
  };

  return (
    <section
      id="hero"
      data-ab-variant={ready ? variant : undefined}
      className="pt-[72px] bg-background"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8 py-10 md:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-heading font-semibold text-foreground leading-[1.02] tracking-[-0.02em]">
            {t(titleKey)
              .split("|")
              .map((line, i) => (
                <span key={i} className="block">
                  {line.trim()}
                </span>
              ))}
          </h1>
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[52ch]">
            {t(subtitleKey)}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleCtaClick}
              className="inline-flex items-center justify-center min-h-[48px] px-7 bg-primary text-primary-foreground text-sm font-medium transition-colors hover:bg-accent"
            >
              {ctaText}
            </button>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center min-h-[48px] px-6 bg-secondary text-foreground text-sm font-medium transition-colors hover:bg-secondary/80"
            >
              {t("nav.packages")}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="relative aspect-[5/4] overflow-hidden bg-secondary">
            <img
              src={heroImage}
              alt="Open-plan living and dining room at Palace Emaar Beachfront furnished in warm Japandi style by Aziza Home"
              width={1280}
              height={1024}
              decoding="async"
              {...highPriorityImgProps}
              className="w-full h-full object-cover az-hero-drift"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
