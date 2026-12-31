import { Link } from "react-router-dom";
import logo from "@/assets/aziza-wordmark.png";
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, Clock, PinIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BRAND_CONTACT, DUBAI_AREAS } from "@/data/brand";
import { whatsappUrl } from "@/lib/whatsapp";

interface FooterProps {
  /** Hide the floating WhatsApp FAB on mobile when a page renders its own sticky mobile CTA bar */
  hideMobileFab?: boolean;
}

const Footer = ({ hideMobileFab = false }: FooterProps) => {
  const { t } = useTranslation();

  return (
    <>
      <footer className="bg-primary text-primary-foreground py-20">
        <h2 className="sr-only">Aziza Home navigation, guides and Dubai service areas</h2>
        <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-16">
          {/* Top Brand Row */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <Link to="/" aria-label="Aziza Home homepage" className="inline-block">
                <img
                  src={logo}
                  alt="Aziza Home"
                  width={126}
                  height={60}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto brightness-0 invert"
                />
              </Link>
              <p className="text-base text-primary-foreground/90 leading-relaxed max-w-[44ch]">
                {t("footer.tagline", {
                  defaultValue:
                    "Turnkey apartment furnishing packages (AED 26,000-115,000) and custom villa projects across Dubai: design, sourcing, permits, installation and styling.",
                })}
              </p>
              <p className="text-sm text-primary-foreground/75 max-w-[48ch]">
                {t("footer.disambiguation", { defaultValue: BRAND_CONTACT.disambiguation })}
              </p>
              <div className="flex gap-3 pt-1">
                <a
                  href="https://www.instagram.com/azizahomeaes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center transition-colors"
                  aria-label="Follow Aziza Home on Instagram"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/company/109441186/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center transition-colors"
                  aria-label="Connect with Aziza Home on LinkedIn"
                >
                  <Linkedin className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/azizahome"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center transition-colors"
                  aria-label="Follow Aziza Home on Facebook"
                >
                  <Facebook className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://in.pinterest.com/azizahomes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center transition-colors"
                  aria-label="Follow Aziza Home on Pinterest"
                >
                  <PinIcon className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
              <div>
                <h3 className="font-heading font-semibold text-xl mb-4">
                  {t("footer.quickLinks", { defaultValue: "Quick Links" })}
                </h3>
                <ul className="space-y-2.5 text-sm text-primary-foreground/90">
                  <li>
                    <Link to="/packages" className="hover:underline underline-offset-4">
                      {t("nav.packages")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/portfolio" className="hover:underline underline-offset-4">
                      {t("nav.portfolio")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/portfolio/palace-emaar-beachfront"
                      className="hover:underline underline-offset-4"
                    >
                      {t("footer.caseStudyLink", { defaultValue: "Palace Emaar Beachfront" })}
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="hover:underline underline-offset-4">
                      {t("nav.services")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:underline underline-offset-4">
                      {t("nav.about")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:underline underline-offset-4">
                      {t("nav.contact")}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-xl mb-4">
                  {t("footer.guides", { defaultValue: "Guides" })}
                </h3>
                <ul className="space-y-2.5 text-sm text-primary-foreground/90">
                  <li>
                    <Link
                      to="/investors-furnishing-dubai"
                      className="hover:underline underline-offset-4"
                    >
                      {t("footer.guideLinks.investor", { defaultValue: "Investor Furnishing" })}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/holiday-home-furnishing-dubai"
                      className="hover:underline underline-offset-4"
                    >
                      {t("footer.guideLinks.holiday", {
                        defaultValue: "Holiday Home Furnishing",
                      })}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/villa-furnishing-dubai"
                      className="hover:underline underline-offset-4"
                    >
                      {t("footer.guideLinks.villa", { defaultValue: "Villa Furnishing" })}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/minimalist-apartment-furnishing-dubai"
                      className="hover:underline underline-offset-4"
                    >
                      {t("footer.guideLinks.minimalist", {
                        defaultValue: "Minimalist Furnishing",
                      })}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/turnkey-vs-interior-designer-dubai"
                      className="hover:underline underline-offset-4"
                    >
                      {t("footer.guideLinks.comparison", {
                        defaultValue: "Turnkey vs Interior Designer",
                      })}
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:underline underline-offset-4">
                      {t("footer.guideLinks.journal", { defaultValue: "Design Journal" })}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-xl mb-4">
                  {t("footer.studio", { defaultValue: "Studio" })}
                </h3>
                <ul className="space-y-3 text-sm text-primary-foreground/90">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      {t("footer.dubaiAll", { defaultValue: "Dubai, UAE (all communities)" })}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <a
                      href={BRAND_CONTACT.phoneHref}
                      dir="ltr"
                      className="hover:underline underline-offset-4"
                    >
                      {BRAND_CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <a
                      href={BRAND_CONTACT.emailHref}
                      dir="ltr"
                      className="hover:underline underline-offset-4"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t("footer.hoursShort", { defaultValue: "Mon - Fri, 9:00 AM - 6:00 PM" })}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Areas We Serve */}
          <div className="bg-primary-foreground/5 p-6 sm:p-8">
            <h3 className="font-heading font-semibold text-xl mb-4">
              {t("footer.areasHeading", { defaultValue: "Dubai communities we furnish" })}
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2.5 text-sm text-primary-foreground/90">
              {DUBAI_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/furnishing/${area.slug}`}
                    className="hover:underline underline-offset-4"
                    aria-label={`Apartment furnishing in ${area.name}`}
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Monumental close & copyright */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-primary-foreground/80">
            <p>
              &copy; {new Date().getFullYear()} Aziza Home. {t("footer.rights")}
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/blog/cost-to-furnish-apartment-dubai"
                className="hover:underline underline-offset-4"
              >
                {t("footer.priceGuide", { defaultValue: "2026 Price Guide" })}
              </Link>
              <Link to="/auth" rel="nofollow" className="hover:underline underline-offset-4">
                {t("footer.staffPortal", { defaultValue: "Staff portal" })}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Brand-matched Aziza Deep Olive WhatsApp button (offset clear of content edges; hidden on mobile when page has sticky bar) */}
      <a
        href={whatsappUrl("Hi Aziza Home, I would like to learn more about your furnishing packages.")}
        target="_blank"
        rel="noopener noreferrer"
        className={`${
          hideMobileFab ? "hidden md:flex" : "flex"
        } fixed bottom-5 end-5 z-40 w-11 h-11 bg-[#2B321F] hover:bg-[#1D2018] text-[#f6f5f2] rounded-full items-center justify-center ring-1 ring-background/40 transition-colors`}
        aria-label={t("footer.whatsappAria", {
          defaultValue: "Chat with Aziza Home on WhatsApp",
        })}
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </>
  );
};

export default Footer;
