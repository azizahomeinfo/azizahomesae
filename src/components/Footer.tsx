import logo from "@/assets/aziza-logo.png";
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, Clock, PinIcon } from "lucide-react";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next";
import { locationPages } from "@/data/locationPages";

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <>
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          {/* Brand Section - Full Width Top */}
          <div className="mb-12 pb-12 border-b border-primary-foreground/20">
            <div className="max-w-2xl">
              <img src={logo} alt="Aziza Home - Dubai Luxury Interior Design Furniture Packages Downtown Marina Business Bay Creek Harbour Turnkey Furnishing Solutions" className="h-28 mb-6 brightness-0 invert" />
              <p className="text-base opacity-90 leading-relaxed mb-6">
                We specialize in A-Z stylish furniture packages, offering a seamless and hassle-free way to furnish your space with elegance and efficiency.
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://www.instagram.com/azizahomeaes/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors"
                  aria-label="Follow Aziza Home on Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/109441186/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors"
                  aria-label="Connect with Aziza Home on LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/azizahome" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors"
                  aria-label="Like Aziza Home on Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://in.pinterest.com/azizahomes/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 flex items-center justify-center transition-colors"
                  aria-label="Follow Aziza Home on Pinterest"
                >
                  <PinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Information */}
            <div>
              <h3 className="font-semibold text-lg mb-5">Information</h3>
              <ul className="space-y-3 text-sm opacity-90">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Terms & Conditions</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Refund Policy</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Shipping Policy</a></li>
              </ul>
            </div>

            {/* Quick Link */}
            <div>
              <h3 className="font-semibold text-lg mb-5">{t('footer.quickLinks')}</h3>
              <ul className="space-y-3 text-sm opacity-90">
                <li><a href="/" className="hover:opacity-100 transition-opacity">Search</a></li>
                <li><a href="#about" className="hover:opacity-100 transition-opacity">{t('nav.about')}</a></li>
                <li><a href="#contact" className="hover:opacity-100 transition-opacity">{t('nav.contact')}</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Order Tracking</a></li>
              </ul>
            </div>

            {/* Blog */}
            <div>
              <h3 className="font-semibold text-lg mb-5">Resources</h3>
              <ul className="space-y-3 text-sm opacity-90">
                <li>
                  <a 
                    href="/blog" 
                    className="hover:opacity-100 transition-opacity"
                    aria-label="Read our interior design and property investment blog"
                  >
                    Design Insights & Tips
                  </a>
                </li>
                <li>
                  <a 
                    href="/portfolio" 
                    className="hover:opacity-100 transition-opacity"
                    aria-label="View our portfolio of completed interior design projects"
                  >
                    Project Gallery
                  </a>
                </li>
                <li>
                  <a 
                    href="/packages" 
                    className="hover:opacity-100 transition-opacity"
                    aria-label="Explore our furnishing packages for Dubai properties"
                  >
                    Furnishing Packages
                  </a>
                </li>
                <li>
                  <a 
                    href="/services" 
                    className="hover:opacity-100 transition-opacity"
                    aria-label="Discover our interior design and furnishing services"
                  >
                    Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="/investors-furnishing-dubai"
                    className="hover:opacity-100 transition-opacity"
                    aria-label="Dubai apartment furnishing packages for investors and landlords"
                  >
                    Investor Furnishing Packages
                  </a>
                </li>
                <li>
                  <a
                    href="/minimalist-apartment-furnishing-dubai"
                    className="hover:opacity-100 transition-opacity"
                  >
                    Minimalist Apartment Furnishing
                  </a>
                </li>
              </ul>
            </div>

            {/* Get In Touch */}
            <div>
              <h3 className="font-semibold text-lg mb-5">Get In Touch</h3>
              <ul className="space-y-3 text-sm opacity-90">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Dubai, UAE — serving all of Dubai</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a href="tel:+971559779635" className="hover:opacity-100 transition-opacity">+971 55 977 9635</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a href="mailto:info@azizahomes.com" className="hover:opacity-100 transition-opacity">info@azizahomes.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Areas We Serve — internal links to location & intent landing pages */}
          <div className="border-t border-primary-foreground/20 pt-10 mb-10">
            <h3 className="font-semibold text-lg mb-5">Areas We Serve in Dubai</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-3 text-sm opacity-90">
              {locationPages.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`/furnishing/${p.slug}`}
                    className="hover:opacity-100 transition-opacity"
                    aria-label={`Apartment furnishing in ${p.areaName}`}
                  >
                    {p.areaName.replace(" (JVC)", "")} Furnishing
                  </a>
                </li>
              ))}
              <li>
                <a href="/holiday-home-furnishing-dubai" className="hover:opacity-100 transition-opacity" aria-label="Holiday home and Airbnb furnishing in Dubai">
                  Holiday Home Furnishing
                </a>
              </li>
              <li>
                <a href="/villa-furnishing-dubai" className="hover:opacity-100 transition-opacity" aria-label="Villa furnishing in Dubai">
                  Villa Furnishing
                </a>
              </li>
            </ul>
          </div>

          <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm opacity-80">
            <p>© {new Date().getFullYear()} Aziza Home. {t('footer.rights')}</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/971559779635?text=Hi%20Aziza%20Home%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20furnishing%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] rounded-full flex items-center justify-center shadow-lg transition-colors group"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="w-8 h-8 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </>
  );
};

export default Footer;
