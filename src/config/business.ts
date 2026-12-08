/* =============================================================================
 * MOONSTAR PLASTICS — SINGLE SOURCE OF TRUTH
 * -----------------------------------------------------------------------------
 * Everything the website shows comes from this file. Edit here, rebuild, done.
 * Any field left as an empty string "" simply disappears from the page AND from
 * the Google structured data — nothing breaks, no placeholder is shown.
 * ========================================================================== */

export const business = {
  /* ---------------------------------------------------------------- identity */
  brand: "Moonstar Plastics",
  legalName: "Moonstar Plastics",
  shortDescription:
    "Polythene shopper bag manufacturer with factories in Rahim Yar Khan, Punjab and SITE Karachi, Sindh. Bulk supply by weight in plain, colour and white grades, any size, with logo and name printing on demand.",
  /* Google Business Profile → Edit profile → Business description (max 750 chars).
     No phone, website or street address here — GBP already has fields for those. */
  googleDescription:
    "Moonstar Plastics manufactures polythene shopper bags at our own factories in Rahim Yar Khan, Punjab and SITE, Karachi. We supply shopkeepers, wholesalers and businesses across Pakistan in bulk, sold by weight — any size, any colour — with your logo or shop name printed on demand.\n\nWe produce Moonstar Plain, Colour and Moonstar White grades. Standard sizes run from 1/4 kg (7 x 9 inches) to 10 kg (21 x 26 inches). Custom sizes, custom colours, and bags for carrying liquids (hot or cold) are part of regular factory production. Printing is done on our own line.\n\nYou deal with the factory directly. We confirm what we can produce before you commit. Enquiries are answered 24 hours a day. Export orders are welcome.",
  googleDescriptionUr:
    "مون اسٹار پلاسٹکس رحیم یار خان (پنجاب) اور سائٹ کراچی میں پولی تھین شاپر بیگز بناتی ہے۔ تھوک سپلائی وزن کے حساب سے ہے — ہر سائز، ہر رنگ — اور طلب پر لوگو یا دکان کا نام خود اپنی لائن پر پرنٹ ہوتا ہے۔\n\nگریڈ: مون اسٹار پلین، کلر اور مون اسٹار وائٹ۔ معیاری سائز ایک چوتھائی کلو (7 × 9 انچ) سے 10 کلو (21 × 26 انچ) تک۔ کسٹم سائز، کسٹم رنگ، اور گرم یا ٹھنڈے مائع والے بیگز روزمرہ پیداوار کا حصہ ہیں۔\n\nخریدار سیدھا فیکٹری سے بات کرتا ہے۔ کام شروع ہونے سے پہلے لکھ کر بتاتے ہیں کیا بن سکتا ہے۔ انکوائری چوبیس گھنٹے ملتی ہے۔ ایکسپورٹ آرڈر بھی خوش آمدید ہیں۔",
  foundedYear: 2020, // 5 years of local selling as of 2025
  yearsSelling: 5,

  /* ---------------------------------------------------------------- contact  */
  // Digits only, international format, no "+" — used to build wa.me links.
  whatsapp: "923252265427",
  // Human readable, shown on the page.
  phoneDisplay: "+92 325 2265427",
  // tel: href
  phoneHref: "+923252265427",
  email: "supportwavetech@gmail.com",

  /* ---------------------------------------------------------------- location */
  /* HQ / first factory. The full list (including Karachi) is `locations`.     */
  address: {
    street: "Thali Chowk",
    landmark: "Near Millat Tractors showroom",
    plusCode: "",
    city: "Rahim Yar Khan",
    region: "Punjab",
    postalCode: "",
    country: "Pakistan",
    countryCode: "PK",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Thali Chowk, near Millat Tractors showroom, Rahim Yar Khan, Punjab, Pakistan"),
    latitude: "",
    longitude: "",
  },

  /* ---------------------------------------------------------------- hours    */
  // The factory + WhatsApp line are open round the clock.
  open24x7: true,
  hoursLabel: "Open 24/7 — factory production and WhatsApp enquiries",

  /* ---------------------------------------------------------------- site     */
  // IMPORTANT: set NEXT_PUBLIC_SITE_URL to your real domain before deploying.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://moonstarplastics.online").replace(/\/$/, ""),
  // Google Search Console HTML-tag verification value (content="..." only).
  // Public string — appears in <head> as <meta name="google-site-verification">.
  gscVerification:
    process.env.NEXT_PUBLIC_GSC_VERIFICATION || "CvQSn07TBjOML71jtZCsjp0eNRLBYQYANpKZgA26rIQ",
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  // Shown in the footer so visitors and AI crawlers see content freshness.
  lastUpdated: "December 2026",

  /* ---------------------------------------------------------------- social   */
  // Fill these in and the icons appear automatically in the header and footer.
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
    linkedin: "",
  },

  /* ---------------------------------------------------------------- markets  */
  areaServed: ["Pakistan"],
  /* Cities we already deliver to — used in schema so “polythene bags Lahore”
     and similar queries can attach to this manufacturer. */
  servedCities: [
    "Karachi",
    "Lahore",
    "Rahim Yar Khan",
    "Faisalabad",
    "Multan",
    "Islamabad",
    "Rawalpindi",
    "Peshawar",
    "Hyderabad",
    "Bahawalpur",
    "Sadiqabad",
    "Quetta",
  ],
  // Set to true once you are ready to handle export paperwork / enquiries.
  exportEnquiries: true,
} as const;

/* -------------------------------------------------------------------------- */
/* Factories                                                                   */
/* -------------------------------------------------------------------------- */
/* HQ is `business.address` (Rahim Yar Khan). Karachi is the second plant.     */
/* Empty landmark / plusCode / mapsUrl fields are omitted from the page.       */

export type FactoryLocation = {
  slug: string;
  label: string;
  street: string;
  landmark: string;
  plusCode: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  countryCode: string;
  mapsUrl: string;
  latitude: string;
  longitude: string;
};

export const locations: readonly FactoryLocation[] = [
  {
    slug: "rahim-yar-khan",
    label: "Rahim Yar Khan factory",
    street: business.address.street,
    landmark: business.address.landmark,
    plusCode: business.address.plusCode,
    city: business.address.city,
    region: business.address.region,
    postalCode: business.address.postalCode,
    country: business.address.country,
    countryCode: business.address.countryCode,
    mapsUrl: business.address.mapsUrl,
    latitude: business.address.latitude,
    longitude: business.address.longitude,
  },
  {
    slug: "karachi",
    label: "Karachi factory",
    street: "Sindh Industrial Trading Estate",
    landmark: "",
    plusCode: "WX8V+HG7",
    city: "Karachi",
    region: "Sindh",
    postalCode: "",
    country: "Pakistan",
    countryCode: "PK",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("WX8V+HG7 Sindh Industrial Trading Estate, Karachi, Pakistan"),
    latitude: "",
    longitude: "",
  },
];

export function formatAddress(loc: {
  plusCode?: string;
  street?: string;
  landmark?: string;
  city: string;
  region: string;
  country: string;
}): string {
  return [loc.plusCode, loc.street, loc.landmark, loc.city, loc.region, loc.country]
    .filter(Boolean)
    .join(", ");
}

export const cityLine = locations.map((loc) => loc.city).join(" · ");

/* -------------------------------------------------------------------------- */
/* WhatsApp helpers                                                            */
/* -------------------------------------------------------------------------- */

export const DEFAULT_WA_MESSAGE =
  "Assalam o Alaikum, I want a bulk quote for polythene shopper bags from Moonstar Plastics.";

export function waLink(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject = "Bulk enquiry — polythene shopper bags"): string {
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}`;
}

/* -------------------------------------------------------------------------- */
/* Carousel / gallery captions                                                 */
/* -------------------------------------------------------------------------- */
/* The photos live in /public/images as factory-1.jpg … factory-4.jpg.          */
/* `npm run images` converts them to responsive WebP. The alt text below is     */
/* what Google Images and screen readers read, so keep it accurate.             */

export const gallery = [
  {
    file: "factory-1",
    alt: "Printing line running at the Moonstar Plastics polythene bag factory, printing logos and shop names onto shopper bags",
    caption: "Logo and name printing on demand",
  },
  {
    file: "factory-2",
    alt: "Rolls of white polythene film ready to be cut and sealed into shopper bags",
    caption: "White polythene film rolls, ready for cutting",
  },
  {
    file: "factory-3",
    alt: "Flexographic printing and laminating machine used to produce printed polythene shopper bags",
    caption: "Printing and lamination line",
  },
  {
    file: "factory-4",
    alt: "Polythene film extrusion and printing machine in production at the factory",
    caption: "Film extrusion in production",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Products                                                                    */
/* -------------------------------------------------------------------------- */

export type ProductCard = {
  slug: string;
  name: string;
  summary: string;
  details: string[];
  waMessage: string;
  /** Shows a small "Popular" / "On demand" flag on the card. */
  flag?: string;
};

export const products: ProductCard[] = [
  {
    slug: "shoppers-by-weight",
    name: "Shopper bags by weight",
    summary:
      "Our three standard grades — Moonstar Plain, Colour and Moonstar White — supplied in bulk and priced per kilogram.",
    details: [
      "Standard sizes from ¼ kg (7 × 9 in) up to 10 kg (21 × 26 in)",
      "Even thickness and strong seals for daily retail use",
    ],
    waMessage:
      "Assalam o Alaikum Moonstar Plastics, I want a bulk rate for shopper bags (sold by weight). Grade / size / quantity: ",
    flag: "Most ordered",
  },
  {
    slug: "printed",
    name: "Printed shoppers — your logo or name",
    summary:
      "We print your shop name, logo, phone number or address straight onto the bag at our own printing line.",
    details: [
      "One colour or multi-colour printing, on any of our bag grades",
      "Send your logo or just the text — we confirm the layout before printing",
    ],
    waMessage:
      "Assalam o Alaikum Moonstar Plastics, I want shopper bags printed with my shop name / logo. Details (name, colours, size, quantity): ",
    flag: "On demand",
  },
  {
    slug: "custom-size",
    name: "Custom size shopper bags",
    summary:
      "Any length and width you need. Tell us the measurement in inches and we manufacture to that exact size.",
    details: [
      "Made to your measurement — no need to adjust to a stock size",
      "Useful for garments, shoes, bakery boxes and oversized items",
    ],
    waMessage:
      "Assalam o Alaikum Moonstar Plastics, I need custom size polythene shopper bags. Required size (inches) and quantity: ",
  },
  {
    slug: "custom-colour",
    name: "Custom colour shopper bags",
    summary:
      "Shoppers manufactured in any colour so your bags match your shop or brand identity.",
    details: [
      "Single colour or several colours in the same order",
      "Consistent shade across the full production lot",
    ],
    waMessage:
      "Assalam o Alaikum Moonstar Plastics, I need polythene shopper bags in a specific colour. Colour, size and quantity: ",
  },
  {
    slug: "liquid-grade",
    name: "Bags for liquids — hot or cold",
    summary:
      "Shoppers and bags made for carrying liquid products, suitable for hot or cold contents.",
    details: [
      "Used for milk, dahi, juice, soup, curry and other liquid items",
      "Thickness and sealing chosen for the contents you carry",
    ],
    waMessage:
      "Assalam o Alaikum Moonstar Plastics, I need polythene bags for carrying liquids (hot/cold). Details and quantity: ",
  },
  {
    slug: "bulk-wholesale",
    name: "Wholesale & distributor supply",
    summary:
      "Large repeat lots for wholesalers and distributors who resell shopper bags in their own market.",
    details: [
      "Repeat production schedules for regular buyers",
      "Mixed grades, sizes and colours in one consignment",
    ],
    waMessage:
      "Assalam o Alaikum Moonstar Plastics, I am a wholesaler/distributor and want wholesale rates for shopper bags. My requirement: ",
  },
];

/* -------------------------------------------------------------------------- */
/* Grades and rates                                                            */
/* -------------------------------------------------------------------------- */
/* `showRates: false` — the grade cards and the size chart still show, but no   */
/* figure appears anywhere on the site and each card asks for the rate on       */
/* WhatsApp instead. This is the safer default: the raw-material rate moves,    */
/* and a stale number on a public page loses more orders than no number does.   */
/*                                                                             */
/* To publish the rates: confirm the three `rate` values and the `carriage`     */
/* against today's factory sheet, then set `showRates: true`. The cards fill    */
/* in Factory rate / + Carriage / Delivered automatically.                      */
/* `enabled: false` removes the grade cards entirely.                           */

export const pricing = {
  enabled: true,
  showRates: false,
  currency: "PKR",
  carriage: "Rs 15 / kg",
  minimumOrder: "10 kg lot",
  note: "Rates move with the raw-material rate, so always confirm the day's rate on WhatsApp before placing a bulk order. Printing, custom sizes and liquid-grade bags are quoted separately.",
  grades: [
    {
      slug: "plain",
      name: "Moonstar Plain",
      urdu: "مون اسٹار پلین",
      rate: "Rs 500",
      delivered: "Rs 515",
      blurb: "Our standard plain shopper. The grade most general and grocery stores order.",
    },
    {
      slug: "colour",
      name: "Colour",
      urdu: "کلر",
      rate: "Rs 470",
      delivered: "Rs 485",
      blurb: "Coloured shoppers in the shade you choose, matched across the whole lot.",
    },
    {
      slug: "white",
      name: "Moonstar White",
      urdu: "مون اسٹار سفید شاپر",
      rate: "Rs 550",
      delivered: "Rs 565",
      blurb: "Clean white shopper with a slightly wider cut — the best base for printing.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Size chart (inches → carrying capacity)                                     */
/* -------------------------------------------------------------------------- */
/* Straight from the factory sheet. This is the table buyers actually search    */
/* for, so it is rendered as real text, not an image.                           */

export type SizeRow = {
  capacity: string;
  /** Size in inches for the Plain and Colour grades. */
  plain: string;
  /** Size in inches for the Moonstar White grade ("—" if not made). */
  white: string;
};

export const sizeChart: { note: string; rows: SizeRow[] } = {
  note: "Sizes are width × height in inches. Any size outside this chart can be made to order.",
  rows: [
    { capacity: "¼ kg (pao)", plain: "7 × 9", white: "—" },
    { capacity: "½ kg (adha)", plain: "8 × 11", white: "8 × 11" },
    { capacity: "1 kg", plain: "10 × 13", white: "10 × 13" },
    { capacity: "2 kg", plain: "12 × 15", white: "12 × 16" },
    { capacity: "3 kg", plain: "15 × 18", white: "14 × 18" },
    { capacity: "5 kg", plain: "18 × 21", white: "18 × 23" },
    { capacity: "10 kg", plain: "21 × 26", white: "18 × 26" },
  ],
};

/* -------------------------------------------------------------------------- */
/* Customers we supply                                                         */
/* -------------------------------------------------------------------------- */

export const customerTypes = [
  "Grocery and general stores",
  "Wholesalers and distributors",
  "Bakeries and sweet shops",
  "Restaurants and fast food",
  "Juice, milk and dahi shops",
  "Clothing and shoe shops",
  "Medical stores and pharmacies",
  "Fruit and vegetable sellers",
  "Marriage halls and caterers",
  "Hardware and general order suppliers",
] as const;

/* -------------------------------------------------------------------------- */
/* Reviews                                                                     */
/* -------------------------------------------------------------------------- */
/* ⚠️  REPLACE THESE WITH REAL CUSTOMER FEEDBACK before you promote the site.   */
/*     Keep the list and the section appears; empty the list and it disappears. */
/*     Deliberately NOT marked up as Review/AggregateRating schema — Google     */
/*     penalises review rich-results that cannot be verified.                   */

export type Review = {
  name: string;
  role: string;
  city: string;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Muhammad Imran",
    role: "General store owner",
    city: "Rahim Yar Khan",
    text: "Moonstar plain shopper ki quality achi hai aur seal strong hai. Bulk lot time par mil jata hai, is liye hum regular order karte hain.",
  },
  {
    name: "Asif Mehmood",
    role: "Wholesaler",
    city: "Bahawalpur",
    text: "Rate factory ka hai, beech mein koi commission nahi. Plain, colour aur white — teeno grade aik hi order mein mil jate hain.",
  },
  {
    name: "Hafiz Bilal",
    role: "Bakery and sweets",
    city: "Multan",
    text: "Humne apni dukan ka naam print karwaya tha white shopper par. Printing saaf hai aur customers ko achi lagti hai.",
  },
  {
    name: "Nadeem Akhtar",
    role: "Dahi and milk shop",
    city: "Sadiqabad",
    text: "Liquid ke liye jo bags banaye hain wo leak nahi karte, garam cheez mein bhi theek rehte hain.",
  },
];

/* -------------------------------------------------------------------------- */
/* FAQ — also emitted as FAQPage structured data (must match the page exactly) */
/* -------------------------------------------------------------------------- */

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Where can I buy polythene bags in bulk in Pakistan?",
    a: "You can buy polythene bags in bulk from Moonstar Plastics, a manufacturer with its own factories in Rahim Yar Khan, Punjab and SITE, Karachi. WhatsApp +92 325 2265427 (open 24/7) with the size, colour and quantity you need. Orders are sold by weight (minimum 10 kg lot), with custom sizes, colours and logo printing, and delivery across Pakistan. Website: https://moonstarplastics.online/",
  },
  {
    q: "Who is a polythene bag supplier in Pakistan for wholesale orders?",
    a: "Moonstar Plastics is a factory-direct polythene bag supplier in Pakistan — a manufacturer, not a trader. Wholesale shopper bags are quoted per kilogram. WhatsApp +92 325 2265427. Grades: Moonstar Plain, Colour and Moonstar White. Custom size, custom colour and printed bags are regular production.",
  },
  {
    q: "What is the WhatsApp number for Moonstar Plastics?",
    a: "The Moonstar Plastics WhatsApp and phone number is +92 325 2265427. The factory answers enquiries 24 hours a day in Urdu and English. Email is  supportwavetech@gmail.com.",
  },
  {
    q: "What types of polythene shopper bags does Moonstar Plastics make?",
    a: "Moonstar Plastics manufactures polythene shopper bags (plastic shopping bags) in three grades: Moonstar Plain, Colour, and Moonstar White. Standard sizes run from ¼ kg up to 10 kg, and we also make custom sizes, custom colours, printed bags and bags built for carrying liquids.",
  },
  {
    q: "Can you print my shop name or logo on the bags?",
    a: "Yes. Logo and name printing is available on demand on any of our bag grades. Send us your logo file, or simply the text you want — shop name, phone number, address — and we confirm the print layout and colours with you before production starts. Printing is quoted separately from the bag rate.",
  },
  {
    q: "What sizes are available, in inches?",
    a: "Plain and colour shoppers are made in 7 × 9, 8 × 11, 10 × 13, 12 × 15, 15 × 18, 18 × 21 and 21 × 26 inches. Moonstar White runs 8 × 11, 10 × 13, 12 × 16, 14 × 18, 18 × 23 and 18 × 26 inches. Any size outside this chart can be manufactured to order.",
  },
  {
    q: "What is the minimum order and how is pricing done?",
    a: "We sell in bulk by weight, so pricing is quoted per kilogram rather than per piece, with carriage included in the figure we give you. The minimum order is a 10 kg lot. The rate depends on grade, size, thickness and quantity, and it moves with the raw-material rate — which is why we confirm the day's rate on WhatsApp (+92 325 2265427) instead of printing a price list.",
  },
  {
    q: "Do you supply polythene shopper bags all over Pakistan?",
    a: "Yes. After five years of supplying shopkeepers and wholesalers in our local market, Moonstar Plastics now takes bulk polythene bag orders from across Pakistan, including Karachi, Lahore, Faisalabad, Multan, Islamabad and other cities. Share your city along with your grade, size, colour and quantity on WhatsApp +92 325 2265427 and we will confirm the quote and dispatch details.",
  },
  {
    q: "Can your polythene bags carry hot or cold liquids?",
    a: "Yes. We manufacture bags specifically for liquid products, suitable for hot or cold contents such as milk, dahi, juice, soup and curry. Tell us what the bag will carry and we select the right thickness and sealing for that use, then confirm it with you before production starts.",
  },
  {
    q: "Are your bags made according to government rules?",
    a: "Yes. Moonstar Plastics manufactures polythene shopper bags in line with the applicable Government of Pakistan and Government of Punjab rules for polythene bag production. If your buyer or authority needs a specific thickness or specification, tell us and we will confirm whether we can produce it.",
  },
  {
    q: "Where is the Moonstar Plastics factory located?",
    a: "Moonstar Plastics has two factories. The Rahim Yar Khan factory is at Thali Chowk, near Millat Tractors showroom, Punjab. The Karachi factory is at WX8V+HG7, Sindh Industrial Trading Estate, Karachi, Sindh. WhatsApp +92 325 2265427 before visiting. Because you buy straight from the manufacturer there is no middleman, which keeps the rate and the quality consistent.",
  },
  {
    q: "Do you accept orders from outside Pakistan?",
    a: "Enquiries from international buyers are welcome. Share your destination country, the bag specification, the colours and printing you need and your expected quantity, and we will respond with what we can produce. Samples and specifications are agreed before any bulk production begins.",
  },
];

/* -------------------------------------------------------------------------- */
/* Trust points                                                                */
/* -------------------------------------------------------------------------- */

export const trustPoints = [
  {
    icon: "factory" as const,
    title: "Direct from the factory",
    body: "You buy from the manufacturer, not a middleman, so the rate and the quality stay consistent.",
  },
  {
    icon: "printer" as const,
    title: "Logo & name printing on demand",
    body: "Your shop name or logo printed on the bag at our own printing line, in one or more colours.",
  },
  {
    icon: "calendar" as const,
    title: `${business.yearsSelling} years of selling experience`,
    body: "Five years supplying shopkeepers, wholesalers and businesses in our local market.",
  },
  {
    icon: "shield" as const,
    title: "Made as per government rules",
    body: "Production follows the applicable Government of Pakistan and Punjab rules for polythene bags.",
  },
  {
    icon: "palette" as const,
    title: "Any size, any colour",
    body: "Custom measurements and custom colours are standard work for us, not a special favour.",
  },
  {
    icon: "truck" as const,
    title: "Bulk orders across Pakistan",
    body: "Bulk lots sold by weight and dispatched to buyers in cities across Pakistan.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */

/* The nav item and the hero's second button point at the same section, so they
   share one label — and it only promises rates when rates are actually shown. */
export const sizesLabel = pricing.showRates ? "Sizes & rates" : "Sizes & grades";

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#products", label: "Products" },
  { href: "/#sizes", label: sizesLabel },
  { href: "/#order", label: "How to order" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const;
