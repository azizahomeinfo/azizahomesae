import { useTranslation } from "react-i18next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { homeFaqs } from "@/data/homeFaqs";
import faqPhoto from "@/assets/case-palace-emaar-beachfront-2.webp";
import Reveal from "@/components/Reveal";

const HomeFaq = () => {
  const { t } = useTranslation();
  const translatedItems = t("faq.items", { returnObjects: true }) as unknown;
  const items: { q: string; a: string }[] =
    Array.isArray(translatedItems) && translatedItems.length > 0
      ? (translatedItems as { q: string; a: string }[])
      : homeFaqs;

  return (
    <section
      id="faq"
      className="py-24 md:py-32 bg-background"
      aria-labelledby="home-faq-heading"
    >
      <div className="mx-auto max-w-[1376px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <h2
              id="home-faq-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold text-foreground leading-[1.04] tracking-[-0.02em]"
            >
              {t("faq.heading", { defaultValue: "Common questions" })}
            </h2>
            <p className="text-base text-foreground/90 leading-relaxed max-w-[44ch]">
              {t("faq.subhead", {
                defaultValue:
                  "Straight answers on fixed pricing, Dubai tower permits, delivery timelines and remote handovers.",
              })}
            </p>
            <div className="hidden lg:block aspect-[5/4] overflow-hidden bg-secondary">
              <img
                src={faqPhoto}
                alt="Completed arched feature wall bedroom in Palace Emaar Beachfront by Aziza Home"
                width={1280}
                height={1024}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <Accordion type="single" collapsible className="w-full space-y-3">
              {items.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-0 bg-secondary px-6"
                >
                  <AccordionTrigger className="text-start text-base md:text-lg font-medium text-foreground py-5 hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-5 max-w-[58ch]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
