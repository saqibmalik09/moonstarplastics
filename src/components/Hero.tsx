import Link from "next/link";
import ReactDOM from "react-dom";
import { business, cityLine, gallery, sizesLabel } from "@/config/business";
import { buildSlides } from "@/components/OptimisedImage";
import { Carousel } from "@/components/Carousel";
import {
  ImagePlaceholderIcon,
  PaletteIcon,
  PrinterIcon,
  ScaleIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { SHELL, buttonStyles } from "@/components/ui";

const HIGHLIGHTS = [
  { icon: ScaleIcon, en: "Sold in bulk by weight", ur: "تھوک، وزن کے حساب سے" },
  { icon: PaletteIcon, en: "Any size, any colour", ur: "ہر سائز، ہر رنگ" },
  { icon: PrinterIcon, en: "Logo & name printing", ur: "لوگو اور نام پرنٹنگ" },
  { icon: TruckIcon, en: "Supplied across Pakistan", ur: "پورے پاکستان سپلائی" },
];

export function Hero() {
  const slides = buildSlides(gallery);
  const first = slides[0];

  // Starts the LCP image downloading while the CSS is still being parsed.
  if (first) {
    ReactDOM.preload(first.src, {
      as: "image",
      imageSrcSet: first.srcSet,
      imageSizes: "(min-width: 1024px) 1024px, 100vw",
      fetchPriority: "high",
    });
  }

  return (
    <section id="top" className="hero-grid border-b border-line">
      <div className={`${SHELL} grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:pt-16 lg:pb-10`}>
        <div>
          <p className="mb-4 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1.5 text-xs font-bold tracking-wide text-brand-700 uppercase">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />
            <Tx en={`Manufacturer · ${cityLine}`} ur={`مینوفیکچرر · ${cityLine}`} />
          </p>

          <h1 className="text-[2rem] leading-[1.12] sm:text-[2.5rem] lg:text-[2.9rem]">
            <span className="i18n-en">
              Buy <span className="accent-underline">polythene bags</span> in bulk in Pakistan
            </span>
            <span className="i18n-ur" lang="ur" dir="auto">
              پاکستان میں تھوک <span className="accent-underline">پولی تھین بیگز</span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-body sm:text-lg">
            <Tx
              en={`${business.brand} is a polythene bag manufacturer with factories in Rahim Yar Khan, Punjab and SITE, Karachi. Buy shopper bags and plastic shopping bags in bulk by weight — any size, any colour, logo printing on demand — delivered across Pakistan. WhatsApp ${business.phoneDisplay}.`}
              ur={`${business.brand} رحیم یار خان اور کراچی میں پولی تھین شاپر بیگز بناتی ہے۔ تھوک آرڈر وزن کے حساب سے — ہر سائز، ہر رنگ، اور طلب پر لوگو یا دکان کا نام پرنٹ۔ واٹس ایپ ${business.phoneDisplay}۔`}
            />
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <WaPair
              className={`${buttonStyles.whatsapp} px-6 text-base`}
              urLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5" />
                  واٹس ایپ پر ریٹ پوچھیں
                </>
              }
              enLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5" />
                  Get bulk quote on WhatsApp
                </>
              }
            />
            <Link href="/#sizes" className={`${buttonStyles.outline} px-6`}>
              <Tx en={`View ${sizesLabel.toLowerCase()}`} ur="سائز دیکھیں" />
            </Link>
          </div>
        </div>

        <div>
          {slides.length > 0 ? (
            <Carousel slides={slides} />
          ) : (
            <div className="flex aspect-4/3 w-full flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-brand-200 bg-white text-muted sm:aspect-16/9">
              <ImagePlaceholderIcon className="h-12 w-12" />
              <p className="max-w-xs px-6 text-center text-sm font-medium">
                Add factory-1.jpg … factory-5.jpg to <code>/public/images</code> and rebuild to show your
                photos here.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Trust strip — full width so it reads as a bar, not a bullet list. */}
      <div className={`${SHELL} pb-10 lg:pb-14`}>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-card border border-line bg-white/70 px-5 py-4 text-[0.9rem] font-semibold text-ink-soft shadow-card sm:grid-cols-4 sm:gap-x-6 sm:px-6">
          {HIGHLIGHTS.map(({ icon: Icon, en, ur }) => (
            <li key={en} className="flex items-center gap-2.5">
              <Icon className="h-5 w-5 shrink-0 text-brand-600" />
              <Tx en={en} ur={ur} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
