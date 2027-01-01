<div align="center">

<img src="public/images/og-image.png" alt="Nifty Studio: brand and websites for local businesses that want more calls" width="100%" />

# Nifty Studio

**Brand and websites for local businesses that want more calls.**

Custom logos, brand systems, interactive websites, local SEO, AI Search setup, and Python workflow automation for businesses in El Cajon, East County, and San Diego.

### [niftystudio.pages.dev](https://niftystudio.pages.dev/)

[Get a fixed quote](https://niftystudio.pages.dev/#contact) · [Selected work](https://niftystudio.pages.dev/#work) · [Services](https://niftystudio.pages.dev/#services) · [Packages](https://niftystudio.pages.dev/#packages)

![Astro](https://img.shields.io/badge/Astro-4-090807?style=flat-square&logo=astro&logoColor=FF4D1A)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-090807?style=flat-square&logo=tailwindcss&logoColor=FF4D1A)
![TypeScript](https://img.shields.io/badge/TypeScript-5-090807?style=flat-square&logo=typescript&logoColor=FF4D1A)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Live-FF4D1A?style=flat-square&logo=cloudflarepages&logoColor=090807)
![License](https://img.shields.io/badge/License-MIT-090807?style=flat-square)

</div>

## What Nifty Studio is

Nifty Studio is the design and engineering studio of Igor Lima, based in El Cajon, California. Every project comes with a fixed quote, direct communication in English, Portuguese, or Spanish, and full ownership of all source files, logos, and code at handover.

Contact: [niftystudiodesigns@gmail.com](mailto:niftystudiodesigns@gmail.com)

## Services and prices

All prices on the live site read from a single source of truth in `src/data/prices.ts`. Update this table when that file changes.

**Custom work, from scratch.** A range first, then a fixed quote.

| Service or package | Range | Typical timeline |
|---|---|---|
| Brand + Vector Logo Kit | $800 to $1,400 | 4 to 6 days |
| Interactive Flagship Site | $1,800 to $3,200 | 5 to 8 days |
| Local SEO + AI Search Setup | $800 to $1,500 | 4 to 7 days |
| Brand + Flagship Site package | $2,400 to $4,200 | About 10 to 14 days |
| Full Local Authority package | $3,000 to $5,400 | About 2 to 3 weeks |
| Custom automation build | $2,500 to $6,000 | Two to four weeks |

**Set scope.** One fixed price.

| Product or service | Price | Terms |
|---|---|---|
| Instant Lead Response, installed | $1,250 | One time |
| Review Ask, installed | $750 | One time |
| Both tools together | $1,800 | One time |
| Automation audit | $750 | Credited toward the first build |
| Care, monthly plan (optional) | $149/mo | Month to month, up to 30 minutes of edits |
| Growth, monthly plan (optional) | $349/mo | Month to month, up to 2 hours of work |
| Partner, monthly plan (optional) | $749/mo | Month to month, up to 5 hours of work |

## Stack

| Layer | Choice |
|---|---|
| Static site generator | Astro 4 |
| Styling | Tailwind CSS 3 plus scoped section stylesheets |
| Typed data and scripts | TypeScript 5 (`src/data/site.ts` for copy, `src/data/prices.ts` for prices) |
| Fonts | Self-hosted WOFF2 (Clash Display, Satoshi, Geist Mono; licenses in `public/fonts/LICENSES/`) |
| Media | Local WebP plates and sprites with lazy loading below the fold |
| Contact form | Web3Forms POST with hidden brief fields and honeypot |
| Hosting | Cloudflare Pages (`https://niftystudio.pages.dev/`) |
| Structured data | JSON-LD (`Person`, `ProfessionalService`, `FAQPage`) |

## Local development and build

Requires Node 20 or newer.

```bash
npm ci

# Start local dev server at http://localhost:4321/
npm run dev

# Build static output to dist/
npm run build

# Preview the production build locally
npm run preview
```

## Deployment notes

- **Production host:** Cloudflare Pages at `https://niftystudio.pages.dev/`.
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variables:** `SITE_URL=https://niftystudio.pages.dev` (also set as the default in `astro.config.mjs`).
- **Legacy GitHub Pages URL:** `https://igorcsis.github.io/niftyai-portfolio/` is retired in favor of `https://niftystudio.pages.dev/`. A static redirect (`index.html` and `404.html`) is prepared for the `gh-pages` branch so old links forward cleanly without requiring GitHub Actions.

## Project structure

```
niftyai-portfolio/
├── public/
│   ├── fonts/               # Self-hosted WOFF2 fonts loaded once site-wide
│   ├── images/
│   │   ├── og-image.png     # Social preview card (1200x630)
│   │   ├── sections/        # Optimized WebP plates and sprites per section
│   │   └── work/            # Project thumbnails
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   └── og-image.html        # Source HTML for public/images/og-image.png
├── src/
│   ├── components/
│   │   ├── Nav.astro        # Desktop nav shell, mobile dock, and menu sheet
│   │   ├── Footer.astro     # Footer for subpages (/branding/, /websites/)
│   │   └── sections/        # Scoped Astro section components (Hero through Contact)
│   ├── data/
│   │   ├── site.ts          # Copy, work, and FAQs
│   │   └── prices.ts        # Every price, read by the whole site
│   ├── layouts/
│   │   └── Layout.astro     # Head, font preloads, OG meta, and JSON-LD
│   ├── lib/
│   │   └── paths.ts         # Base-path and canonical URL helpers
│   ├── pages/
│   │   ├── index.astro      # Main landing page
│   │   ├── branding.astro   # Branding detail page
│   │   └── websites.astro   # Websites detail page
│   └── styles/
│       ├── fonts.css        # Site-wide @font-face declarations
│       └── global.css       # Shared tokens and subpage styles
├── astro.config.mjs
├── package.json
└── tailwind.config.mjs
```

## License

MIT. See [LICENSE](LICENSE).
