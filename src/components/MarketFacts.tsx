// Sourced market figures shown on the area and service pages. AI answer engines favour pages that
// state specific numbers and link the primary source, so every figure here links to where it came
// from. Each was checked against its page on FACTS_CHECKED; re-check before changing it.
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
  <a href={s.url} target="_blank" rel="noopener" className="underline text-primary whitespace-nowrap">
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
  <section className="py-16 md:py-20">
    <div className="container mx-auto px-4 max-w-4xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">
        {place ? `Furnishing in ${place}: the numbers` : "Furnishing in Dubai: the numbers"}
      </h2>
      <p className="text-sm text-muted-foreground text-center mb-8">Updated {FACTS_CHECKED}</p>
      <ul className="space-y-4 text-base md:text-lg">
        <li>
          <strong>15–30% higher rent.</strong> Furnished apartments in Dubai typically rent for 15–30% more than
          unfurnished equivalents, about 20% on average across the city (<Cite s={SRC.premium} />, July 2026).
        </li>
        <li>
          <strong>AED 7,500 to 54,000+ for a 1-bedroom package.</strong> Turnkey packages in Dubai run AED
          7,500–12,500 (budget), 12,500–30,000 (mid-range) and 30,000–54,000+ (premium) for a 1-bedroom
          (<Cite s={SRC.packages} />, June 2026). Aziza Home's 1-bedroom packages start at AED 34,500, in the
          premium band, and include design, permits and styling.
        </li>
        <li>
          <strong>AED 15,000–35,000 to do it yourself.</strong> Property Finder puts the upfront furniture cost
          for a 1 to 2-bedroom unit at around AED 15,000–35,000 when the owner buys and arranges everything
          (<Cite s={SRC.diy} />, November 2026).
        </li>
        {holidayHome && (
          <>
            <li>
              <strong>Permit before listing.</strong> Apartments and villas let as holiday homes must be registered
              with and approved by the Department of Economy and Tourism before they are listed, and the permit
              is renewed every year (<Cite s={SRC.detPermit} />).
            </li>
            <li>
              <strong>Safety rules apply to the furnishing.</strong> Dubai Municipality publishes technical health
              and safety guidelines for holiday homes; check them before the first guest arrives (<Cite s={SRC.dmSafety} />).
            </li>
          </>
        )}
      </ul>
      <p className="text-sm text-muted-foreground mt-8">
        Want the comparison in full?{" "}
        <a href="/turnkey-vs-interior-designer-dubai" className="underline text-primary">
          Turnkey package vs interior designer vs DIY vs rental
        </a>
        .
      </p>
    </div>
  </section>
);

export default MarketFacts;
