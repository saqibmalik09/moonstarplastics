import next from "eslint-config-next";

const config = [
  {
    ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts"],
  },
  ...next,
  {
    rules: {
      // This site is a static export with no image optimizer at runtime.
      // Photos are pre-compressed to responsive WebP by scripts/optimize-images.mjs
      // and served through plain <img srcset>, which ships less JS than
      // next/image and works on any static host. See next.config.ts.
      "@next/next/no-img-element": "off",
    },
  },
];

export default config;
