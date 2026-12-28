<div align="center">

![Igor Lima of Nifty Studio: branding, websites, and automation in San Diego](public/images/og-image.png)

# Igor Lima / Nifty Studio

**Custom branding, vector logos, and interactive websites for San Diego and East County businesses. Local SEO, AI Search, and Python automation.**

### [Live site](https://igorcsis.github.io/niftyai-portfolio/)

[Start a project](https://igorcsis.github.io/niftyai-portfolio/#contact) / [Work](https://igorcsis.github.io/niftyai-portfolio/#work) / [Packages](https://igorcsis.github.io/niftyai-portfolio/#packages)

![Astro](https://img.shields.io/badge/Astro-4-FF5D01?logo=astro&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-181717?logo=github&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-22D3EE)

</div>

## What this is

A flagship services site for Igor Lima, operating as Nifty Studio. Static Astro, deployed to GitHub Pages on every push to `main`. The page has one job: a stranger should know within three seconds that this studio draws brands and builds websites that win local search, and that Python automation is available when the week is the real problem.

English, Portuguese, Spanish. Based in El Cajon, California. Remote US clients welcome.

Contact: [niftystudiodesigns@gmail.com](mailto:niftystudiodesigns@gmail.com)

## The offer

| Package | Price | Time | What you get |
|---|---|---|---|
| Brand + Flagship Site | $750 to $1,000 | About 10 to 14 days | Vector logo pack, brand guide, interactive Astro site, lead form, $0/mo hosting. |
| Full Local Authority | $1,200 to $1,800 | About 2 to 3 weeks | Everything above plus service and city pages, schema, listing sync checklist, QR review card. |
| Care Plan | $75 to $150/mo | Month to month | Photo and review updates, seasonal promos, listing upkeep. |
| Automation audit | $500 | About one week | Written map of repetitive workflows, ranked plan, fixed prices. Credited toward the first build. |
| Automation build | $2,000 to $5,000 | Two to four weeks | One item off the audit, handed over with the code and documentation. |

## Featured work

The live site is the canonical list, rendered from `work.projects` in `src/data/site.ts`.

Studio showcases and live tools, not client case studies:

- Ridgeview Remodeling
- Instant Lead Response
- Lead Follow-up
- Review Ask
- Job Cost Odd-One-Out
- NiftyStats
- MASTER Prompt Library

See them at https://igorcsis.github.io/niftyai-portfolio/#work

Dedicated service pages:

- https://igorcsis.github.io/niftyai-portfolio/branding/
- https://igorcsis.github.io/niftyai-portfolio/websites/

More at [github.com/IgorCSIS](https://github.com/IgorCSIS).

## Stack

| Layer | Choice |
|---|---|
| Static site generator | Astro 4 |
| Styling | Tailwind CSS 3 |
| Typed scripts | TypeScript 5 |
| Motion | GSAP 3.13+ (ScrollTrigger, SplitText, DrawSVG) and Lenis |
| Contact form | Web3Forms (free tier) |
| Hosting | GitHub Pages |
| CI / Deploy | GitHub Actions |
| Structured data | JSON-LD (Person, ProfessionalService, Service catalog, FAQPage) |

No UI framework and no client framework. Client JavaScript covers nav, motion, the before/after slider, the brand systems showcase, the quote estimator, and the contact form.

## Run locally

Requires Node 18 or newer (built on Node 22).

```bash
npm install

# Dev server at http://localhost:4321/niftyai-portfolio/
npm run dev

# Production build, then serve dist/ exactly as Pages will
npm run build
npm run preview
```

## Project layout

```
niftyai-portfolio/
├── public/                # favicon, robots.txt, images/og-image.png, work previews
├── scripts/
│   └── og-image.html      # source for the OG card, rendered to PNG
├── src/
│   ├── components/        # one file per page section
│   ├── data/site.ts       # ALL page copy lives here
│   ├── layouts/           # Layout.astro: head, meta, JSON-LD, shell
│   ├── pages/             # index, branding, websites
│   ├── scripts/           # nav, motion, form, transform, estimator
│   └── styles/global.css  # design tokens, type scale, surfaces, buttons
├── astro.config.mjs
├── tailwind.config.mjs
└── .github/workflows/     # Pages deploy
```

## Editing content

Almost every edit is a one-line change in `src/data/site.ts`.

| What | Where in `src/data/site.ts` |
|---|---|
| Name, studio, city, email, Web3Forms key | `site` |
| Page title, description, keywords | `meta` |
| Nav links | `nav` |
| Headline, subcopy, CTAs, Ridgeview panel | `hero` |
| Before/after stages | `transform` |
| Curated brand systems showcase | `showcase` |
| Quote estimator cards and package ranges | `estimator` |
| Brand and site packages | `packages` |
| Automation lane | `automation` |
| Case studies and preview images | `work.projects` |
| Bio, facts, stack chips | `about` |
| FAQ questions | `faq` |
| Contact copy and form options | `contact` |
| Branding and websites service pages | `brandingPage`, `websitesPage` |

Before editing copy, read [CONVENTIONS.md](CONVENTIONS.md). No em dashes in user-facing copy, no invented testimonials or metrics.

### Regenerating the OG image

```bash
npx playwright screenshot --viewport-size=1200,630 scripts/og-image.html public/images/og-image.png
```

## Contact form

The form posts to Web3Forms at `https://api.web3forms.com/submit` using the public access key in `src/data/site.ts`. Mail lands at `niftystudiodesigns@gmail.com`. A hidden `botcheck` field is the honeypot. `src/scripts/form.ts` upgrades the form to an inline fetch submit with field-level validation.

The public email is the fallback if the form does not go through.

## Deploy

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.

Production URL: `https://igorcsis.github.io/niftyai-portfolio/`

## Accessibility and performance notes

- Every interactive target is at least 48px tall
- Visible focus rings, and a skip link as the first tab stop
- `prefers-reduced-motion` skips Lenis and GSAP entrances so every element renders immediately
- Above-the-fold copy stays visible if JavaScript is slow or disabled
- The FAQ is built on `<details>`, so it works with JavaScript disabled
- Sticky mobile CTA bar after the hero
- Work previews are compressed WebP screenshots of the live projects

## License

MIT. See [LICENSE](LICENSE).
