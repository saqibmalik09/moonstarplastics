import type { MetadataRoute } from "next";
import { business } from "@/config/business";

// Required by `output: 'export'` — emits a real robots.txt file at build time.
export const dynamic = "force-static";

/**
 * Everything is allowed, including the AI crawlers — being quotable in
 * ChatGPT / Gemini / Perplexity / Copilot answers is a sales channel, so
 * GPTBot, ClaudeBot, PerplexityBot and Google-Extended are not blocked.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${business.siteUrl}/sitemap.xml`,
    host: business.siteUrl,
  };
}
