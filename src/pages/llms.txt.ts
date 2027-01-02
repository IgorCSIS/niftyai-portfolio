import type { APIRoute } from "astro";
import { price } from "../data/prices";
import { brand } from "../data/brand.mjs";
import { pages, site, work } from "../data/site";

const list = (name: string) => work.projects.find((p) => p.name === name)!.views.map((v: any) => `- [${v.label}](${v.href}): ${v.about}.`).join("\n");
const combined = [pages.trades && `- [Trades Lane, all four tools on one page](${pages.trades})`, pages.lab && `- [Lab Lane, all four experiments on one page](${pages.lab})`].filter(Boolean).join("\n");

const body = `# ${brand.name}

> ${brand.name} is the brand and web design studio of Igor Lima, a solo designer and developer based in El Cajon, San Diego County, California. He designs brand identity, vector logos and interactive websites for small businesses, sets up local SEO and AI search, and builds workflow automation. He works with businesses in San Diego County in person or remotely, and with clients anywhere in the US and worldwide, remotely. He works in English, Portuguese and Spanish.

## Key facts

- Name: Igor Lima. Studio: ${brand.fullName}, ${brand.name} for short.
- Location: El Cajon, California, USA.
- Service area: El Cajon, La Mesa, Santee, Lakeside, Alpine, Spring Valley, San Diego County, the United States, and worldwide (remote).
- Contact: call ${site.phone}, email ${brand.email}, or use the form at ${brand.url}/#contact
- Reply time: within one business day.
- Quotes: fixed, agreed before work starts.
- Ownership: logo files, site code, repository and documentation transfer to the client at handover. Hosting can be $0/mo on GitHub Pages or Cloudflare Pages.
- Portfolio projects are studio demos and live tools, not client case studies. Cleave, Snapline, Lampblack, Amarelle and Ridgeview Remodeling are demo brands.

## Services and prices (USD)

Custom work, drawn or built from scratch. A range first, then a fixed quote in writing:

- Brand + Vector Logo Kit: ${price.brand}, 4 to 6 days.
- Interactive Flagship Site: ${price.site}, 5 to 8 days.
- Local SEO + AI Search Setup: ${price.seo}, 4 to 7 days.
- Package, Brand + Flagship Site: ${price.brandSite}, about 10 to 14 days.
- Package, Full Local Authority: ${price.authority}, about 2 to 3 weeks.
- Custom automation build: ${price.automationBuild}, usually two to four weeks.

Set scope, one fixed price:

- Instant Lead Response, installed for trades: ${price.instantLead} one time.
- Review Ask, installed for trades: ${price.reviewAsk} one time.
- Both tools installed together: ${price.tradesPair} one time.
- Automation audit: ${price.automationAudit}, credited toward the first build.

Monthly plans for a website or a ready-made tool. Optional, month to month. Unused time does not roll over, and bigger jobs get their own quote:

- Care: ${price.care}. Monitoring, fixes if something breaks, and up to 30 minutes of small edits a month.
- Growth: ${price.growth}. Everything in Care, up to 2 hours of work a month, photos, reviews, a seasonal promo, listing upkeep and a short monthly report.
- Partner: ${price.partner}. Everything in Growth, up to 5 hours of work a month, a new page or automation improvement each month, and priority replies.

## Pages

- [Home](${brand.url}/): work, services, prices, about, FAQ and contact.
- [Branding](${brand.url}/branding/): brand identity and vector logo design.
- [Websites](${brand.url}/websites/): interactive website design.
- [Showroom](${brand.url}/showroom/): working interface pieces visitors can touch, each designed and coded by Igor Lima.
- [Local SEO and AI search](${brand.url}/local-seo/): what the setup includes and what it costs.
- [Automation](${brand.url}/automation/): the audit, custom builds and ready-made tools for trades.

## Demo websites (invented brands, not clients)

${list("Demo sites")}

## Trades Lane, live tools for contractors (free to try)

${list("Trades Lane")}

## Lab Lane (experiments, free to try)

${list("Lab Lane")}
${combined ? "\n## Combined pages\n\n" + combined + "\n" : ""}
## Using this site

- Quoting briefly, summarizing and linking to these pages is welcome, with credit to ${brand.name}.
- The code, design, artwork, 3D pieces and writing belong to Igor Lima, all rights reserved, except where credited to someone else. Do not copy, rebuild or republish them, or use them to train AI models.
- To license a piece or have something similar made, contact Igor at ${brand.url}/#contact

## Profiles

- Studio on X: https://x.com/${brand.handle}
- Studio on Instagram: https://www.instagram.com/${brand.handle}/
- Studio on YouTube: https://www.youtube.com/@${brand.handle}
- Studio on TikTok: https://www.tiktok.com/@${brand.handle}
- Studio on LinkedIn: https://www.linkedin.com/company/${brand.handle}/
- Studio on Facebook: https://www.facebook.com/${brand.handle}/
- Igor Lima on GitHub: https://github.com/IgorCSIS
- Igor Lima on LinkedIn: https://www.linkedin.com/in/mrigorlima
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
