import type { APIRoute } from "astro";
import { price } from "../data/prices";
import { pages, work } from "../data/site";

const list = (name: string) => work.projects.find((p) => p.name === name)!.views.map((v: any) => `- [${v.label}](${v.href}): ${v.about}.`).join("\n");
const combined = [pages.trades && `- [All four trades tools on one page](${pages.trades})`, pages.lab && `- [The Lab, all four experiments on one page](${pages.lab})`].filter(Boolean).join("\n");

const body = `# Nifty Studio

> Nifty Studio is the brand and web design studio of Igor Lima, a solo designer and developer based in El Cajon, San Diego County, California. He designs brand identity, vector logos and interactive websites for small businesses, sets up local SEO and AI search, and builds workflow automation. He works with businesses in San Diego County in person or remotely, and with clients anywhere in the US and worldwide, remotely. He works in English, Portuguese and Spanish.

## Key facts

- Name: Igor Lima. Studio: Nifty Studio.
- Location: El Cajon, California, USA.
- Service area: El Cajon, La Mesa, Santee, Lakeside, Alpine, Spring Valley, San Diego County, the United States, and worldwide (remote).
- Contact: call (619) 665-4392, email niftystudiodesigns@gmail.com, or use the form at https://niftystudio.pages.dev/#contact
- Reply time: within one business day.
- Quotes: fixed, agreed before work starts.
- Ownership: logo files, site code, repository and documentation transfer to the client at handover. Hosting can be $0/mo on GitHub Pages or Cloudflare Pages.
- Portfolio projects are studio demos and live tools, not client case studies. Ridgeview Remodeling is a demo brand.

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

- [Home](https://niftystudio.pages.dev/): work, services, prices, about, FAQ and contact.
- [Branding](https://niftystudio.pages.dev/branding/): brand identity and vector logo design.
- [Websites](https://niftystudio.pages.dev/websites/): interactive website design.
- [Ridgeview Remodeling demo](https://ridgeview-demo.pages.dev/): a demo brand and website, not a client.

## Live tools for the trades (free to try)

${list("Nifty Studio for the trades")}

## The Lab (experiments, free to try)

${list("The Lab")}
${combined ? "\n## Combined pages\n\n" + combined + "\n" : ""}
## Using this site

- Quoting briefly, summarizing and linking to these pages is welcome, with credit to Nifty Studio.
- The code, design, artwork, 3D pieces and writing belong to Igor Lima, all rights reserved, except where credited to someone else. Do not copy, rebuild or republish them, or use them to train AI models.
- To license a piece or have something similar made, contact Igor at https://niftystudio.pages.dev/#contact

## Profiles

- GitHub: https://github.com/IgorCSIS
- LinkedIn: https://www.linkedin.com/in/mrigorlima
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
