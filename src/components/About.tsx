import { useState } from "react";
import { Link } from "react-router-dom";
import { Play, ArrowRight } from "lucide-react";
import walkthroughPoster from "@/assets/case-palace-emaar-beachfront-5.webp";
import { BRAND_CONTACT } from "@/data/brand";
import Reveal from "@/components/Reveal";

const YOUTUBE_VIDEO_ID = "BnkV-TlYDJQ";

const STUDIO_FACTS = [
  { value: "2022", label: "Founded in Dubai by Veronica Xu" },
  { value: "7-20 days", label: "Typical turnaround from confirmation and building access" },
  { value: "7 themes", label: "Curated palettes across Essential, Premium and Luxury tiers" },
  { value: "100% remote", label: "Permits, service elevators, delivery and styling handled on site" },
];

const About = () => {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-secondary"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial narrative */}
          <Reveal className="lg:col-span-6 space-y-6">
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              One team from bare handover to keys back
            </h2>
            <div className="space-y-4 text-base text-foreground/90 leading-relaxed max-w-[56ch]">
              <p>
                Aziza Home pairs the calm restraint of Japanese craft with Scandinavian function to furnish apartments and villas across Dubai. Clients approve one design direction, one room-by-room item list and one fixed price before a single piece is ordered.
              </p>
              <p>
                Most of our clients live overseas. Our Dubai studio coordinates directly with building management for delivery permits and service-elevator bookings, oversees installation and wall treatments, and hands over the unit photo-ready for tenants, holiday-home operators or your own move-in.
              </p>
              <p className="text-sm text-muted-foreground">
                {BRAND_CONTACT.disambiguation}
              </p>
            </div>
            <div className="flex flex-wrap gap-6 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
              >
                <span>Meet founder Veronica Xu and the studio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                <span>Explore our services</span>
              </Link>
            </div>
          </Reveal>

          {/* Zero-CLS click-to-load studio walkthrough facade (zero iframe/JS until clicked) */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden bg-background">
              {!videoOpen ? (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play Aziza Home completed apartment walkthrough film"
                  className="group relative w-full h-full block text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <img
                    src={walkthroughPoster}
                    alt="Completed floating walnut media wall and living room walkthrough by Aziza Home"
                    width={1280}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#1e1c1a]/25 group-hover:bg-[#1e1c1a]/35 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Play className="w-7 h-7 ms-0.5" fill="currentColor" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute bottom-4 start-4 bg-background/95 text-foreground px-4 py-2 text-sm font-medium">
                    Watch completed handover film
                  </span>
                </button>
              ) : (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                  title="Aziza Home completed apartment walkthrough"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </Reveal>
        </div>

        {/* Verified factual architectural ledger (unboxed editorial columns) */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4">
          {STUDIO_FACTS.map((fact, idx) => (
            <Reveal
              key={fact.value}
              delay={idx * 60}
              className="space-y-2"
            >
              <dt className="text-4xl md:text-5xl font-heading font-semibold text-primary tabular-nums leading-none">
                {fact.value}
              </dt>
              <dd className="text-sm text-foreground/90 leading-relaxed max-w-[26ch]">
                {fact.label}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
