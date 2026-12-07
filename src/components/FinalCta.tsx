import { business, formatAddress, locations } from "@/config/business";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { SHELL } from "@/components/ui";

export function FinalCta() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-brand-950 py-16 sm:py-20">
      <div className={SHELL}>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.14em] text-accent-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
              <Tx en="Bulk enquiries" ur="تھوک آرڈر" />
            </p>
            <h2 id="contact-heading" className="text-[1.75rem] text-white sm:text-[2.25rem]">
              <Tx
                en={`Need polythene shopper bags in bulk? Message ${business.brand} on WhatsApp.`}
                ur={`تھوک شاپر بیگز چاہییں؟ ${business.brand} کو واٹس ایپ کریں۔`}
              />
            </h2>
            <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-brand-200">
              <Tx
                en="Tell us the size, the colour and the quantity. We reply with the rate and what we can produce — no obligation, no agent in between."
                ur="سائز، رنگ اور مقدار بتائیں۔ ریٹ اور کیا بن سکتا ہے لکھ کر ملتا ہے — کوئی ایجنٹ درمیان میں نہیں۔"
              />
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <WaPair
                className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-wa px-6 text-base font-bold text-white shadow-[0_10px_26px_-8px_rgb(37_211_102/0.75)] transition-colors hover:bg-wa-dark"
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
              <a
                href={`tel:${business.phoneHref}`}
                className="inline-flex min-h-13 items-center gap-2.5 rounded-full border-2 border-white/25 px-6 text-base font-bold text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <PhoneIcon className="h-5 w-5" />
                <Tx en="Call the factory" ur="فیکٹری کو کال" />
              </a>
            </div>
          </div>

          <ul className="grid gap-3 rounded-xl2 border border-white/10 bg-white/5 p-5 sm:p-6">
            {[
              {
                id: "whatsapp",
                icon: WhatsAppIcon,
                label: "WhatsApp",
                value: business.phoneDisplay,
                href: undefined,
                wa: true,
                external: true,
              },
              {
                id: "phone",
                icon: PhoneIcon,
                label: "Phone",
                value: business.phoneDisplay,
                href: `tel:${business.phoneHref}`,
                wa: false,
                external: false,
              },
              {
                id: "email",
                icon: MailIcon,
                label: "Email",
                value: business.email,
                href: `mailto:${business.email}`,
                wa: false,
                external: false,
              },
              ...locations.map((loc) => ({
                id: loc.slug,
                icon: PinIcon,
                label: loc.label,
                value: formatAddress(loc),
                href: loc.mapsUrl || undefined,
                wa: false,
                external: Boolean(loc.mapsUrl),
              })),
              {
                id: "hours",
                icon: ClockIcon,
                label: "Open",
                value: business.hoursLabel,
                href: undefined,
                wa: false,
                external: false,
              },
            ].map(({ id, icon: Icon, label, value, href, external = false, wa = false }) => (
              <li key={id} className="flex items-start gap-3.5 border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                <span
                  className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent-300"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </span>
                {/* wrap-anywhere, not break-words: the email address is one long
                    unbreakable string and would otherwise widen the whole page on
                    a 320px phone. */}
                <span className="min-w-0 wrap-anywhere">
                  <span className="block text-[0.72rem] font-bold tracking-[0.12em] text-brand-300 uppercase">
                    {label}
                  </span>
                  {wa ? (
                    <WaPair
                      className="block text-[0.95rem] font-semibold text-white underline decoration-white/30 decoration-1 underline-offset-4 hover:decoration-white"
                      urLabel={value}
                      enLabel={value}
                    />
                  ) : href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="block text-[0.95rem] font-semibold text-white underline decoration-white/30 decoration-1 underline-offset-4 hover:decoration-white"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="block text-[0.95rem] font-semibold text-white">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
