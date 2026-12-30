// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Resolve __dirname in an ESM-friendly way. Astro configs are ESM modules
// so the CommonJS __dirname global isn't available; we derive it from
// import.meta.url instead.
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const site = (process.env.SITE_URL ?? "https://niftystudio.pages.dev").replace(/\/$/, "");

function normalizeBase(value) {
  if (!value || value === "/") return "/";
  const withLead = value.startsWith("/") ? value : `/${value}`;
  return withLead.endsWith("/") ? withLead.slice(0, -1) : withLead;
}

const base = normalizeBase(process.env.BASE_PATH ?? "/");
const homeUrl = new URL(base === "/" ? "/" : `${base}/`, `${site}/`).href;

/**
 * Astro config for the Nifty Studio portfolio site.
 *
 * Production lives on Cloudflare Pages at the domain root. SITE_URL and
 * BASE_PATH can override the defaults if a later build needs a subpath.
 */
export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [
    tailwind({
      // Inject the base Tailwind stylesheet ourselves in src/styles/global.css
      // so we can add custom CSS layers alongside it. The integration's
      // default behavior would inject its own and fight ours.
      applyBaseStyles: false,
    }),
    // Auto-generates sitemap-index.xml + sitemap-0.xml at build time using
    // the `site` and `base` config above. Search engines (Google, Bing,
    // DuckDuckGo) read this to discover and prioritize pages. robots.txt
    // points to it explicitly.
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      serialize(item) {
        if (!item.url.endsWith("/")) item.url += "/";
            item.lastmod = new Date().toISOString();
        if (item.url === homeUrl) {
          item.priority = 1;
        }
        return item;
      },
    }),
  ],
  vite: {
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
