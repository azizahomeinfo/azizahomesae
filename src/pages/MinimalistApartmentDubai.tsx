import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { Helmet } from "react-helmet-async";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { loadSupabase } from "@/lib/supabase-lazy";
import SpamTrap, { isTrapped, TRAPPED_MESSAGE } from "@/components/SpamTrap";
import { BRAND_CONTACT } from "@/data/brand";
import { highPriorityImgProps, whatsappUrl } from "@/lib/whatsapp";
import hero from "@/assets/case-palace-emaar-beachfront-3.webp";
import g1 from "@/assets/portfolio-1.webp";
import g2 from "@/assets/package-3.webp";
import g3 from "@/assets/portfolio-10.webp";
import g4 from "@/assets/portfolio-19.webp";
import g5 from "@/assets/portfolio-15.webp";
import g6 from "@/assets/portfolio-18.webp";

const PATH = "/minimalist-apartment-furnishing-dubai";
const TITLE = "Minimalist Apartment Furnishing Dubai | Aziza Home";
const DESCRIPTION =
  "Turnkey minimalist and Japandi apartment furnishing in Dubai from AED 26,000. Calm interiors with full design, tower permits, delivery and installation in 7-20 days.";
const KEYWORDS =
  "minimalist apartment furnishing dubai, minimalist interior design dubai, turnkey furnishing dubai, japandi dubai, apartment furnishing packages";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const HIGHLIGHTS = [
  {
    title: "Studio & 1BR Minimalist",
    desc: "Low-profile seating, pale oak and warm neutrals tailored to compact Dubai layouts.",
    points: ["Complete apartment furniture", "Soft textiles and layered lighting", "Permits, delivery and styling"],
  },
  {
    title: "2BR Architectural Minimal",
    desc: "Quiet architectural calm anchored by a designed living-area feature wall and tactile linen.",
    points: ["Living-area feature wall", "Oak, travertine and linen palette", "Full installation and handover"],
    featured: true,
  },
  {
    title: "Luxury Minimal Residence",
    desc: "Upgraded millwork across living room and bedrooms with sculptural lighting and curated art.",
    points: ["Living & bedroom feature walls", "Custom walnut and stone finishes", "Gallery-grade styling"],
  },
];

const GALLERY = [
  { src: g1, width: 1600, height: 1280, alt: "Minimalist Dubai apartment living and dining room with warm neutral palette" },
  { src: g2, width: 1290, height: 895, alt: "Minimalist Dubai apartment bedroom with pale timber headboard" },
  { src: g3, width: 998, height: 1280, alt: "Compact minimalist Dubai lounge with clean architectural sightlines" },
  { src: g4, width: 1600, height: 1280, alt: "Japandi-inspired minimalist Dubai apartment lounge" },
  { src: g5, width: 1600, height: 1142, alt: "Arched plaster bedroom suite with warm minimalism in Dubai Harbour" },
  { src: g6, width: 1280, height: 1920, alt: "Minimalist slatted media wall with concealed lighting" },
];

const FAQS = [
  {
    q: "How long does a minimalist furnishing project take in Dubai?",
    a: "Standard apartments complete in 7-20 days from confirmation and building access, depending on package tier and unit layout.",
  },
  {
    q: "What is included in a minimalist furnishing package?",
    a: "Everything needed for a ready apartment: furniture, rugs, curtains, lighting, decor, building permits, delivery, assembly and styling. 5% VAT and appliances are quoted separately.",
  },
  {
    q: "Can Aziza Home work around pieces I already own?",
    a: "Yes. For custom briefs we can integrate select existing furniture and keep the rest of the apartment cohesive around a warm minimalist palette.",
  },
  {
    q: "Do minimalist interiors perform well for holiday homes and rentals?",
    a: "Yes. Uncluttered rooms with warm oak, stone and natural textiles photograph cleanly on rental portals and appeal broadly across international tenant profiles.",
  },
  {
    q: "What does minimalist apartment furnishing cost in Dubai?",
    a: "Packages start from AED 26,000 for a studio, AED 34,500 for a 1-bedroom, AED 46,000 for a 2-bedroom and AED 60,500 for a 3-bedroom in the Essential tier, up to AED 115,000 for a 3-bedroom Luxury residence.",
  },
];

const MinimalistApartmentDubai = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (isTrapped(form)) {
      toast.error(TRAPPED_MESSAGE);
      return;
    }
    setIsSubmitting(true);
    try {
      const fd = new FormData(form);
      const name = String(fd.get("name") ?? "").trim();
      const email = String(fd.get("email") ?? "").trim();
      const phone = String(fd.get("phone") ?? "").trim();
      const rawMessage = String(fd.get("message") ?? "").trim();

      if (!name || name.length > 100) {
        toast.error("Please enter your name.");
        return;
      }
      if (!EMAIL_RE.test(email) || email.length > 255) {
        toast.error("Please enter a valid email address.");
        return;
      }
      if (!rawMessage || rawMessage.length > 1900) {
        toast.error("Please describe your apartment and timeline.");
        return;
      }

      const payload = {
        name,
        email,
        phone: phone || undefined,
        message: `[Minimalist Apartment Furnishing Dubai] ${rawMessage}`,
      };

      const supabase = await loadSupabase();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { error } = await supabase.from("contact_messages").insert({
        user_id: user?.id || null,
        name: payload.name,
        email: payload.email,
        phone: payload.phone || null,
        message: payload.message,
      });
      if (error) throw error;

      try {
        await supabase.functions.invoke("send-form-notification", {
          body: {
            formType: "contact",
            data: payload,
            recipientEmail: BRAND_CONTACT.email,
          },
        });
      } catch {
        // non-blocking email notification
      }
      toast.success("Thank you. We will send your minimalist furnishing quote shortly.");
      form.reset();
    } catch {
      toast.error("Could not send your request. Please message us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO title={TITLE} description={DESCRIPTION} keywords={KEYWORDS} path={PATH} />
      <StructuredData />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Split Cover */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-8">
            <BreadcrumbNav items={[{ label: "Minimalist Apartment Furnishing Dubai" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  Minimalist apartment furnishing in Dubai
                </h1>
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[50ch]">
                  Calm Japandi and minimalist interiors built from natural timber, stone and linen. Fixed-scope packages from AED 26,000, delivered and styled in 7-20 days.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#quote"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors"
                  >
                    <span>Request free quote</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </a>
                  <a
                    href={whatsappUrl("Hi Aziza Home, I am interested in minimalist apartment furnishing in Dubai.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-secondary text-foreground text-sm font-medium hover:bg-secondary/75 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <img
                    src={hero}
                    alt="Minimalist Dubai apartment living space with boucle seating and fluted wall"
                    width={1280}
                    height={1024}
                    decoding="async"
                    {...highPriorityImgProps}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Curated Paths */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Three minimalist furnishing tiers
              </h2>
              <Link to="/packages" className="inline-flex items-center min-h-[44px] text-sm font-medium text-primary underline underline-offset-4">
                See full AED pricing matrix
              </Link>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
              {HIGHLIGHTS.map((h) => (
                <article
                  key={h.title}
                  className={`p-7 space-y-4 ${
                    h.featured ? "bg-primary text-primary-foreground" : "bg-background text-foreground"
                  }`}
                >
                  <h3 className="text-2xl font-heading font-semibold">{h.title}</h3>
                  <p className={`text-base leading-relaxed ${h.featured ? "text-primary-foreground/90" : "text-foreground/90"}`}>
                    {h.desc}
                  </p>
                  <ul className="space-y-2.5 text-sm pt-2">
                    {h.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${h.featured ? "text-primary-foreground" : "text-primary"}`}
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
              Delivered minimalist Dubai interiors
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY.map((img) => (
                <div key={img.src} className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Frequently asked questions
              </h2>
            </div>
            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="w-full space-y-3">
                {FAQS.map((f, i) => (
                  <AccordionItem key={f.q} value={`item-${i}`} className="border-0 bg-background px-6">
                    <AccordionTrigger className="text-start text-base md:text-lg font-medium text-foreground py-5 hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-5 max-w-[60ch]">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Inline Accessible Quote Form */}
        <section id="quote" className="py-16 md:py-24 bg-background">
          <div className="mx-auto max-w-[760px] px-5 sm:px-8 space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
                Request your minimalist furnishing quote
              </h2>
              <p className="text-base text-foreground/85">
                Share your building, unit size and target move-in or listing date.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="relative space-y-5 bg-secondary p-6 sm:p-10">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="min-name" className="block text-sm font-medium text-foreground">
                    Your name
                  </label>
                  <Input id="min-name" name="name" required maxLength={100} placeholder="Full name" className="h-11 rounded-none bg-background" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="min-email" className="block text-sm font-medium text-foreground">
                    Email address
                  </label>
                  <Input id="min-email" name="email" type="email" required maxLength={255} placeholder="name@example.com" className="h-11 rounded-none bg-background" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="min-phone" className="block text-sm font-medium text-foreground">
                  WhatsApp or phone (optional)
                </label>
                <Input id="min-phone" name="phone" type="tel" dir="ltr" maxLength={20} placeholder="+971 50 000 0000" className="h-11 rounded-none bg-background rtl:text-right" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="min-msg" className="block text-sm font-medium text-foreground">
                  Apartment size, location and timeline
                </label>
                <Textarea
                  id="min-msg"
                  name="message"
                  required
                  maxLength={1900}
                  placeholder="Example: 1BR in Dubai Marina, handover next month, Japandi style"
                  className="min-h-[140px] rounded-none bg-background"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Request free quote"}
              </button>
              <SpamTrap />
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MinimalistApartmentDubai;
