import type { Metadata } from "next";
import { business, formatAddress, locations } from "@/config/business";
import { SiteFrame } from "@/components/SiteFrame";
import { Tx, WaPair } from "@/components/Tx";
import { WhatsAppIcon } from "@/components/icons";
import { SHELL, buttonStyles } from "@/components/ui";

const TITLE = `WhatsApp ${business.phoneDisplay}`;
const DESCRIPTION = `Contact Moonstar Plastics, polythene bag manufacturer in Rahim Yar Khan and Karachi. WhatsApp ${business.phoneDisplay}, email ${business.email}. Open 24/7.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: `Contact ${business.brand} | ${business.phoneDisplay}`,
    description: DESCRIPTION,
    url: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <SiteFrame pagePath="/contact/" pageTitle={`${TITLE} | ${business.brand}`} pageDescription={DESCRIPTION}>
      <article className={`${SHELL} py-12 sm:py-16`}>
        <h1 className="text-[1.85rem] leading-tight sm:text-[2.35rem]">
          <Tx en={`Contact ${business.brand}`} ur={`${business.brand} سے رابطہ`} />
        </h1>
        <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-body">
          Moonstar Plastics WhatsApp and phone number is {business.phoneDisplay}. This is the factory
          sales line for bulk polythene bags in Pakistan. It is open 24 hours a day.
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

        <dl className="mt-10 max-w-xl space-y-4 text-[1.0625rem]">
          <div>
            <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">WhatsApp</dt>
            <dd className="font-semibold text-ink">{business.phoneDisplay}</dd>
          </div>
          <div>
            <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">Phone</dt>
            <dd className="font-semibold text-ink">{business.phoneDisplay}</dd>
          </div>
          <div>
            <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">Email</dt>
            <dd>
              <a href={`mailto:${business.email}`} className="hover:underline">
                {business.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">Hours</dt>
            <dd>{business.hoursLabel}</dd>
          </div>
          {locations.map((loc) => (
            <div key={loc.slug}>
              <dt className="text-[0.78rem] font-bold tracking-wide text-muted uppercase">{loc.label}</dt>
              <dd>
                {loc.mapsUrl ? (
                  <a href={loc.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {formatAddress(loc)}
                  </a>
                ) : (
                  formatAddress(loc)
                )}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </SiteFrame>
  );
}
