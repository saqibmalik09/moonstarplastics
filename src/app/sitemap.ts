import type { MetadataRoute } from "next";
import { business } from "@/config/business";

// Required by `output: 'export'` — emits a real sitemap.xml file at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${business.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
