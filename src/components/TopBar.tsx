import Link from "next/link";
import { business, cityLine, navLinks } from "@/config/business";
import { LogoMark } from "@/components/Logo";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { LangSelect } from "@/components/I18n";
import { Tx, WaPair } from "@/components/Tx";
import { SHELL } from "@/components/ui";

/**
 * Sticky header. Pure CSS + anchor links — zero JavaScript, so it is
 * interactive the moment the HTML arrives.
 */
export function TopBar() {
  return (
    <header className="sticky top-0 z-50">
      {/* Utility strip — the three facts a buyer checks first. */}
      <div className="bg-brand-950 text-brand-100">
        <div className={`${SHELL} flex h-9 min-w-0 items-center justify-between gap-3 text-[0.78rem]`}>
          <p className="flex shrink-0 items-center gap-1.5 font-medium whitespace-nowrap">
            <ClockIcon className="h-3.5 w-3.5 shrink-0 text-accent-400" />
            <span>
              {business.open24x7 ? (
                <Tx en="Open 24/7" ur="چوبیس گھنٹے کھلا" />
              ) : (
                business.hoursLabel
              )}
            </span>
            <span className="mx-1 hidden text-brand-400 sm:inline">•</span>
            <span className="hidden sm:inline">
              <Tx en="Factory direct — no middleman" ur="سیدھا فیکٹری سے" />
            </span>
          </p>
          <p className="flex min-w-0 items-center gap-1.5">
            <PinIcon className="h-3.5 w-3.5 shrink-0 text-accent-400" />
            <span className="truncate">{cityLine}</span>
          </p>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white/95 shadow-bar backdrop-blur-sm supports-[backdrop-filter]:bg-white/85">
        <div className={`${SHELL} flex h-16 min-w-0 items-center justify-between gap-2 sm:gap-3`}>
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 rounded-lg sm:gap-2.5 xl:shrink-0"
            aria-label={`${business.brand} — back to top`}
          >
            <LogoMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-[1.0625rem] font-bold text-ink sm:text-lg">
                {business.brand}
              </span>
              <span className="mt-0.5 truncate text-[0.68rem] font-semibold tracking-[0.1em] text-muted uppercase">
                <Tx en="Shopper bag factory" ur="شاپر بیگ فیکٹری" />
              </span>
            </span>
          </Link>

          {/* shrink-0 + nowrap: without them the 7 labels squeeze and wrap, and
              "How to order" / "Sizes & grades" spill out of the 64px bar. */}
          <nav aria-label="Sections" className="hidden shrink-0 xl:block">
            <ul className="flex items-center">
              {navLinks.map((link) => (
                <li key={link.href} className="shrink-0">
                  <a
                    href={link.href}
                    className="block rounded-full px-2.5 py-2 text-[0.9rem] font-semibold whitespace-nowrap text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-700"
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
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LangSelect />
            <a
              href={`tel:${business.phoneHref}`}
              aria-label={`Call ${business.phoneDisplay}`}
              className="hidden items-center gap-2 rounded-full border-2 border-brand-100 px-4 py-2 text-[0.9rem] font-bold text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-50 lg:inline-flex xl:min-h-11 xl:min-w-11 xl:justify-center xl:px-0"
            >
              <PhoneIcon className="h-4 w-4" />
              <span className="xl:hidden">{business.phoneDisplay}</span>
            </a>
            <WaPair
              ariaUr={`${business.brand} واٹس ایپ`}
              ariaEn={`Chat with ${business.brand} on WhatsApp`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-wa px-2.5 text-[0.9rem] font-bold text-white shadow-[0_6px_16px_-6px_rgb(37_211_102/0.8)] transition-colors hover:bg-wa-dark sm:px-5"
              urLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span className="hidden whitespace-nowrap sm:inline">واٹس ایپ</span>
                </>
              }
              enLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span className="hidden whitespace-nowrap sm:inline">WhatsApp now</span>
                </>
              }
            />
          </div>
        </div>
      </div>
    </header>
  );
}
