import { business, faqs, locations, products, type FactoryLocation } from "@/config/business";
import { ogImage } from "@/lib/images";

/**
 * One JSON-LD @graph for the whole page: Organization, LocalBusiness, WebSite,
 * WebPage, an OfferCatalog of what we manufacture, and the FAQ.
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

function localBusinessNode(
  loc: FactoryLocation,
  orgId: string,
  siteUrl: string,
  imageUrl: string | undefined
) {
  return {
    "@type": ["LocalBusiness", "Store"],
    "@id": `${siteUrl}/#factory-${loc.slug}`,
    name: `${business.brand} — ${loc.city}`,
    parentOrganization: { "@id": orgId },
    url: `${siteUrl}/`,
    description: business.shortDescription,
    telephone: business.phoneHref,
    email: business.email,
    address: postalAddress(loc),
    areaServed: business.areaServed.map((name) => ({ "@type": "Country", name })),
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

export function Schema() {
  const { siteUrl, brand } = business;
  const hq = locations[0];
  const orgId = `${siteUrl}/#organization`;
  const businessId = `${siteUrl}/#localbusiness`;
  const siteId = `${siteUrl}/#website`;
  const imageUrl = ogImage ? `${siteUrl}${ogImage}` : undefined;

  const sameAs = Object.values(business.social).filter(Boolean);
  const hqAddress = postalAddress(hq);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: brand,
      legalName: business.legalName,
      url: `${siteUrl}/`,
      description: business.shortDescription,
      foundingDate: String(business.foundedYear),
      ...(imageUrl ? { logo: { "@type": "ImageObject", url: imageUrl } } : {}),
      address: hqAddress,
      location: [
        { "@id": businessId },
        ...locations.slice(1).map((loc) => ({ "@id": `${siteUrl}/#factory-${loc.slug}` })),
      ],
      areaServed: business.areaServed.map((name) => ({ "@type": "Country", name })),
      knowsLanguage: ["en", "ur"],
      ...(sameAs.length ? { sameAs } : {}),
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: business.phoneHref,
          email: business.email,
          availableLanguage: ["English", "Urdu"],
          areaServed: "PK",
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
      name: `${brand} — polythene shopper bag manufacturer`,
      inLanguage: "en-PK",
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: `Polythene Shopper Bags Manufacturer Pakistan | ${brand}`,
      description: business.shortDescription,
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
        areaServed: business.areaServed.map((name) => ({ "@type": "Country", name })),
        seller: { "@id": orgId },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      inLanguage: "en-PK",
      isPartOf: { "@id": siteId },
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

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
