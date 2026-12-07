import { business, pricing, sizeChart } from "@/config/business";
import {
  DropletIcon,
  PaletteIcon,
  PrinterIcon,
  RulerIcon,
  ScaleIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { Section, SectionHeading, buttonStyles } from "@/components/ui";

const CAPABILITIES = [
  {
    icon: ScaleIcon,
    title: "Sold by weight, not by piece",
    body: "Shoppers are supplied in weight lots and quoted per kilogram, which keeps bulk buying simple and the rate transparent.",
  },
  {
    icon: RulerIcon,
    title: "Standard and custom sizing",
    body: "The chart below is what we run every day. Send any other measurement in inches and we manufacture to it.",
  },
  {
    icon: PrinterIcon,
    title: "Printing on demand",
    body: "Your shop name, logo, phone number or address printed on the bag, in one colour or several. Quoted separately.",
  },
  {
    icon: PaletteIcon,
    title: "Any colour you need",
    body: "Single colour or several colours in one consignment, matched consistently across the whole production lot.",
  },
  {
    icon: DropletIcon,
    title: "Liquid, hot and cold",
    body: "For milk, dahi, juice, soup and curry we adjust the thickness and the sealing to suit what the bag will carry.",
  },
  {
    icon: TruckIcon,
    title: "Carriage included in the quote",
    body: pricing.showRates
      ? `Carriage is ${pricing.carriage}, added to the factory rate, so the price you are quoted is the price delivered.`
      : "Carriage is quoted together with the rate, so the figure we send you is the delivered price — nothing is added afterwards.",
  },
];

export function Sizes() {
  return (
    <Section id="sizes" tone="surface" labelledBy="sizes-heading">
      <SectionHeading
        id="sizes-heading"
        eyebrow={
          <Tx
            en={pricing.showRates ? "Sizes & rates" : "Grades & sizes"}
            ur={pricing.showRates ? "سائز اور ریٹ" : "گریڈ اور سائز"}
          />
        }
        title={
          <Tx
            en={
              pricing.showRates
                ? "Shopper bag grades, sizes in inches and per-kg rates"
                : "Shopper bag grades and sizes in inches"
            }
            ur="شاپر بیگ گریڈ اور سائز (انچ)"
          />
        }
        intro={
          <Tx
            en="We make three standard grades and quote per kilogram. The size chart is the one we run on the factory floor, so you can order by capacity or by exact inches."
            ur="تین معیاری گریڈ، ریٹ فی کلو۔ نیچے فیکٹری کا سائز چارٹ ہے — گنجائش یا انچ میں آرڈر کریں۔"
          />
        }
      />

      {pricing.enabled ? (
        <>
          <ul className="grid gap-4 sm:grid-cols-3">
            {pricing.grades.map((grade) => (
              <li key={grade.slug}>
                <div className="flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[1.0625rem] font-bold">{grade.name}</h3>
                    <span lang="ur" dir="rtl" className="font-urdu text-[0.95rem] text-muted">
                      {grade.urdu}
                    </span>
                  </div>

                  <p className="mt-2 grow text-[0.9rem] leading-relaxed text-body">{grade.blurb}</p>

                  {pricing.showRates ? (
                    <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-[0.9rem]">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-muted">Factory rate</dt>
                        <dd className="font-semibold text-ink">
                          {grade.rate}
                          <span className="ml-1 text-[0.72rem] font-medium text-muted">/ kg</span>
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-muted">+ Carriage</dt>
                        <dd className="font-medium text-body">{pricing.carriage}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3 border-t border-line pt-1.5">
                        <dt className="font-semibold text-ink">Delivered</dt>
                        <dd className="font-bold whitespace-nowrap text-brand-800">
                          {grade.delivered}
                          <span className="ml-1 text-[0.72rem] font-medium text-muted">/ kg</span>
                        </dd>
                      </div>
                    </dl>
                  ) : (
                    <p className="mt-4 border-t border-line pt-4 text-[0.85rem] leading-relaxed text-muted">
                      Quoted per kilogram with carriage included. The rate moves with the
                      raw-material rate, so we send you today&apos;s figure on WhatsApp.
                    </p>
                  )}

                  <WaPair
                    enMsg={`Assalam o Alaikum ${business.brand}, ${grade.name} shopper ka aaj ka rate confirm karna hai. Size / quantity: `}
                    urMsg={`السلام علیکم ${business.brand}، ${grade.urdu} کا آج کا ریٹ چاہیے۔ سائز / مقدار:`}
                    ariaEn={`Get today's rate for ${grade.name} on WhatsApp`}
                    ariaUr={`${grade.urdu} واٹس ایپ`}
                    className={`${buttonStyles.outline} mt-5 w-full`}
                    urLabel={
                      <>
                        <WhatsAppIcon className="h-5 w-5 text-wa-ink" />
                        آج کا ریٹ
                      </>
                    }
                    enLabel={
                      <>
                        <WhatsAppIcon className="h-5 w-5 text-wa-ink" />
                        {pricing.showRates ? "Confirm today's rate" : "Get today's rate"}
                      </>
                    }
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 rounded-card border-l-4 border-accent-400 bg-white px-5 py-4 text-[0.9rem] leading-relaxed text-body shadow-card">
            <strong className="font-semibold text-ink">Minimum order:</strong> {pricing.minimumOrder}.{" "}
            {pricing.note}
          </p>
        </>
      ) : null}

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="overflow-hidden rounded-card border border-line bg-white shadow-card">
          <div className="border-b border-line px-5 py-4">
            <h3 className="text-[1.0625rem] font-bold">Size chart</h3>
            <p className="mt-1 text-[0.85rem] text-muted">{sizeChart.note}</p>
          </div>

          {/* Table on tablet and up, stacked rows on phones — one data source. */}
          <div className="hidden sm:block">
            <table className="w-full border-collapse text-left text-[0.9rem]">
              <caption className="sr-only">
                Moonstar Plastics polythene shopper bag sizes in inches by carrying capacity
              </caption>
              <thead>
                <tr className="bg-surface text-[0.72rem] font-bold tracking-wide text-muted uppercase">
                  <th scope="col" className="px-5 py-3">
                    Capacity
                  </th>
                  <th scope="col" className="px-3 py-3">
                    Plain &amp; colour
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Moonstar White
                  </th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.rows.map((row) => (
                  <tr key={row.capacity} className="border-t border-line">
                    <th scope="row" className="px-5 py-3 font-semibold text-ink">
                      {row.capacity}
                    </th>
                    <td className="px-3 py-3 whitespace-nowrap text-body">{row.plain} in</td>
                    <td className="px-5 py-3 whitespace-nowrap text-body">
                      {row.white === "—" ? <span className="text-muted">—</span> : `${row.white} in`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-line sm:hidden">
            {sizeChart.rows.map((row) => (
              <li key={row.capacity} className="px-5 py-3.5">
                <span className="font-semibold text-ink">{row.capacity}</span>
                <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-[0.85rem] text-body">
                  <span>
                    <span className="text-muted">Plain / colour:</span> {row.plain} in
                  </span>
                  {row.white === "—" ? null : (
                    <span>
                      <span className="text-muted">White:</span> {row.white} in
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {CAPABILITIES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-card border border-line bg-white p-5 shadow-card">
              <Icon className="mb-3 h-7 w-7 text-brand-600" />
              <h3 className="text-[1.0125rem] font-bold">{title}</h3>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-body">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
