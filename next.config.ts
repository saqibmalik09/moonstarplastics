import type { NextConfig } from "next";

/**
 * Static export: `next build` writes plain HTML/CSS/JS into `out/`.
 * That folder can be dropped on any host (cPanel, Hostinger, Netlify,
 * Cloudflare Pages, Nginx, S3) — no Node server required.
 */
const nextConfig: NextConfig = {
  output: "export",
  // Emits /index.html style paths so Apache/Nginx/cPanel serve them without rewrites.
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Images are pre-compressed to WebP at build time by scripts/optimize-images.mjs
  // and served through plain <img srcset>, so the Next image optimizer is not used.
  images: { unoptimized: true },
};

export default nextConfig;
