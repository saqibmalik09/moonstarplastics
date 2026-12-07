import type { Metadata, Viewport } from "next";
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

const TITLE = "Polythene Shopper Bags Manufacturer Pakistan | Moonstar Plastics";
const DESCRIPTION =
  "Moonstar Plastics, polythene shopper bag factories in Rahim Yar Khan and Karachi. Bulk plastic shopping bags by weight, any size or colour, with logo printing on demand. WhatsApp +92 325 2265427.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: business.brand,
  keywords: [
    "polythene shopper bags",
    "plastic shopping bags",
    "shopper bag manufacturer Pakistan",
    "polythene bag factory Punjab",
    "custom size shopper bags",
    "bulk polythene bags",
    "wholesale shopper bags Pakistan",
    "printed shopper bags Pakistan",
    "logo printed polythene bags",
    "shopper bags Rahim Yar Khan",
    "polythene bag factory Karachi",
    "shopper bags SITE Karachi",
    "polythene bags Sindh Industrial Trading Estate",
  ],
  authors: [{ name: business.brand }],
  creator: business.brand,
  publisher: business.brand,
  alternates: { canonical: "/" },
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-white antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-800 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
