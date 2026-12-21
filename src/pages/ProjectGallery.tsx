import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { Card } from "@/components/ui/card";
import portfolio1 from "@/assets/portfolio-1.webp";
import portfolio12 from "@/assets/portfolio-1-2.webp";
import portfolio13New from "@/assets/portfolio-1-3.webp";
import portfolio192 from "@/assets/portfolio-19-2.webp";
import portfolio2 from "@/assets/portfolio-2.webp";
import portfolio3 from "@/assets/portfolio-3.webp";
import portfolio4 from "@/assets/portfolio-4.webp";
import portfolio5 from "@/assets/portfolio-5.webp";
import portfolio6 from "@/assets/portfolio-6.webp";
import portfolio7 from "@/assets/portfolio-7.webp";
import portfolio8 from "@/assets/portfolio-8.webp";
import portfolio9 from "@/assets/portfolio-9.webp";
import portfolio10 from "@/assets/portfolio-10.webp";
import portfolio11 from "@/assets/portfolio-11.webp";
import portfolio13 from "@/assets/portfolio-13.webp";
import portfolio14 from "@/assets/portfolio-14.webp";
import portfolio15 from "@/assets/portfolio-15.webp";
import portfolio16 from "@/assets/portfolio-16.webp";
import portfolio17 from "@/assets/portfolio-17.webp";
import portfolio18 from "@/assets/portfolio-18.webp";
import portfolio19 from "@/assets/portfolio-19.webp";
import portfolio20 from "@/assets/portfolio-20.webp";
import portfolio21 from "@/assets/portfolio-21.webp";
import portfolioMr089 from "@/assets/portfolio-mr089.webp";
import portfolioMr076 from "@/assets/portfolio-mr076.webp";
import portfolio22 from "@/assets/portfolio-22.webp";
import portfolio23 from "@/assets/portfolio-23.webp";

const ProjectGallery = () => {
  const { t } = useTranslation();
  
  const portfolio = [
    {
      id: 1,
      title: "Palace Emaar Beachfront",
      description: "A serene two-bedroom apartment at Palace Emaar Beachfront, designed in a classic yet minimalist style that blends warmth and sophistication. Soft neutral tones, walnut finishes, and sculptural furniture create a calm, refined atmosphere, while natural light and clean lines highlight the spacious layout and marina views — reflecting timeless coastal elegance with a modern Dubai touch.",
      images: [
        portfolio13New,
        portfolio192,
        portfolio10,
        portfolio13,
        portfolio14,
        portfolio18,
        portfolio11,
        portfolio16,
        portfolio20,
        portfolio17,
        portfolio15,
        portfolio12,
        portfolio21,
        portfolioMr089,
        portfolioMr076,
        portfolio22,
        portfolio23,
        portfolio1,
        portfolio2,
        portfolio3,
        portfolio4,
        portfolio5,
        portfolio6,
        portfolio7,
        portfolio8,
        portfolio9,
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <MultilingualSEO 
        title={t('pages:portfolio.title')}
        description={t('pages:portfolio.description')}
        keywords={t('pages:portfolio.keywords')}
        path="/portfolio"
        image="https://www.azizahomes.com/portfolio-1-3.jpg"
      />
      <StructuredData />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <BreadcrumbNav items={[{ label: "Portfolio" }]} />
          <h1 className="font-heading text-5xl md:text-6xl text-center mb-6">
            PORTFOLIO
          </h1>
          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover our carefully curated collection of interior design portfolio
          </p>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {portfolio.map((project) => (
            <div key={project.id} className="mb-24">
              {/* Project Header */}
              <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
                <div>
                  <h2 className="font-heading text-4xl md:text-5xl mb-6">
                    {project.title}
                  </h2>
                  <p className="text-lg leading-relaxed text-foreground/80">
                    {project.description}
                  </p>
                  {/* The case study was reachable only from the sitemap: nothing on the site linked to it. */}
                  <Link
                    to="/portfolio/palace-emaar-beachfront"
                    className="inline-block mt-6 font-semibold underline underline-offset-4 hover:opacity-80"
                  >
                    Read the Palace Emaar Beachfront case study
                  </Link>
                </div>
                <div>
                  <img 
                    src={project.images[0]} 
                    alt="Palace Emaar Beachfront 2 Bedroom Apartment Furnishing Package Dubai Marina Japandi Interior Design Luxury Furniture Downtown"
                    loading="lazy"
                    className="w-full h-[500px] object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>

              {/* Secondary Images */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <img 
                    src={project.images[1]} 
                    alt="Palace Emaar Beachfront Dining Room Design 2 Bedroom Apartment Furnishing Dubai Marina Downtown Japandi Style"
                    loading="lazy"
                    className="w-full h-[400px] object-cover transition-smooth hover:scale-110"
                  />
                </div>
                <div className="space-y-6">
                  <p className="text-lg leading-relaxed text-foreground/80">
                    Aziza Home provides complete turnkey furnishing and interior design solutions for apartments, villas, and holiday homes across Dubai. From concept to handover, we handle everything — including design, furniture sourcing, custom joinery, décor styling, logistics, and installation — delivering beautifully coordinated spaces, typically in 7–20 days depending on package and layout. Our mission is to make premium design effortless, offering clients cohesive, high-quality interiors that enhance comfort, value, and rental appeal.
                  </p>
                  <h3 className="font-heading text-2xl">The Project</h3>
                </div>
              </div>

              {/* Image Grid - 3 columns */}
              <div className="grid md:grid-cols-3 gap-6">
                {project.images.slice(2).map((image, idx) => (
                  <div key={idx} className="overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={image} 
                      alt={`Palace Emaar Beachfront ${idx === 0 ? 'Living Room' : idx === 1 ? 'Bedroom' : idx === 2 ? 'Dining Area' : idx === 3 ? 'TV Media Wall' : idx === 4 ? 'Kitchen' : 'Interior Detail'} 2 Bedroom Apartment Furnishing Dubai Marina Downtown Japandi Style Package`}
                      loading="lazy"
                      className="w-full h-[300px] object-cover transition-smooth hover:scale-110 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Add More Portfolio CTA */}
          <Card className="p-12 text-center bg-card/50 backdrop-blur">
            <h3 className="font-heading text-3xl mb-4">More Portfolio Coming Soon</h3>
            <p className="text-lg text-muted-foreground">
              We're constantly working on new exciting portfolio pieces. Check back soon for more inspiration.
            </p>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectGallery;
