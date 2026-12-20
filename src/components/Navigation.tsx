import { useState } from "react";
import { Menu, X, LogOut, LogIn } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/aziza-logo.png";
import { CartDrawer } from "./CartDrawer";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "./ui/button";
import { LanguageSwitcher } from "./LanguageSwitcher";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const isInvestorsLandingPage = location.pathname === "/investors-furnishing-dubai";

  const scrollToSection = (id: string) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const handleAuthClick = () => {
    if (user) {
      signOut();
    } else {
      navigate("/auth");
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="transition-smooth hover:opacity-70">
            <img src={logo} alt="Aziza Home Logo - Dubai Interior Design Furniture Packages Downtown Marina Business Bay" className="h-20 md:h-24" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/services" className="text-sm font-medium text-foreground hover:text-primary transition-smooth">
              {t('nav.services').toUpperCase()}
            </Link>
            <Link to="/portfolio" className="text-sm font-medium text-foreground hover:text-primary transition-smooth">
              {t('nav.portfolio').toUpperCase()}
            </Link>
            <Link to="/packages" className="text-sm font-medium text-foreground hover:text-primary transition-smooth">
              {t('nav.packages').toUpperCase()}
            </Link>
            <Link to="/investors-furnishing-dubai" className="text-sm font-medium text-primary hover:opacity-80 transition-smooth">
              INVESTORS
            </Link>
            <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-smooth">
              {t('nav.about').toUpperCase()}
            </Link>
            <Link to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-smooth">
              {t('nav.contact').toUpperCase()}
            </Link>
            <LanguageSwitcher />
            <CartDrawer />
            {!isInvestorsLandingPage && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleAuthClick}
                className="flex items-center gap-2"
              >
                {user ? (
                  <>
                    <LogOut size={16} />
                    Sign Out
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    Sign In
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button & Cart */}
          <div className="md:hidden flex items-center gap-2">
            <CartDrawer />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-foreground"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link to="/services" className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left" onClick={() => setIsMenuOpen(false)}>
              {t('nav.services').toUpperCase()}
            </Link>
            <Link to="/portfolio" className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left" onClick={() => setIsMenuOpen(false)}>
              {t('nav.portfolio').toUpperCase()}
            </Link>
            <Link to="/packages" className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left" onClick={() => setIsMenuOpen(false)}>
              {t('nav.packages').toUpperCase()}
            </Link>
            <Link to="/investors-furnishing-dubai" className="text-sm font-medium text-primary hover:opacity-80 transition-smooth text-left" onClick={() => setIsMenuOpen(false)}>
              INVESTORS
            </Link>
            <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left" onClick={() => setIsMenuOpen(false)}>
              {t('nav.about').toUpperCase()}
            </Link>
            <Link to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left" onClick={() => setIsMenuOpen(false)}>
              {t('nav.contact').toUpperCase()}
            </Link>
            <div className="pt-2">
              <LanguageSwitcher />
            </div>
            {!isInvestorsLandingPage && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleAuthClick}
                className="flex items-center gap-2 justify-start"
              >
                {user ? (
                  <>
                    <LogOut size={16} />
                    Sign Out
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    Sign In
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
