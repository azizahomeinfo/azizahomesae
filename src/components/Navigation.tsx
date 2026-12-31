import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/aziza-wordmark.png";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { whatsappUrl } from "@/lib/whatsapp";

interface NavigationProps {
  /** Optional transparent-over-hero mode used on full-bleed editorial covers */
  overHero?: boolean;
}

const Navigation = ({ overHero = false }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const inverted = overHero && !scrolled && !isMenuOpen;

  const navItems = [
    { to: "/packages", label: t("nav.packages") },
    { to: "/portfolio", label: t("nav.portfolio") },
    { to: "/services", label: t("nav.services") },
    { to: "/investors-furnishing-dubai", label: t("nav.investors", { defaultValue: "Investors" }) },
    { to: "/about", label: t("nav.about") },
  ];

  const isActive = (to: string) =>
    location.pathname === to || (to !== "/" && location.pathname.startsWith(`${to}/`));

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        inverted
          ? "bg-transparent text-white"
          : scrolled
            ? "bg-secondary text-foreground"
            : "bg-background text-foreground"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-4 focus:z-[60] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        {t("nav.skipToContent", { defaultValue: "Skip to content" })}
      </a>

      <nav aria-label="Primary" className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center min-h-[44px] shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Aziza Home homepage"
          >
            <img
              src={logo}
              alt="Aziza Home"
              width={84}
              height={40}
              decoding="async"
              className={`h-9 w-auto object-contain transition-opacity ${
                inverted ? "brightness-0 invert" : ""
              }`}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? "page" : undefined}
                className={`text-sm font-medium transition-colors py-1 ${
                  inverted
                    ? isActive(item.to)
                      ? "text-white underline underline-offset-8 decoration-2"
                      : "text-white/90 hover:text-white"
                    : isActive(item.to)
                      ? "text-primary underline underline-offset-8 decoration-2"
                      : "text-foreground hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher inverted={inverted} />
            <Link
              to="/contact"
              className={`inline-flex items-center justify-center min-h-[42px] px-5 text-sm font-medium transition-colors ${
                inverted
                  ? "bg-white text-[#1e1c1a] hover:bg-white/90"
                  : "bg-primary text-primary-foreground hover:bg-accent"
              }`}
            >
              {t("nav.contact")}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <LanguageSwitcher inverted={inverted} />
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] ${
                inverted ? "text-white" : "text-foreground"
              }`}
              aria-label={
                isMenuOpen
                  ? t("nav.closeMenu", { defaultValue: "Close menu" })
                  : t("nav.openMenu", { defaultValue: "Open menu" })
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div id="mobile-nav-drawer" className="lg:hidden pb-6 pt-3 bg-background text-foreground">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center min-h-[44px] px-2 text-base font-medium transition-colors ${
                    isActive(item.to) ? "text-primary bg-secondary" : "text-foreground hover:bg-secondary/60"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/blog"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center min-h-[44px] px-2 text-base font-medium text-foreground hover:bg-secondary/60"
              >
                {t("nav.blog")}
              </Link>
              <div className="grid grid-cols-2 gap-3 pt-4">
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center justify-center min-h-[46px] px-4 bg-primary text-primary-foreground text-sm font-medium"
                >
                  {t("nav.contact")}
                </Link>
                <a
                  href={whatsappUrl("Hi Aziza Home, I would like to discuss furnishing my Dubai property.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[46px] px-4 bg-secondary text-foreground text-sm font-medium"
                >
                  {t("nav.whatsapp", { defaultValue: "WhatsApp" })}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
