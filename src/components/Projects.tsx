import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.webp";
import diningNew from "@/assets/dining-new.webp";
import portfolio18 from "@/assets/portfolio-18.webp";
import bedroomNew from "@/assets/bedroom-new.webp";
import Reveal from "@/components/Reveal";

const rooms = [
  {
    id: "living",
    title: "Open-plan coastal living",
    room: "Living room, Palace Emaar Beachfront",
    image: portfolio1,
    width: 1600,
    height: 1280,
    description:
      "Ivory boucle seating, walnut millwork and open sea sightlines across Dubai Harbour.",
  },
  {
    id: "dining",
    title: "Sculptural walnut dining",
    room: "Dining corner, Luxury tier",
    image: diningNew,
    width: 960,
    height: 1280,
    description:
      "Round veined marble set on a conical walnut base with upholstered keyhole chairs.",
  },
  {
    id: "media",
    title: "Fluted architectural media wall",
    room: "Feature wall, Premium and Luxury",
    image: portfolio18,
    width: 1280,
    height: 1920,
    description:
      "Recessed joinery, floating timber console and warm integrated shelving lighting.",
  },
  {
    id: "bedroom",
    title: "Arched plaster bedroom sanctuary",
    room: "Primary suite, Palace Emaar Beachfront",
    image: bedroomNew,
    width: 960,
    height: 1280,
    description:
      "Full-height curved plaster relief framed by walnut piers, warm sconces and linen bedding.",
  },
];

const Projects = () => {
  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 bg-secondary"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <Reveal className="lg:col-span-7 space-y-4">
            <h2
              id="portfolio-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              Completed Dubai interiors
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5 flex flex-col gap-4">
            <p className="text-base text-foreground/90 leading-relaxed max-w-[50ch]">
              Photographed in real Dubai handovers. Every room is delivered complete with furniture, curtains, lighting, rugs and styling.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link
                to="/portfolio/palace-emaar-beachfront"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
              >
                <span>Read the Emaar Beachfront case study</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                <span>Full gallery</span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Architectural Plate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Primary wide plate */}
          <Reveal as="article" className="md:col-span-7 group">
            <Link to="/portfolio/palace-emaar-beachfront" className="block space-y-4">
              <div className="relative overflow-hidden bg-background aspect-[5/4] md:aspect-auto md:h-[500px]">
                <img
                  src={rooms[0].image}
                  alt={`${rooms[0].title} - ${rooms[0].description}`}
                  width={rooms[0].width}
                  height={rooms[0].height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
                  {rooms[0].title}
                </h3>
                <p className="text-sm font-medium text-primary">{rooms[0].room}</p>
                <p className="text-base text-foreground/85 max-w-[54ch]">
                  {rooms[0].description}
                </p>
              </div>
            </Link>
          </Reveal>

          {/* Secondary tall portrait plate */}
          <Reveal as="article" delay={90} className="md:col-span-5 group">
            <Link to="/portfolio" className="block space-y-4">
              <div className="relative overflow-hidden bg-background aspect-[4/5] md:aspect-auto md:h-[500px]">
                <img
                  src={rooms[1].image}
                  alt={`${rooms[1].title} - ${rooms[1].description}`}
                  width={rooms[1].width}
                  height={rooms[1].height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
                  {rooms[1].title}
                </h3>
                <p className="text-sm font-medium text-primary">{rooms[1].room}</p>
                <p className="text-base text-foreground/85 max-w-[44ch]">
                  {rooms[1].description}
                </p>
              </div>
            </Link>
          </Reveal>

          {/* Bottom row reversed rhythm: 5 cols + 7 cols */}
          <Reveal as="article" delay={60} className="md:col-span-5 group">
            <Link to="/portfolio" className="block space-y-4">
              <div className="relative overflow-hidden bg-background aspect-[4/5] md:aspect-auto md:h-[480px]">
                <img
                  src={rooms[2].image}
                  alt={`${rooms[2].title} - ${rooms[2].description}`}
                  width={rooms[2].width}
                  height={rooms[2].height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
                  {rooms[2].title}
                </h3>
                <p className="text-sm font-medium text-primary">{rooms[2].room}</p>
                <p className="text-base text-foreground/85 max-w-[44ch]">
                  {rooms[2].description}
                </p>
              </div>
            </Link>
          </Reveal>

          <Reveal as="article" delay={140} className="md:col-span-7 group">
            <Link to="/portfolio/palace-emaar-beachfront" className="block space-y-4">
              <div className="relative overflow-hidden bg-background aspect-[5/4] md:aspect-auto md:h-[480px]">
                <img
                  src={rooms[3].image}
                  alt={`${rooms[3].title} - ${rooms[3].description}`}
                  width={rooms[3].width}
                  height={rooms[3].height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
                  {rooms[3].title}
                </h3>
                <p className="text-sm font-medium text-primary">{rooms[3].room}</p>
                <p className="text-base text-foreground/85 max-w-[54ch]">
                  {rooms[3].description}
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Projects;
