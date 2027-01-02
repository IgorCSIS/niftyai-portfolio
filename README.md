# Lima Lane Studio

[![Lima Lane Studio by Lima Lane](assets/readme/banner.webp)](https://limalane.com/)

Brand and websites for local businesses that want more calls. This is the code behind the studio site.

**[Live site: limalane.com](https://limalane.com/)** · [Get a fixed quote](https://limalane.com/#contact)

## See it move

[![Lima Lane Studio: The home page, from the opening to the interface studies.](assets/readme/scroll.webp)](assets/readme/scroll.mp4)

The home page, from the opening to the interface studies. [Watch it in full size](assets/readme/scroll.mp4).

## Screens

![The monthly plans section with its timer, the brand systems section, and the phone version](assets/readme/screens.webp)

The monthly plans, the brand systems, and the phone version.

## What's on the site

- A before and after that visitors drag.
- Live work to open, from demo brands to working tools.
- A project estimator that shows a range before anyone writes.
- Fixed prices, monthly plans and a quote form.
- Working controls, such as a music card and a rain cloud slider.
- Four service pages: [Branding](https://limalane.com/branding/), [Websites](https://limalane.com/websites/), [Local SEO](https://limalane.com/local-seo/) and [Automation](https://limalane.com/automation/).

## Pricing

| Custom work | Range, then a fixed quote |
| --- | --- |
| Brand + Vector Logo Kit | $800 to $1,400 |
| Interactive Flagship Site | $1,800 to $3,200 |
| Local SEO + AI Search Setup | $800 to $1,500 |
| Brand + Flagship Site | $2,400 to $4,200 |
| Full Local Authority | $3,000 to $5,400 |
| Custom automation build | $2,500 to $6,000 |

| Ready-made for trades | Price |
| --- | --- |
| Instant Lead Response, installed | $1,250 one time |
| Review Ask, installed | $750 one time |
| Both tools together | $1,800 one time |
| Automation audit | $750, credited toward the first build |

| Monthly plan, optional | Price |
| --- | --- |
| Care: monitoring, fixes and up to 30 minutes of small edits | $149/mo |
| Growth: up to 2 hours of work a month | $349/mo |
| Partner: up to 5 hours of work a month | $749/mo |

Plans are month to month. Unused time does not roll over, and bigger jobs get their own quote.

## Built with

| Part | Where it lives |
| --- | --- |
| Pages, in Astro | `src/pages/` |
| Sections | `src/components/sections/` |
| Studio name, domain and email | `src/data/brand.mjs`. Change them there only. |
| Prices | `src/data/prices.ts` |

## How to run

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Deployment

Publish the `dist/` folder to the `niftystudio` project on Cloudflare Pages.

## License

All rights reserved. See [LICENSE](LICENSE).

---

<a href="https://limalane.com/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/logo-dark.svg">
    <img src="assets/readme/logo-light.svg" alt="Lima Lane" width="150">
  </picture>
</a>

Designed and built by Igor Lima in San Diego, California. [Get a fixed quote](https://limalane.com/#contact) or email [hello@limalane.com](mailto:hello@limalane.com).
