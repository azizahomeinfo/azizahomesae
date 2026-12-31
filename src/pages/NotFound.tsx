import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-[100svh] flex flex-col bg-background">
      <Helmet>
        <title>Page Not Found - 404 | Aziza Home Dubai Interior Design</title>
        <meta
          name="description"
          content="The page you requested could not be found. Explore Aziza Home furnishing packages, portfolio and Dubai area guides."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <Navigation />

      <main id="main-content" className="flex-1 flex items-center justify-center pt-[72px] px-5">
        <div className="max-w-xl py-24 text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-heading font-semibold text-foreground">
            Page not found
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            The address you opened does not exist on Aziza Home. Explore our furnishing packages or return to the studio homepage.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-[46px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
            >
              Return home
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center min-h-[46px] px-6 bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              View packages
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
