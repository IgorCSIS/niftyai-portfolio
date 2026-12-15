// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Resolve __dirname in an ESM-friendly way. Astro configs are ESM modules
// so the CommonJS __dirname global isn't available; we derive it from
// import.meta.url instead.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Astro config for the NiftyAi portfolio site.
 *
 * Notes for future me:
 * - `site` and `base` matter for GitHub Pages. When deploying to
 *   <user>.github.io/<repo>, the base path must match the repo name or
 *   internal links and asset URLs will 404. If we move to a custom domain
 *   later (niftyai.dev or similar), set `site` to the apex and drop `base`.
 * - View Transitions are enabled per-page via the <ViewTransitions /> tag
 *   in Layout.astro, not here. Astro handles the rest.
 * - Tailwind 3 runs through PostCSS (postcss.config.mjs); Astro loads that
 *   file itself, so there is no Tailwind integration here.
 */
export default defineConfig({
  site: "https://igorcsis.github.io",
  base: "/niftyai-portfolio",
  integrations: [
    // Auto-generates sitemap-index.xml + sitemap-0.xml at build time using
    // the `site` and `base` config above. Search engines (Google, Bing,
    // DuckDuckGo) read this to discover and prioritize pages. robots.txt
    // points to it explicitly.
    sitemap({
      // Set higher priority on the homepage; everything else defaults to 0.7.
      // Last-modified date is auto-detected from file mtimes by the integration.
      changefreq: "weekly",
      priority: 0.7,
    }),
  ],
  vite: {
    build: {
      // Keep min-width media queries. Without this, the CSS minifier in Astro 7
      // rewrites them as (width>=...) range syntax, which Safari before 16.4
      // ignores, so older iPhones would get the mobile layout at every width.
      cssTarget: ["chrome87", "edge88", "firefox78", "safari14"],
    },
    resolve: {
      // Mirror the path aliases in tsconfig.json so Vite resolves them at
      // build time. Without this, TypeScript would happily type-check
      // imports like "@components/Hero.astro" but the actual build would
      // throw "Cannot find module" because Vite doesn't read tsconfig paths.
      alias: {
        "@components": path.resolve(__dirname, "./src/components"),
        "@layouts": path.resolve(__dirname, "./src/layouts"),
        "@styles": path.resolve(__dirname, "./src/styles"),
        "@scripts": path.resolve(__dirname, "./src/scripts"),
      },
    },
  },
});
