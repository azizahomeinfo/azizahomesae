import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowRight, FileText } from "lucide-react";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { MultilingualSEO } from "@/components/MultilingualSEO";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SpamTrap, { isTrapped, TRAPPED_MESSAGE } from "@/components/SpamTrap";
import { loadSupabase } from "@/lib/supabase-lazy";
import { BRAND_CONTACT } from "@/data/brand";
import { whatsappUrl } from "@/lib/whatsapp";

const IntakeFormDialog = lazy(() =>
  import("@/components/IntakeFormDialog").then((m) => ({ default: m.IntakeFormDialog }))
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NEXT_STEPS = [
  {
    title: "Share your floor plan and goal",
    description:
      "Tell us the tower name, apartment or villa layout, target handover date and whether you are furnishing for rental, holiday home or personal use.",
  },
  {
    title: "Review style direction and fixed quote",
    description:
      "Our Dubai team recommends the matching package tier and shares a clear room-by-room scope and pricing before any commitment.",
  },
  {
    title: "Remote coordination through handover",
    description:
      "Once confirmed, we handle tower permits, service-elevator bookings, sourcing, installation and photo-ready styling in 7-20 days.",
  },
];

const ContactPage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();

  const handleDirectSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
      const message = String(fd.get("message") ?? "").trim();

      if (!name || name.length > 100) {
        toast.error("Please enter your name.");
        return;
      }
      if (!EMAIL_RE.test(email) || email.length > 255) {
        toast.error("Please enter a valid email address.");
        return;
      }
      if (!message || message.length > 2000) {
        toast.error("Please tell us briefly about your property.");
        return;
      }

      const supabase = await loadSupabase();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase.from("contact_messages").insert({
        user_id: user?.id || null,
        name,
        email,
        phone: phone || null,
        message,
      });
      if (error) throw error;

      try {
        await supabase.functions.invoke("send-form-notification", {
          body: {
            formType: "contact",
            data: { name, email, phone: phone || undefined, message },
            recipientEmail: BRAND_CONTACT.email,
          },
        });
      } catch (emailErr) {
        console.error("Error sending email notification:", emailErr);
      }

      toast.success("Thank you. Our Dubai team will respond shortly.");
      form.reset();
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast.error("Could not send your message. Please try WhatsApp or email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100svh] bg-background">
      <MultilingualSEO
        title={t("pages:contact.title")}
        description={t("pages:contact.description")}
        keywords={t("pages:contact.keywords")}
        path="/contact"
        image="https://www.azizahomes.com/team-photo.jpg"
      />
      <StructuredData />
      <Navigation />

      <main id="main-content" className="pt-[72px]">
        {/* Masthead */}
        <section className="py-10 md:py-16 bg-background">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
            <BreadcrumbNav items={[{ label: "Contact" }]} />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-heading font-semibold text-foreground leading-[0.98] tracking-[-0.025em]">
                  Speak with our Dubai studio
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[50ch]">
                  Share your building, layout and handover date for a turnkey package quote, or submit a detailed custom design brief for a villa or bespoke residence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Channels + Inline Consultation Form */}
        <section className="py-14 md:py-20 bg-secondary">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Direct Contact & Custom Brief Trigger */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-5">
                <h2 className="text-3xl font-heading font-semibold text-foreground">
                  Direct studio contact
                </h2>
                <ul className="space-y-4 text-base text-foreground/90">
                  <li className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-sm font-semibold text-foreground">WhatsApp &amp; phone</span>
                      <a href={BRAND_CONTACT.phoneHref} dir="ltr" className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-primary">
                        {BRAND_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-sm font-semibold text-foreground">Email</span>
                      <a href={BRAND_CONTACT.emailHref} dir="ltr" className="inline-flex items-center min-h-[44px] underline underline-offset-4 hover:text-primary">
                        {BRAND_CONTACT.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-sm font-semibold text-foreground">Studio hours</span>
                      <span>{BRAND_CONTACT.hours}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-sm font-semibold text-foreground">Service area</span>
                      <span>{BRAND_CONTACT.location}</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Fast WhatsApp Card */}
              <div className="bg-primary text-primary-foreground p-6 sm:p-8 space-y-4">
                <h3 className="text-2xl font-heading font-semibold">
                  Fastest reply on WhatsApp
                </h3>
                <p className="text-sm sm:text-base text-primary-foreground/90 leading-relaxed">
                  Send your floor plan PDF or building name on WhatsApp and receive the package guide directly.
                </p>
                <a
                  href={whatsappUrl("Hi Aziza Home, I would like to discuss furnishing my Dubai property.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 bg-background text-foreground text-sm font-medium hover:bg-background/90 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </a>
              </div>

              {/* Detailed Custom Design Brief Modal Trigger */}
              <div className="bg-background p-6 space-y-3">
                <h3 className="text-xl font-heading font-semibold text-foreground">
                  Planning a villa or custom design brief?
                </h3>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  Use our full room-by-room intake questionnaire to specify style preferences, rooms and target budget.
                </p>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-secondary text-foreground text-sm font-medium hover:bg-secondary/75 transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Open custom design brief form</span>
                </button>
              </div>
            </div>

            {/* Right Inline Consultation Form */}
            <div className="lg:col-span-7 bg-background p-6 sm:p-10 space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-3xl font-heading font-semibold text-foreground">
                  Request a free consultation
                </h2>
                <p className="text-sm text-muted-foreground">
                  Packages start from AED 26,000 for studios to AED 115,000 for 3-bedroom Luxury units.{" "}
                  <Link to="/packages" className="text-primary underline underline-offset-4">
                    View full price table
                  </Link>
                  .
                </p>
              </div>

              <form onSubmit={handleDirectSubmit} className="relative space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-page-name" className="block text-sm font-medium text-foreground">
                      Your name
                    </label>
                    <Input
                      id="contact-page-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Full name"
                      className="h-11 rounded-none bg-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-page-email" className="block text-sm font-medium text-foreground">
                      Email address
                    </label>
                    <Input
                      id="contact-page-email"
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      placeholder="name@example.com"
                      className="h-11 rounded-none bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-page-phone" className="block text-sm font-medium text-foreground">
                    WhatsApp or phone number (optional)
                  </label>
                  <Input
                    id="contact-page-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    maxLength={20}
                    placeholder="+971 50 000 0000"
                    className="h-11 rounded-none bg-background rtl:text-right"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-page-message" className="block text-sm font-medium text-foreground">
                    Property details
                  </label>
                  <Textarea
                    id="contact-page-message"
                    name="message"
                    required
                    maxLength={2000}
                    placeholder="Tower or community, layout (studio, 1BR, 2BR, 3BR or villa), rental or personal use, target handover date"
                    className="min-h-[160px] rounded-none bg-background"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : "Send consultation request"}
                </button>
                <SpamTrap />
              </form>
            </div>
          </div>
        </section>

        {/* What Happens Next */}
        <section className="py-20 bg-background" aria-labelledby="next-steps-heading">
          <div className="mx-auto max-w-[1376px] px-5 sm:px-8 space-y-10">
            <h2 id="next-steps-heading" className="text-3xl sm:text-4xl font-heading font-semibold text-foreground">
              What happens next
            </h2>
            <ol className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {NEXT_STEPS.map((step) => (
                <li key={step.title} className="space-y-2.5">
                  <h3 className="text-2xl font-heading font-semibold text-foreground">{step.title}</h3>
                  <p className="text-base text-foreground/90 leading-relaxed max-w-[40ch]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <Footer />
      {isFormOpen && (
        <Suspense fallback={null}>
          <IntakeFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
        </Suspense>
      )}
    </div>
  );
};

export default ContactPage;
