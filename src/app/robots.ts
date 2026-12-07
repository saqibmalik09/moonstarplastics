import type { MetadataRoute } from "next";
import { business } from "@/config/business";

// Required by `output: 'export'` — emits a real robots.txt file at build time.
export const dynamic = "force-static";

/**
 * Explicit allow for the bots that put pages into ChatGPT, Gemini, Perplexity
 * and Copilot answers. A blanket "*" is not enough if a WAF later blocks
 * unknown agents — name the ones that matter for generative SEO.
 */
export default function robots(): MetadataRoute.Robots {
  const allowAll = { allow: "/" as const };
  return {
    rules: [
      { userAgent: "*", ...allowAll },
      { userAgent: "OAI-SearchBot", ...allowAll },
      { userAgent: "ChatGPT-User", ...allowAll },
      { userAgent: "GPTBot", ...allowAll },
      { userAgent: "Google-Extended", ...allowAll },
      { userAgent: "Googlebot", ...allowAll },
      { userAgent: "Bingbot", ...allowAll },
      { userAgent: "PerplexityBot", ...allowAll },
      { userAgent: "ClaudeBot", ...allowAll },
      { userAgent: "Applebot-Extended", ...allowAll },
    ],
    sitemap: `${business.siteUrl}/sitemap.xml`,
    host: business.siteUrl,
  };
}
