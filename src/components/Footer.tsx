import { business, formatAddress, locations, navLinks } from "@/config/business";
import { LogoMark } from "@/components/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { SHELL } from "@/components/ui";

const SOCIAL = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "tiktok", label: "TikTok", Icon: TikTokIcon },
  { key: "youtube", label: "YouTube", Icon: YouTubeIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
] as const;

export function Footer() {
  const activeSocial = SOCIAL.filter(({ key }) => business.social[key]);

  return (
    // Bottom padding clears the fixed mobile action bar.
    <footer className="border-t border-line bg-white pb-24 lg:pb-0">
      <div className={`${SHELL} py-12`}>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-10 w-10" />
              <span className="font-display text-lg font-bold text-ink">{business.brand}</span>
            </div>
            <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-body">
              <Tx
                en="Polythene shopper bag manufacturer with factories in Rahim Yar Khan, Punjab and SITE Karachi, Sindh. Bulk supply by weight — any size, any colour — across Pakistan, with export enquiries welcome."
                ur="پولی تھین شاپر بیگ مینوفیکچرر — فیکٹریاں رحیم یار خان اور کراچی۔ تھوک وزن کے حساب سے، ہر سائز ہر رنگ، پورے پاکستان۔"
              />
            </p>

            {activeSocial.length > 0 ? (
              <ul className="mt-5 flex gap-2.5">
                {activeSocial.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={business.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${business.brand} on ${label}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[0.78rem] font-bold tracking-[0.12em] text-muted uppercase">
              <Tx en="On this page" ur="اس صفحے پر" />
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.9375rem] font-medium text-ink-soft hover:text-brand-700 hover:underline"
                  >
                    <Tx
                      en={link.label}
                      ur={
                        (
                          {
                            "/#about": "تعارف",
                            "/#products": "پروڈکٹس",
                            "/#sizes": "سائز",
                            "/#order": "آرڈر",
                            "/#reviews": "ریویوز",
                            "/#faq": "سوالات",
                            "/#contact": "رابطہ",
                          } as Record<string, string>
                        )[link.href] ?? link.label
                      }
                    />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/polythene-bags-pakistan/"
                  className="text-[0.9375rem] font-medium text-ink-soft hover:text-brand-700 hover:underline"
                >
                  <Tx en="Buy bulk polythene bags" ur="تھوک پولی تھین بیگز" />
                </a>
              </li>
              <li>
                <a
                  href="/contact/"
                  className="text-[0.9375rem] font-medium text-ink-soft hover:text-brand-700 hover:underline"
                >
                  <Tx en="WhatsApp & address" ur="واٹس ایپ اور پتہ" />
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.78rem] font-bold tracking-[0.12em] text-muted uppercase">
              <Tx en="Contact" ur="رابطہ" />
            </h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li>
                <WaPair
                  className="flex items-start gap-2.5 font-semibold text-wa-ink hover:underline"
                  urLabel={
                    <>
                      <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0" />
                      واٹس ایپ {business.phoneDisplay}
                    </>
                  }
                  enLabel={
                    <>
                      <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0" />
                      WhatsApp {business.phoneDisplay}
                    </>
                  }
                />
              </li>
              <li>
                <a
                  href={`tel:${business.phoneHref}`}
                  className="flex items-start gap-2.5 font-medium text-ink-soft hover:text-brand-700 hover:underline"
                >
                  <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-start gap-2.5 font-medium wrap-anywhere text-ink-soft hover:text-brand-700 hover:underline"
                >
                  <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  {business.email}
                </a>
              </li>
              {locations.map((loc) => (
                <li key={loc.slug} className="flex items-start gap-2.5 text-body">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <address className="not-italic">
                    <span className="block font-semibold text-ink-soft">{loc.label}</span>
                    {loc.mapsUrl ? (
                      <a
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-700 hover:underline"
                      >
                        {formatAddress(loc)}
                      </a>
                    ) : (
                      formatAddress(loc)
                    )}
                  </address>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[0.82rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.brand}. Rahim Yar Khan &amp; Karachi,{" "}
            {business.address.country}. All rights reserved.
          </p>
          <p>Last updated: {business.lastUpdated}</p>
        </div>
      </div>
    </footer>
  );
}
