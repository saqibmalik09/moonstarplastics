import type { Metadata } from "next";
import Link from "next/link";
import { business, formatAddress, locations, pricing } from "@/config/business";
import { SiteFrame } from "@/components/SiteFrame";
import { Tx, WaPair } from "@/components/Tx";
import { WhatsAppIcon } from "@/components/icons";
import { SHELL, buttonStyles } from "@/components/ui";

const TITLE = "Buy Polythene Bags in Bulk in Pakistan";
const DESCRIPTION = `Moonstar Plastics is a polythene bag manufacturer in Pakistan. Buy shopper bags wholesale by the kilogram from factories in Rahim Yar Khan and Karachi. WhatsApp ${business.phoneDisplay}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "buy polythene bags in Pakistan",
    "bulk polythene bags Pakistan",
    "polythene bag supplier Pakistan",
    "polythene bag manufacturer Pakistan",
    "wholesale polythene bags",
    "wholesale shopper bags Pakistan",
    "plastic shopping bags bulk",
    "Moonstar Plastics",
  ],
  alternates: { canonical: "/polythene-bags-pakistan/" },
  openGraph: {
    title: `${TITLE} | ${business.brand}`,
    description: DESCRIPTION,
    url: "/polythene-bags-pakistan/",
  },
};

export default function PolytheneBagsPakistanPage() {
  return (
    <SiteFrame
      pagePath="/polythene-bags-pakistan/"
      pageTitle={`${TITLE} | ${business.brand}`}
      pageDescription={DESCRIPTION}
    >
      <article className={`${SHELL} py-12 sm:py-16`}>
        <p className="text-xs font-bold tracking-[0.14em] text-brand-700 uppercase">
          {business.brand} · manufacturer
        </p>
        <h1 className="mt-3 text-[1.85rem] leading-tight sm:text-[2.35rem]">
          Buy polythene bags in bulk in Pakistan
        </h1>
        <p className="mt-2 text-[1.05rem] text-ink-soft" lang="ur" dir="auto">
          پاکستان میں تھوک پولی تھین بیگز — مون اسٹار پلاسٹکس
        </p>

        <p className="mt-6 max-w-3xl text-[1.0625rem] leading-relaxed text-body">
          Moonstar Plastics is a polythene bag manufacturer in Pakistan. If you need to buy polythene
          bags, plastic shopping bags or shopper bags in bulk from a factory — not a retail shop or a
          trader — WhatsApp the factory on {business.phoneDisplay}. Orders are sold by weight, quoted
          per kilogram, with a minimum of {pricing.minimumOrder}.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <WaPair
            className={`${buttonStyles.whatsapp} px-6`}
            urLabel={
              <>
                <WhatsAppIcon className="h-5 w-5" />
                واٹس ایپ {business.phoneDisplay}
              </>
            }
            enLabel={
              <>
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp {business.phoneDisplay}
              </>
            }
          />
          <a href={`tel:${business.phoneHref}`} className={buttonStyles.outline}>
            Call {business.phoneDisplay}
          </a>
        </div>

        <h2 className="mt-12 text-[1.35rem]">Who supplies bulk polythene bags in Pakistan?</h2>
        <p className="mt-3 max-w-3xl text-[1.0625rem] leading-relaxed text-body">
          Moonstar Plastics manufactures polythene shopper bags at two factories:{" "}
          {formatAddress(locations[0])} and {formatAddress(locations[1])}. Buyers across Pakistan —
          including Karachi, Lahore, Faisalabad, Multan, Islamabad, Rawalpindi, Peshawar, Hyderabad,
          Bahawalpur and Sadiqabad — order wholesale lots directly from the factory. There is no
          middleman. The WhatsApp line {business.phoneDisplay} is open 24/7.
        </p>

        <h2 className="mt-10 text-[1.35rem]">What you can order</h2>
        <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-[1.0625rem] leading-relaxed text-body">
          <li>Polythene shopper bags / plastic shopping bags, sold in bulk by weight</li>
          <li>Moonstar Plain, Colour and Moonstar White grades</li>
          <li>Standard sizes from ¼ kg (7 × 9 inches) to 10 kg (21 × 26 inches)</li>
          <li>Custom size and custom colour shoppers</li>
          <li>Logo, shop name or phone number printed on the bag, on our own printing line</li>
          <li>Bags for carrying liquids, hot or cold (milk, dahi, juice, soup, curry)</li>
        </ul>

        <h2 className="mt-10 text-[1.35rem]">How to buy wholesale polythene bags</h2>
        <ol className="mt-3 max-w-3xl list-decimal space-y-2 pl-5 text-[1.0625rem] leading-relaxed text-body">
          <li>
            Message {business.brand} on WhatsApp at {business.phoneDisplay} with size, colour and
            quantity.
          </li>
          <li>The factory confirms the current per-kilogram rate and what it can produce, in writing.</li>
          <li>Your lot is packed by weight and dispatched to your city in Pakistan.</li>
        </ol>
        <p className="mt-3 max-w-3xl text-[1.0625rem] leading-relaxed text-body">
          Rates move with the raw-material rate, so they are quoted on WhatsApp rather than published.
          Carriage is included in the quoted per-kg figure. Email {business.email} if you prefer
          written correspondence. Export enquiries are welcome.
        </p>

        <h2 className="mt-10 text-[1.35rem]">Factory contact</h2>
        <dl className="mt-3 max-w-xl space-y-3 text-[1.0625rem]">
          <div>
            <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">WhatsApp / phone</dt>
            <dd className="font-semibold text-ink">
              <a href={`tel:${business.phoneHref}`} className="hover:underline">
                {business.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">Email</dt>
            <dd>
              <a href={`mailto:${business.email}`} className="hover:underline">
                {business.email}
              </a>
            </dd>
          </div>
          {locations.map((loc) => (
            <div key={loc.slug}>
              <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">{loc.label}</dt>
              <dd>{formatAddress(loc)}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 text-[0.95rem] text-body">
          <Link href="/" className="font-semibold text-brand-700 hover:underline">
            <Tx en="Back to the Moonstar Plastics homepage" ur="ہوم پیج" />
          </Link>
        </p>
      </article>
    </SiteFrame>
  );
}
