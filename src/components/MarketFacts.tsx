import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Sourced market figures shown on the area and service pages. Every figure links to its primary source.
const FACTS_CHECKED = "December 9, 2026";

const SRC = {
  premium: {
    name: "Real Estate Club Dubai",
    url: "https://realestateclubdubai.com/blog/renting/furnished-vs-unfurnished-rental-dubai-2026-price-gap-pros-cons",
  },
  packages: {
    name: "Real Estate Club Dubai",
    url: "https://realestateclubdubai.com/blog/property-management/furniture-packages-new-dubai-apartments-2026-cost-airbnb-vs-long-let",
  },
  diy: {
    name: "Property Finder",
    url: "https://www.propertyfinder.ae/blog/furnished-vs-unfurnished-whats-the-deal/",
  },
  detPermit: {
    name: "Dubai Department of Economy and Tourism",
    url: "https://dubaidet.gov.ae/en/our-services/for-consumers-and-students/issue-a-new-holiday-homes-permit",
  },
  dmSafety: {
    name: "Dubai Municipality",
    url: "https://www.dm.gov.ae/wp-content/uploads/2025/03/DM-HSD-GU129-HH_Technical-Guidelines-for-Health-and-Safety-Requirements-in-Holiday-Homes_V1.pdf",
  },
};

const Cite = ({ s }: { s: { name: string; url: string } }) => (
  <a
    href={s.url}
    target="_blank"
    rel="noopener noreferrer"
    className="underline underline-offset-4 text-primary hover:opacity-80"
  >
    {s.name}
  </a>
);

interface MarketFactsProps {
  /** Area or service name used in the heading, e.g. "Dubai Marina". */
  place?: string;
  /** Adds the holiday-home permit facts (DET, Dubai Municipality). */
  holidayHome?: boolean;
}

const MarketFacts = ({ place, holidayHome = false }: MarketFactsProps) => (
  <section className="py-20 bg-background" aria-labelledby="market-facts-heading">
    <div className="mx-auto max-w-[1376px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-4 space-y-3">
        <h2
          id="market-facts-heading"
          className="text-3xl sm:text-4xl font-heading font-semibold text-foreground leading-[1.06]"
        >
          {place ? `Furnishing in ${place}: sourced market figures` : "Furnishing in Dubai: sourced market figures"}
        </h2>
        <p className="text-sm text-muted-foreground">
          Checked against primary sources on {FACTS_CHECKED}.
        </p>
        <Link
          to="/turnkey-vs-interior-designer-dubai"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 pt-2 hover:opacity-80"
        >
          <span>Read the full 4-option comparison</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>

      <div className="lg:col-span-8 space-y-5">
        <dl className="grid sm:grid-cols-3 gap-6 bg-secondary p-6 sm:p-8">
          <div className="flex flex-col-reverse gap-1.5">
            <dt className="text-sm text-foreground/90 leading-relaxed">
              <p>
                Typical furnished rental premium in Dubai, averaging ~20% citywide (<Cite s={SRC.premium} />, July 2026).
              </p>
            </dt>
            <dd className="text-3xl font-heading font-semibold text-primary tabular-nums">15-30%</dd>
          </div>
          <div className="flex flex-col-reverse gap-1.5">
            <dt className="text-sm text-foreground/90 leading-relaxed">
              <p>
                Market 1BR package range from budget to premium (<Cite s={SRC.packages} />, June 2026). Aziza 1BR packages start at AED 34,500.
              </p>
            </dt>
            <dd className="text-3xl font-heading font-semibold text-primary tabular-nums">AED 7.5k-54k+</dd>
          </div>
          <div className="flex flex-col-reverse gap-1.5">
            <dt className="text-sm text-foreground/90 leading-relaxed">
              <p>
                Estimated DIY upfront furniture spend for a 1-2BR unit when managed yourself (<Cite s={SRC.diy} />, November 2026).
              </p>
            </dt>
            <dd className="text-3xl font-heading font-semibold text-primary tabular-nums">AED 15k-35k</dd>
          </div>
        </dl>

        {holidayHome && (
          <div className="grid sm:grid-cols-2 gap-6 bg-secondary p-6 sm:p-8 text-sm text-foreground/90 leading-relaxed">
            <div className="space-y-1.5">
              <p className="font-semibold text-foreground">DET permit required before listing</p>
              <p>
                Short-term holiday homes must be registered and approved by the{" "}
                <Cite s={SRC.detPermit} /> prior to listing, with annual renewal.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-foreground">Dubai Municipality safety standards</p>
              <p>
                Furnishing and equipment must meet published technical health and safety requirements from{" "}
                <Cite s={SRC.dmSafety} /> before hosting the first guest.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  </section>
);

export default MarketFacts;
