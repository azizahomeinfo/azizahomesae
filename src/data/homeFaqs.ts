// The homepage FAQ: shown on the page by HomeFaq and emitted as FAQPage JSON-LD by StructuredData,
// from this one list, so the markup can never claim answers the page does not show. (Until
// 2026-12-21 the FAQPage existed only in JSON-LD, with no visible FAQ on the homepage.)
// Prices follow PACKAGE_PRICES / llms.txt; the timeline wording is Veronica's rule ("7–20 days
// depending on package and layout", never in a title or hero badge).
export const homeFaqs: { q: string; a: string }[] = [
  {
    q: "Do you provide turnkey furnishing packages in Dubai?",
    a: "Yes, we offer complete turnkey furnishing packages for Dubai apartments in Dubai Marina, Downtown Dubai, Business Bay, Dubai Harbour, and JLT. Our packages are rent-ready and move-in ready for investors and expats.",
  },
  {
    q: "How much does a furnishing package cost in Dubai?",
    a: "Packages are priced by layout and tier. A studio starts from AED 26,000 (Essential) and a 3-bedroom Luxury package from AED 115,000, excluding VAT and appliances. Villas and townhouses are quoted per project.",
  },
  {
    q: "How long does a turnkey furnishing package take?",
    a: "A standard apartment takes 7–20 days from confirmation and building access, depending on the package and layout.",
  },
  {
    q: "What areas in Dubai do you service?",
    a: "We provide furniture packages and interior design services across premium Dubai areas including Dubai Marina, Downtown Dubai, Business Bay, Dubai Harbour, JLT, and Dubai Creek Harbour for both holiday homes and investment properties.",
  },
  {
    q: "Can you furnish my investment apartment remotely in Dubai?",
    a: "Yes, we specialize in remote investor apartment furnishing for Dubai properties. Our turnkey service includes furniture selection, production, delivery, and complete setup - perfect for increasing rental value and achieving higher ROI.",
  },
  {
    q: "What style of furniture do you offer for Dubai apartments?",
    a: "We specialize in Japandi-style furniture - a blend of Japanese minimalism and Scandinavian functionality. Our luxury furniture packages feature designer pieces, modern living room sets, and custom furniture perfect for Dubai's premium properties.",
  },
  {
    q: "Is Aziza Home part of Azizi Developments?",
    a: "No. Aziza Home is an independent interior design company founded in Dubai in 2022. It is not affiliated with the property developer Azizi Developments.",
  },
];
