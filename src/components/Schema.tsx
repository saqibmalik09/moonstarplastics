import { business, faqs, locations, products, type FactoryLocation } from "@/config/business";
import { ogImage } from "@/lib/images";

/**
 * One JSON-LD @graph: Organization + Manufacturer, LocalBusiness, WebSite,
 * WebPage, OfferCatalog, and (on the homepage) FAQPage.
 *
 * Deliberately omitted: price, ratings and reviews. Rates are quoted per order
 * on WhatsApp rather than published, and the reviews are not independently
 * verifiable — marking either up invites a Google manual action. Everything
 * else is built from business.ts, so empty fields disappear instead of
 * becoming fake data.
 */
function postalAddress(loc: FactoryLocation) {
  const street = [loc.plusCode, loc.street, loc.landmark].filter(Boolean).join(", ");
  return {
    "@type": "PostalAddress",
    ...(street ? { streetAddress: street } : {}),
    ...(loc.city ? { addressLocality: loc.city } : {}),
    addressRegion: loc.region,
    ...(loc.postalCode ? { postalCode: loc.postalCode } : {}),
    addressCountry: loc.countryCode,
  };
}

function areaServed() {
  return [
    ...business.areaServed.map((name) => ({ "@type": "Country", name })),
    ...business.servedCities.map((name) => ({ "@type": "City", name })),
  ];
}

function localBusinessNode(
  loc: FactoryLocation,
  orgId: string,
  siteUrl: string,
  imageUrl: string | undefined
) {
  return {
    "@type": ["LocalBusiness", "Manufacturer"],
    "@id": `${siteUrl}/#factory-${loc.slug}`,
    name: `${business.brand} — ${loc.city}`,
    parentOrganization: { "@id": orgId },
    url: `${siteUrl}/`,
    description: business.googleDescription,
    telephone: business.phoneHref,
    email: business.email,
    address: postalAddress(loc),
    areaServed: areaServed(),
    currenciesAccepted: "PKR",
    ...(imageUrl ? { image: imageUrl } : {}),
    ...(loc.mapsUrl ? { hasMap: loc.mapsUrl } : {}),
    ...(loc.latitude && loc.longitude
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: loc.latitude,
            longitude: loc.longitude,
          },
        }
      : {}),
    ...(business.open24x7
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          ],
        }
      : {}),
  };
}

export function Schema({
  pageTitle,
  pagePath = "/",
  pageDescription,
  includeFaq = true,
}: {
  pageTitle?: string;
  pagePath?: string;
  pageDescription?: string;
  includeFaq?: boolean;
} = {}) {
  const { siteUrl, brand } = business;
  const hq = locations[0];
  const orgId = `${siteUrl}/#organization`;
  const businessId = `${siteUrl}/#localbusiness`;
  const siteId = `${siteUrl}/#website`;
  const pageUrl = `${siteUrl}${pagePath}`;
  const imageUrl = ogImage ? `${siteUrl}${ogImage}` : undefined;

  const sameAs = Object.values(business.social).filter(Boolean);
  const hqAddress = postalAddress(hq);
  const description = pageDescription || business.googleDescription;

  const graph: Record<string, unknown>[] = [
    {
      "@type": ["Organization", "Manufacturer"],
      "@id": orgId,
      name: brand,
      legalName: business.legalName,
      url: `${siteUrl}/`,
      description: business.googleDescription,
      foundingDate: String(business.foundedYear),
      telephone: business.phoneHref,
      email: business.email,
      ...(imageUrl ? { logo: { "@type": "ImageObject", url: imageUrl } } : {}),
      address: hqAddress,
      location: [
        { "@id": businessId },
        ...locations.slice(1).map((loc) => ({ "@id": `${siteUrl}/#factory-${loc.slug}` })),
      ],
      areaServed: areaServed(),
      knowsLanguage: ["en", "ur"],
      knowsAbout: [
        "polythene bags",
        "polythene shopper bags",
        "plastic shopping bags",
        "bulk polythene bags Pakistan",
        "wholesale polythene bags",
        "printed shopper bags",
        "custom size polythene bags",
      ],
      ...(sameAs.length ? { sameAs } : {}),
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: business.phoneHref,
          email: business.email,
          availableLanguage: ["English", "Urdu"],
          areaServed: "PK",
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        },
      ],
    },
    /* Keep #localbusiness as the HQ node so existing citations still resolve. */
    { ...localBusinessNode(hq, orgId, siteUrl, imageUrl), "@id": businessId, name: brand },
    ...locations.slice(1).map((loc) => localBusinessNode(loc, orgId, siteUrl, imageUrl)),
    {
      "@type": "WebSite",
      "@id": siteId,
      url: `${siteUrl}/`,
      name: `${brand} — bulk polythene bags manufacturer Pakistan`,
      inLanguage: "en-PK",
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle || `Buy bulk polythene bags in Pakistan | ${brand}`,
      description,
      isPartOf: { "@id": siteId },
      about: { "@id": orgId },
      inLanguage: "en-PK",
      ...(imageUrl ? { primaryImageOfPage: { "@type": "ImageObject", url: imageUrl } } : {}),
    },
    {
      "@type": "OfferCatalog",
      "@id": `${siteUrl}/#catalog`,
      name: `${brand} polythene bag products`,
      itemListElement: products.map((product, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Product",
          name: product.name,
          description: product.summary,
          category: "Polythene shopper bags",
          brand: { "@id": orgId },
          material: "Polythene",
          manufacturer: { "@id": orgId },
        },
        availability: "https://schema.org/InStock",
        areaServed: areaServed(),
        seller: { "@id": orgId },
      })),
    },
  ];

  if (includeFaq) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      inLanguage: "en-PK",
      isPartOf: { "@id": siteId },
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is escaped for the one character that can break
      // out of a <script> block.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
