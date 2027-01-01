import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { loadSupabase } from "@/lib/supabase-lazy";
import SpamTrap, { isTrapped, TRAPPED_MESSAGE } from "@/components/SpamTrap";
import { BRAND_CONTACT } from "@/data/brand";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

const validateContact = (raw: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) => {
  const name = raw.name.trim();
  const email = raw.email.trim();
  const phone = raw.phone.trim();
  const message = raw.message.trim();
  const errors: FieldErrors = {};

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name must be under 100 characters.";

  if (!EMAIL_RE.test(email) || email.length > 255) {
    errors.email = "Please enter a valid email address.";
  }

  if (phone.length > 20) errors.phone = "Phone number must be under 20 characters.";

  if (!message) errors.message = "Please share brief details about your property.";
  else if (message.length > 2000) errors.message = "Message must be under 2,000 characters.";

  if (Object.keys(errors).length > 0) return { errors } as const;
  return { data: { name, email, phone: phone || undefined, message } } as const;
};

const Contact = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (isTrapped(form)) {
      toast.error(TRAPPED_MESSAGE);
      return;
    }

    const formData = new FormData(form);
    const checked = validateContact({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
    });

    if ("errors" in checked) {
      setFieldErrors(checked.errors);
      toast.error(Object.values(checked.errors)[0]);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const validated = checked.data;
      const supabase = await loadSupabase();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase.from("contact_messages").insert({
        user_id: user?.id || null,
        name: validated.name,
        email: validated.email,
        phone: validated.phone || null,
        message: validated.message,
      });

      if (error) throw error;

      try {
        await supabase.functions.invoke("send-form-notification", {
          body: {
            formType: "contact",
            data: validated,
            recipientEmail: BRAND_CONTACT.email,
          },
        });
      } catch (emailError) {
        console.error("Error sending email notification:", emailError);
      }

      toast.success(
        t("contact.form.success", {
          defaultValue: "Thank you for your message. We will get back to you shortly.",
        })
      );
      form.reset();
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast.error(
        t("contact.form.error", {
          defaultValue: "Failed to send message. Please try again or reach us on WhatsApp.",
        })
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2
                id="contact-heading"
                className="text-3xl md:text-5xl font-heading font-semibold text-foreground leading-[1.05]"
              >
                {t("contact.heading", { defaultValue: "Request a consultation" })}
              </h2>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-[46ch]">
                {t("contact.subhead", {
                  defaultValue:
                    "Share your building, apartment size and target handover date. We reply with a recommended tier and transparent pricing.",
                })}
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t("contact.emailLabel", { defaultValue: "Email" })}
                  </div>
                  <a
                    href={BRAND_CONTACT.emailHref}
                    dir="ltr"
                    className="inline-flex items-center min-h-[44px] text-base text-foreground/90 hover:text-primary underline underline-offset-4"
                  >
                    {BRAND_CONTACT.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t("contact.phoneLabel", { defaultValue: "WhatsApp and phone" })}
                  </div>
                  <a
                    href={BRAND_CONTACT.phoneHref}
                    dir="ltr"
                    className="inline-flex items-center min-h-[44px] text-base text-foreground/90 hover:text-primary underline underline-offset-4"
                  >
                    {BRAND_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t("contact.serviceAreaLabel", { defaultValue: "Service area" })}
                  </div>
                  <p className="text-base text-foreground/90">
                    {t("contact.serviceAreaValue", {
                      defaultValue:
                        "Dubai, UAE. Our team comes to your property across all Dubai communities (no showroom).",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-background p-6">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                {t("contact.hoursLabel", { defaultValue: "Studio hours" })}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t("contact.hoursValue", { defaultValue: BRAND_CONTACT.hours })}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-background p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="home-contact-name" className="block text-sm font-medium text-foreground">
                    {t("contact.form.name", { defaultValue: "Your name" })}
                  </label>
                  <Input
                    id="home-contact-name"
                    type="text"
                    name="name"
                    placeholder={t("contact.form.namePlaceholder", { defaultValue: "Full name" })}
                    required
                    maxLength={100}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "home-contact-name-error" : undefined}
                    onChange={() => fieldErrors.name && setFieldErrors((p) => ({ ...p, name: undefined }))}
                    className="w-full h-11 rounded-none bg-background"
                  />
                  {fieldErrors.name && (
                    <p id="home-contact-name-error" role="alert" className="text-xs text-destructive">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="home-contact-email" className="block text-sm font-medium text-foreground">
                    {t("contact.form.email", { defaultValue: "Email address" })}
                  </label>
                  <Input
                    id="home-contact-email"
                    type="email"
                    name="email"
                    placeholder={t("contact.form.emailPlaceholder", {
                      defaultValue: "name@example.com",
                    })}
                    required
                    maxLength={255}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "home-contact-email-error" : undefined}
                    onChange={() => fieldErrors.email && setFieldErrors((p) => ({ ...p, email: undefined }))}
                    className="w-full h-11 rounded-none bg-background"
                  />
                  {fieldErrors.email && (
                    <p id="home-contact-email-error" role="alert" className="text-xs text-destructive">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="home-contact-phone" className="block text-sm font-medium text-foreground">
                  {t("contact.form.phone", {
                    defaultValue: "WhatsApp or phone number (optional)",
                  })}
                </label>
                <Input
                  id="home-contact-phone"
                  type="tel"
                  name="phone"
                  dir="ltr"
                  placeholder={t("contact.form.phonePlaceholder", {
                    defaultValue: "+971 50 000 0000",
                  })}
                  maxLength={20}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "home-contact-phone-error" : undefined}
                  onChange={() => fieldErrors.phone && setFieldErrors((p) => ({ ...p, phone: undefined }))}
                  className="w-full h-11 rounded-none bg-background rtl:text-right"
                />
                {fieldErrors.phone && (
                  <p id="home-contact-phone-error" role="alert" className="text-xs text-destructive">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="home-contact-message" className="block text-sm font-medium text-foreground">
                  {t("contact.form.message", { defaultValue: "Property details" })}
                </label>
                <Textarea
                  id="home-contact-message"
                  name="message"
                  placeholder={t("contact.form.messagePlaceholder", {
                    defaultValue:
                      "Building, layout (studio, 1BR, 2BR, 3BR or villa), rental or personal use, target handover date",
                  })}
                  required
                  maxLength={2000}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "home-contact-message-error" : undefined}
                  onChange={() => fieldErrors.message && setFieldErrors((p) => ({ ...p, message: undefined }))}
                  className="w-full min-h-[140px] rounded-none bg-background"
                />
                {fieldErrors.message && (
                  <p id="home-contact-message-error" role="alert" className="text-xs text-destructive">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] px-6 bg-primary text-primary-foreground text-sm font-medium transition-colors hover:bg-accent disabled:opacity-60"
              >
                {isSubmitting
                  ? t("contact.form.submitting", { defaultValue: "Sending..." })
                  : t("contact.form.submit", { defaultValue: "Send consultation request" })}
              </button>
              <SpamTrap />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
