import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Poppins } from "next/font/google";
import { business } from "@/config/business";
import { ogImage } from "@/lib/images";
import "./globals.css";

/* Self-hosted at build time by next/font — no request to fonts.googleapis.com,
   no render-blocking stylesheet, no layout shift (size-adjust fallbacks). */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

/* The Urdu line renders in the device's own Urdu/Arabic font (see --font-urdu in
   globals.css). Noto Nastaliq Urdu would look nicer but its Arabic subset is a
   160 KB download for a single line — not worth it on a 2G connection. To turn
   it on anyway: import Noto_Nastaliq_Urdu from next/font/google with
   subsets: ["arabic"], weight: ["500"], display: "swap", preload: false,
   variable: "--font-urdu", and add its .variable to the <html> className. */

const TITLE = "Buy Bulk Polythene Bags in Pakistan | Moonstar Plastics";
const DESCRIPTION = `Moonstar Plastics manufactures polythene bags in bulk at factories in Rahim Yar Khan and Karachi. Wholesale shopper bags by weight, any size or colour, logo printing. WhatsApp ${business.phoneDisplay}.`;

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: TITLE,
    template: `%s | ${business.brand}`,
  },
  description: DESCRIPTION,
  applicationName: business.brand,
  keywords: [
    "buy polythene bags in Pakistan",
    "bulk polythene bags Pakistan",
    "polythene bag supplier Pakistan",
    "polythene bag manufacturer Pakistan",
    "wholesale polythene bags",
    "polythene shopper bags",
    "plastic shopping bags",
    "shopper bag manufacturer Pakistan",
    "polythene bag factory Punjab",
    "custom size shopper bags",
    "wholesale shopper bags Pakistan",
    "printed shopper bags Pakistan",
    "logo printed polythene bags",
    "shopper bags Rahim Yar Khan",
    "polythene bag factory Karachi",
    "Moonstar Plastics WhatsApp",
    "polythene bags Sindh Industrial Trading Estate",
  ],
  authors: [{ name: business.brand }],
  creator: business.brand,
  publisher: business.brand,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    siteName: business.brand,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    locale: "en_PK",
    ...(ogImage
      ? {
          images: [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: "Moonstar Plastics polythene shopper bag factory in Punjab, Pakistan",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    ...(ogImage ? { images: [ogImage] } : {}),
  },
  category: "Manufacturing",
  ...(business.gscVerification || business.bingVerification
    ? {
        verification: {
          ...(business.gscVerification ? { google: business.gscVerification } : {}),
          ...(business.bingVerification ? { other: { "msvalidate.01": business.bingVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102f5c",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ur" data-lang="ur" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-white antialiased">
        <Script id="lang-boot" strategy="beforeInteractive">
          {`(function(){try{var l=localStorage.getItem("moonstar-lang");if(l==="en"||l==="ur"){document.documentElement.setAttribute("data-lang",l);document.documentElement.lang=l==="ur"?"ur":"en";}}catch(e){}})();`}
        </Script>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-800 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          <span className="i18n-ur">مواد پر جائیں</span>
          <span className="i18n-en">Skip to content</span>
        </a>
        {children}
      </body>
    </html>
  );
}
