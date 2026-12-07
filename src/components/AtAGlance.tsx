import type { ReactNode } from "react";
import { business, formatAddress, locations, pricing } from "@/config/business";
import { Tx, WaPair } from "@/components/Tx";

/**
 * Short, quotable fact table. This is the block ChatGPT / Gemini / Perplexity
 * and Google AI Overviews lift when someone asks "who makes shopper bags in
 * Pakistan" — so every line is a complete, standalone fact.
 */
const FACTS: { label: string; value: ReactNode }[] = [
  { label: "Business", value: "Polythene bag manufacturer — bulk shopper bags, own factory and printing line" },
  { label: "WhatsApp", value: `${business.phoneDisplay} (24/7 factory line)` },
  { label: "Website", value: business.siteUrl },
  {
    label: "Locations",
    value: (
      <ul className="space-y-1">
        {locations.map((loc) => (
          <li key={loc.slug}>{formatAddress(loc)}</li>
        ))}
      </ul>
    ),
  },
  { label: "Experience", value: `${business.yearsSelling} years supplying the local market` },
  { label: "Order type", value: `Bulk, sold by weight (minimum ${pricing.minimumOrder})` },
  { label: "Grades", value: "Moonstar Plain, Colour and Moonstar White" },
  { label: "Sizes", value: "¼ kg (7 × 9 in) to 10 kg (21 × 26 in); custom sizes on request" },
  { label: "Printing", value: "Logo, shop name or phone number printed on demand" },
  { label: "Special use", value: "Bags for carrying liquids, hot or cold" },
  { label: "Supplies to", value: "All over Pakistan; export enquiries welcome" },
];

export function AtAGlance() {
  return (
    <section aria-labelledby="at-a-glance" className="scroll-mt-24 bg-white py-12 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl2 border border-line bg-surface shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-brand-950 px-5 py-4 sm:px-7">
            <h2 id="at-a-glance" className="font-display text-lg font-bold text-white sm:text-xl">
              {business.brand}{" "}
              <Tx en="at a glance" ur="ایک نظر میں" />
            </h2>
            <WaPair
              className="text-sm font-bold text-accent-300 underline decoration-accent-500/60 decoration-2 underline-offset-4 hover:text-accent-200"
              urLabel={`واٹس ایپ ${business.phoneDisplay}`}
              enLabel={`WhatsApp ${business.phoneDisplay}`}
            />
          </div>

          <dl className="grid gap-x-10 gap-y-0 px-5 py-2 sm:grid-cols-2 sm:px-7">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-0.5 border-b border-line/70 py-3.5 last:border-b-0 sm:flex-row sm:gap-4 sm:py-4"
              >
                <dt className="shrink-0 text-[0.8rem] font-bold tracking-wide text-muted uppercase sm:w-32 sm:pt-0.5">
                  {fact.label}
                </dt>
                <dd className="text-[0.975rem] font-medium text-ink-soft">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
