import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { homeFaqs } from "@/data/homeFaqs";

// The site-wide business markup. Page-specific markup stays on the page: each page's BreadcrumbNav
// emits the BreadcrumbList that matches its visible breadcrumbs (this component used to emit a second,
// disagreeing one), and area/intent pages carry their own Service and FAQPage.

// No aggregateRating: Google ignores self-declared ratings on a business's own
// LocalBusiness/Organization markup and treats unverifiable ones as spam. Reviews
// belong on the Google Business Profile.

const NOT_AZIZI =
  "Aziza Home is an independent interior design company and is not affiliated with the property developer Azizi Developments.";

const StructuredData = () => {
  const location = useLocation();
  const baseUrl = "https://www.azizahomes.com";
  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}#organization`,
    "name": "Aziza Home",
    "legalName": "Aziza Home Interior Design Services",
    "url": baseUrl,
    "logo": `${baseUrl}/aziza-logo.png`,
    "description": "Premium Japandi-style interior design and complete A-Z furnishing packages in Dubai. Transform your space with minimalist, timeless design.",
    "disambiguatingDescription": NOT_AZIZI,
    "foundingDate": "2022",
    "email": "info@azizahomes.com",
    "telephone": "+971-55-977-9635",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Dubai",
      "addressCountry": "AE"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+971-55-977-9635",
        "contactType": "Customer Service",
        "email": "info@azizahomes.com",
        "areaServed": ["AE"],
        "availableLanguage": ["English", "Arabic", "Chinese", "German", "French", "Italian", "Russian"]
      }
    ],
    "sameAs": [
      "https://www.instagram.com/azizahomeaes",
      "https://www.facebook.com/azizahome",
      "https://www.linkedin.com/company/109441186/",
      "https://in.pinterest.com/azizahomes/"
    ]
  };

  // LocalBusiness Schema for SEO
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}#localbusiness`,
    "name": "Aziza Home",
    "image": `${baseUrl}/hero-image-new.jpg`,
    "description": "Premium interior design and turnkey furnishing packages in Dubai. Specializing in holiday homes, expat relocations, and investor properties.",
    "disambiguatingDescription": NOT_AZIZI,
    "parentOrganization": { "@id": `${baseUrl}#organization` },
    "url": baseUrl,
    "telephone": "+971-55-977-9635",
    "email": "info@azizahomes.com",
    "priceRange": "AED 26,000-115,000",
    "currenciesAccepted": "AED, USD, EUR",
    "paymentAccepted": "Cash, Credit Card, Bank Transfer",
    // Service-area business: no public street address (matches the Google
    // Business Profile, which shows only the area served).
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Dubai",
      "addressCountry": "AE"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Dubai",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "AE"
        }
      },
      {
        "@type": "Country",
        "name": "United Arab Emirates"
      }
    ],
    "serviceType": [
      "Interior Design Dubai",
      "Turnkey Furnishing Package Dubai",
      "Furniture Package Dubai",
      "Investor Apartment Furnishing",
      "Expat Relocation Services Dubai",
      "Holiday Home Furnishing Dubai",
      "Home Staging Dubai"
    ],
    "sameAs": [
      "https://www.instagram.com/azizahomeaes",
      "https://www.facebook.com/azizahome",
      "https://www.linkedin.com/company/109441186/",
      "https://in.pinterest.com/azizahomes/"
    ]
  };

  // Comprehensive Service Schemas
  const servicesSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${baseUrl}#service-turnkey`,
      "name": "Turnkey Furnishing Package Dubai",
      "provider": {
        "@type": "Organization",
        "@id": `${baseUrl}#organization`,
        "name": "Aziza Home"
      },
      "serviceType": "Interior Design and Furnishing",
      "description": "Complete A-Z turnkey furnishing packages for Dubai apartments. Move-in ready furniture solutions including design consultation, furniture selection, production, delivery, and installation. Perfect for investor properties, holiday homes, and expat relocations.",
      "areaServed": [
        {
          "@type": "City",
          "name": "Dubai Marina",
          "address": { "@type": "PostalAddress", "addressCountry": "AE" }
        },
        {
          "@type": "City",
          "name": "Downtown Dubai",
          "address": { "@type": "PostalAddress", "addressCountry": "AE" }
        },
        {
          "@type": "City",
          "name": "Business Bay",
          "address": { "@type": "PostalAddress", "addressCountry": "AE" }
        },
        {
          "@type": "City",
          "name": "Dubai Harbour",
          "address": { "@type": "PostalAddress", "addressCountry": "AE" }
        },
        {
          "@type": "City",
          "name": "JLT Dubai",
          "address": { "@type": "PostalAddress", "addressCountry": "AE" }
        }
      ],
      "offers": {
        "@type": "AggregateOffer",
        "availability": "https://schema.org/InStock",
        "lowPrice": 26000,
        "highPrice": 115000,
        "priceCurrency": "AED"
      },
      "category": "Turnkey Furnishing Package",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Furnishing Packages",
        // The three tiers actually sold, priced from a studio (PACKAGE_PRICES / /packages). Rooms are
        // not sold one at a time, so the old "Living Room" and "Bedroom" offers are gone.
        "itemListElement": [
          {
            "@type": "Offer",
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 26000,
              "priceCurrency": "AED",
              "valueAddedTaxIncluded": false
            },
            "itemOffered": {
              "@type": "Service",
              "name": "Essential Package",
              "description": "Complete furniture, soft furnishings, lighting and styling for a whole apartment; no feature wall. From AED 26,000 for a studio, excluding VAT and appliances."
            }
          },
          {
            "@type": "Offer",
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 30500,
              "priceCurrency": "AED",
              "valueAddedTaxIncluded": false
            },
            "itemOffered": {
              "@type": "Service",
              "name": "Premium Package",
              "description": "Everything in Essential plus a designed feature wall in the living area. From AED 30,500 for a studio, excluding VAT and appliances."
            }
          },
          {
            "@type": "Offer",
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 52500,
              "priceCurrency": "AED",
              "valueAddedTaxIncluded": false
            },
            "itemOffered": {
              "@type": "Service",
              "name": "Luxury Package",
              "description": "Upgraded feature walls in the living room and bedroom, richer materials and styling. From AED 52,500 for a studio, excluding VAT and appliances."
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${baseUrl}#service-holiday-home`,
      "name": "Holiday Home Furnishing Dubai",
      "provider": {
        "@type": "Organization",
        "@id": `${baseUrl}#organization`,
        "name": "Aziza Home"
      },
      "serviceType": "Holiday Home Interior Design",
      "description": "Transform your Dubai holiday home into a premium vacation rental. Complete furnishing packages designed to maximize guest appeal and rental income with stylish Japandi-inspired interiors.",
      "areaServed": {
        "@type": "City",
        "name": "Dubai",
        "address": { "@type": "PostalAddress", "addressCountry": "AE" }
      },
      "offers": {
        "@type": "AggregateOffer",
        "availability": "https://schema.org/InStock",
        "lowPrice": 26000,
        "highPrice": 115000,
        "priceCurrency": "AED"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${baseUrl}#service-expat`,
      "name": "Expat Relocation Services Dubai",
      "provider": {
        "@type": "Organization",
        "@id": `${baseUrl}#organization`,
        "name": "Aziza Home"
      },
      "serviceType": "Relocation and Furnishing Service",
      "description": "Hassle-free apartment furnishing for expats relocating to Dubai. We handle everything from furniture selection to installation, making your move stress-free with rent-ready, move-in ready solutions.",
      "areaServed": {
        "@type": "City",
        "name": "Dubai",
        "address": { "@type": "PostalAddress", "addressCountry": "AE" }
      },
      "offers": {
        "@type": "AggregateOffer",
        "availability": "https://schema.org/InStock",
        "lowPrice": 26000,
        "highPrice": 115000,
        "priceCurrency": "AED"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${baseUrl}#service-investor`,
      "name": "Investor Property Furnishing Dubai",
      "provider": {
        "@type": "Organization",
        "@id": `${baseUrl}#organization`,
        "name": "Aziza Home"
      },
      "serviceType": "Property Investment Furnishing",
      "description": "Remote property furnishing services for Dubai investors. Increase rental value and ROI with professionally furnished apartments. Complete turnkey solutions for investment properties in premium Dubai locations.",
      "areaServed": {
        "@type": "City",
        "name": "Dubai",
        "address": { "@type": "PostalAddress", "addressCountry": "AE" }
      },
      "offers": {
        "@type": "AggregateOffer",
        "availability": "https://schema.org/InStock",
        "lowPrice": 26000,
        "highPrice": 115000,
        "priceCurrency": "AED"
      },
      "additionalType": "Investment Property Service"
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${baseUrl}#service-interior-design`,
      "name": "Interior Design Services Dubai",
      "provider": {
        "@type": "Organization",
        "@id": `${baseUrl}#organization`,
        "name": "Aziza Home"
      },
      "serviceType": "Interior Design",
      "description": "Bespoke interior design services featuring Japandi style - a harmonious blend of Japanese minimalism and Scandinavian functionality. Custom design solutions for residential properties in Dubai.",
      "areaServed": {
        "@type": "City",
        "name": "Dubai",
        "address": { "@type": "PostalAddress", "addressCountry": "AE" }
      },
      "offers": {
        "@type": "AggregateOffer",
        "availability": "https://schema.org/InStock",
        "lowPrice": 26000,
        "highPrice": 115000,
        "priceCurrency": "AED"
      }
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": homeFaqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      {/* The company's service list (with the tier offer catalog) belongs to the homepage, /services and
          /packages. Area, intent and investor pages describe their own Service, and repeating all five
          on every page made each page claim the same offers. */}
      {["/", "/services", "/packages"].includes(location.pathname) &&
        servicesSchemas.map((schema, index) => (
          <script key={`service-${index}`} type="application/ld+json">
            {JSON.stringify(schema)}
          </script>
        ))}
      {/* The homepage FAQ belongs to the homepage only (HomeFaq shows the same list). Other pages carry
          their own FAQ, and two FAQPage blocks on one page confuse search engines. */}
      {location.pathname === "/" && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </Helmet>
  );
};

export default StructuredData;
