/**
 * Site content.
 *
 * Every word on the site that isn't structural lives here. Components are
 * thin renderers over these objects, so changing copy, reordering cards,
 * or adding an FAQ is a one-line edit in this file.
 *
 * Rules that kept this honest and should keep it honest:
 *  - No testimonials, client names, logos, or revenue numbers that didn't
 *    actually happen. Qualitative results only until real ones exist.
 *  - Demo brands are labeled as studio showcases.
 *  - Prices live in prices.ts. Change one there and the visible copy, the
 *    contact form, the JSON-LD and llms.txt all follow.
 *  - No em dashes or en dashes in user-facing copy.
 */

import { custom, fixed, money, need, price } from "./prices";

export const site = {
  name: "Igor Lima",
  studio: "Nifty Studio",
  role: "Branding, websites, and automation for local businesses",
  city: "El Cajon",
  metro: "San Diego",
  region: "California",
  regionCode: "US-CA",
  country: "USA",
  serviceArea: "San Diego County",
  eastCounty: "East County San Diego",
  linkedin: "https://www.linkedin.com/in/mrigorlima",
  github: "https://github.com/IgorCSIS",
  email: "niftystudiodesigns@gmail.com" as string | null,
  phone: "(619) 665-4392",
  phoneHref: "tel:+16196654392",
  /**
   * Public Web3Forms access key. This is meant to live in the page: the
   * form posts from the browser, and the key only routes mail to the
   * studio inbox. It is already live on the Ridgeview demo.
   */
  web3formsKey: "ef3b7dc4-1daa-4e14-9b56-46037585436f",
  web3formsEndpoint: "https://api.web3forms.com/submit",
} as const;

export const meta = {
  title: "Brand and Web Design for Small Businesses | Nifty Studio",
  description:
    "Igor Lima of Nifty Studio designs brands and interactive websites for small businesses in San Diego and worldwide. Fixed quotes, files you own.",
} as const;

export const nav = [
  { label: "Showcase", href: "#showcase" },
  { label: "Work", href: "#work" },
  { label: "Packages", href: "#packages" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: "Igor Lima / Nifty Studio / El Cajon, CA",
  headline: "Brand and websites for local businesses that want more calls.",
  subcopy: "I design logos, brands and interactive websites for small businesses in San Diego and for clients anywhere. You get a fixed quote, and you own everything I make.",
  proof: "Based in El Cajon. Clients in San Diego and worldwide. Replies within one business day.",
  primaryCta: { label: "Get a fixed quote", href: "#contact" },
  secondaryCta: { label: "See a before and after", href: "#before-after" },
} as const;

export const lanes = {
  label: "Services",
  title: "The public face of the business, and the work behind it.",
  intro:
    "Some owners need a brand and a site that show up on Google and in AI search. Others already have that and need office work to stop eating the week. Either way, you talk to the person building it.",
  primary: {
    kicker: "Brand, site and search",
    name: "Brand, site, and local search",
    body: "A vector logo pack, a custom interactive site, and the details Google and AI search read. Built for contractors, clinics, shops and professional firms in San Diego County and anywhere else.",
    points: [
      "Vector-traced logo kit: SVG, PNG, favicon, social and Google Business Profile cover",
      "Custom interactive site on $0/mo hosting",
      "Service and city pages, schema, and listing sync when you want Full Local Authority",
    ],
    href: "#packages",
    cta: "See brand and site packages",
  },
  secondary: {
    kicker: "Automation",
    name: "Python and workflow automation",
    body: "I ran stores before I wrote software. Quotes, invoices, job reports, intake, the weekly spreadsheet nobody wants to touch. If a person on payroll is moving the same data between the same four places, that is the work I take off the table.",
    points: [
      `${price.automationAudit} automation audit, credited toward the first build`,
      `${price.automationBuild} custom automation builds`,
      "You own the code and the repository at handover",
    ],
    href: "#automation",
    cta: "See the automation lane",
  },
} as const;

export const estimator = {
  label: "Quote estimator",
  title: "Tap what you need. See a range before you write.",
  intro:
    "These are the same ranges as my packages. Nothing is hidden behind a call. Pick what you need, then send the estimate with the form already filled in.",
  cards: [
    {
      id: "brand",
      name: "Brand + Vector Logo Kit",
      blurb: "Traced SVG pack, favicon, social and Google Business Profile cover, color and font guide.",
      ...custom.brand,
      timeline: "4 to 6 days",
    },
    {
      id: "site",
      name: "Interactive Flagship Site",
      blurb: "Custom site, $0/mo hosting, working lead form, and a Before/After or quote estimator.",
      ...custom.site,
      timeline: "5 to 8 days",
    },
    {
      id: "seo",
      name: "Local SEO + AI Search Setup",
      blurb: "Service and city pages, business details search engines can read, listing sync checklist, printable QR review card.",
      ...custom.seo,
      timeline: "4 to 7 days",
    },
    {
      id: "automation",
      name: "Workflow Automation",
      blurb: `Starts with the ${price.automationAudit} audit. Custom builds run ${price.automationBuild} after the map is written.`,
      min: fixed.automationAudit,
      max: custom.automationBuild.max,
      timeline: "1 week audit, then 2 to 4 weeks",
    },
  ],
  packages: {
    brandSiteMin: custom.brandSite.min,
    brandSiteMax: custom.brandSite.max,
    authorityMin: custom.authority.min,
    authorityMax: custom.authority.max,
    brandSiteTimeline: "About 10 to 14 days",
    authorityTimeline: "About 2 to 3 weeks",
  },
} as const;

export const packages = {
  label: "Packages",
  title: "Honest ranges up front. A fixed quote before we start.",
  intro:
    "Brand and site work is the front door. Automation is the second lane. Monthly plans are optional. Nothing here is a retainer you cannot leave.",
  items: [
    {
      id: "brand-site",
      name: "Brand + Flagship Site",
      price: price.brandSite,
      duration: "About 10 to 14 days",
      featured: true,
      badge: "A good place to start",
      body: "The full public face: a vector logo pack, a brand guide, and a custom interactive site that can take a lead the same day it goes live.",
      bullets: [
        "Vector-traced logo pack: SVG, PNG, favicon, social and Google Business Profile cover",
        "Extracted brand color and font guide",
        "Custom interactive site with $0/mo hosting",
        "Interactive Before/After or live quote estimator",
        "Working lead form with instant email alerts",
      ],
      need: need.brandSite,
    },
    {
      id: "authority",
      name: "Full Local Authority",
      price: price.authority,
      duration: "About 2 to 3 weeks",
      featured: false,
      badge: "",
      body: "Everything in Brand + Flagship Site, plus the pages and markup that help a San Diego business get named on Google and in AI Search.",
      bullets: [
        "Everything in Brand + Flagship Site",
        "A page for each service and city",
        "Business details, services and questions marked up for Google and AI search",
        "Google Business Profile, Bing Places, and ChatGPT listing sync checklist",
        "Printable QR review card",
      ],
      need: need.authority,
    },
    {
      id: "plans",
      name: "Monthly plans",
      price: price.plans,
      duration: "Month to month",
      featured: false,
      badge: "Optional",
      body: "For owners who want someone to look after the site once it is live.",
      bullets: [`Care, ${price.care}`, `Growth, ${price.growth}`, `Partner, ${price.partner}`],
      need: need.growth,
    },
  ],
} as const;

/** Monthly plans: optional, each with a set amount of time. */
export const plans = {
  label: "Monthly plans",
  title: "Want me to look after it once it is live?",
  intro:
    "You never need a plan to keep what I build. Pick one if you want your website or your tools watched, fixed and kept fresh.",
  items: [
    {
      id: "care",
      name: "Care",
      price: money(fixed.care),
      hook: "Your site stays up and stays right.",
      bullets: ["Monitoring", "Fixes if something breaks", "Up to 30 minutes of small edits a month"],
      featured: false,
      cta: "Start with Care",
      need: need.care,
    },
    {
      id: "growth",
      name: "Growth",
      note: "The one I suggest",
      price: money(fixed.growth),
      hook: "New photos, reviews and offers every month.",
      bullets: [
        "Everything in Care",
        "Up to 2 hours of work a month",
        "Photos, reviews and a seasonal promo",
        "Listing upkeep",
        "A short monthly report",
      ],
      featured: true,
      cta: "Choose Growth",
      need: need.growth,
    },
    {
      id: "partner",
      name: "Partner",
      price: money(fixed.partner),
      hook: "Something gets better every month.",
      bullets: [
        "Everything in Growth",
        "Up to 5 hours of work a month",
        "A new page or an automation improvement each month",
        "Priority replies",
      ],
      featured: false,
      cta: "Choose Partner",
      need: need.partner,
    },
  ],
  terms: [
    { k: "Month to month", v: "Every plan is optional. Cancel whenever." },
    { k: "Your time", v: "Time you do not use does not roll over to the next month." },
    { k: "Bigger jobs", v: "Work beyond your plan gets its own fixed quote before I start." },
  ],
} as const;

/**
 * Addresses of the combined pages. Leave one empty until that page is live:
 * its tools then link to their own current pages. Once an address is filled in,
 * every link in Selected work and Ready-made for trades switches to it.
 * Example: "https://example.pages.dev/" (keep the slash at the end).
 */
export const pages = { trades: "https://niftytrades.pages.dev/", lab: "https://niftylabs.pages.dev/" };
const onPage = (page: string, id: string, now: string) => (page ? `${page}#${id}` : now);

export const work = {
  label: "Selected work",
  title: "Live work you can open and judge.",
  intro: "One remodeling brand, four tools that follow a trade job from the first call to the closed books, and a lab for everything else I build.",
  note: "These are studio builds, not client work. Ridgeview Remodeling is a demo brand.",
  projects: [
    {
      name: "Ridgeview Remodeling",
      status: "Demo brand",
      tagline: "Logo, brand and website for a remodeler in East County San Diego.",
      views: [
        { shot: "ridgeview", label: "The front page", alt: "Ridgeview Remodeling front page with a 3D model of a finished house", href: "https://ridgeview-demo.pages.dev/", open: "Open the site" },
        { shot: "ridgeview1", label: "Before and after rooms", alt: "Ridgeview Remodeling kitchen shown half before and half after", href: "https://ridgeview-demo.pages.dev/#services", open: "Open the site" },
        { shot: "ridgeview2", label: "Price estimator", alt: "Ridgeview Remodeling estimator showing a price range for a kitchen", href: "https://ridgeview-demo.pages.dev/#estimate", open: "Open the site" },
      ],
    },
    {
      name: "Nifty Studio for the trades",
      status: "Four tools",
      tagline: "Answer the lead, follow up, ask for the review, then check the job cost.",
      views: [
        { shot: "trades1", label: "Instant Lead Response", about: "texts a missed caller back in seconds and sends you the name, job and city", alt: "Instant Lead Response: a missed call gets a text back while a clock counts the seconds", href: onPage(pages.trades, "reply", "https://igorcsis.github.io/instant-lead-response/"), open: "Try it" },
        { shot: "trades2", label: "Lead Follow-up", about: "drafts follow-up texts and emails from your list of leads", alt: "Lead Follow-up: a written follow-up message on a clipboard", href: onPage(pages.trades, "follow", "https://igorcsis.github.io/lead-followup/"), open: "Try it" },
        { shot: "trades3", label: "Review Ask", about: "asks a happy customer for a Google review while the job is still fresh", alt: "Review Ask: a gold star on a shelf above the review request steps", href: onPage(pages.trades, "review", "https://igorcsis.github.io/review-ask/"), open: "Try it" },
        { shot: "trades4", label: "Job Cost Check", about: "compares closed jobs and points at the cost that does not fit", alt: "Job Cost Check: an open ledger with one dot for each closed job", href: onPage(pages.trades, "jobs", "https://igorcsis.github.io/job-cost-odd-one-out/"), open: "Try it" },
      ],
    },
    {
      name: "The Lab",
      status: "Four tools",
      tagline: "Four experiments that turned into working software. Each one runs in your browser.",
      views: [
        { shot: "lab1", label: "Scripture RAG", about: "answers a question and shows the exact lines the answer came from", alt: "Scripture RAG: a question answered with highlighted lines from an open book", href: onPage(pages.lab, "book", "https://igorcsis.github.io/scripture-rag/"), open: "Try it" },
        { shot: "lab2", label: "NiftyStats", about: "turns a pasted table into charts and statistics you can check", alt: "NiftyStats: twenty rows of numbers on a clipboard beside a bar chart made of blocks", href: onPage(pages.lab, "stats", "https://igorcsis.github.io/niftystats/"), open: "Try it" },
        { shot: "lab3", label: "PolicyGuard", about: "checks each log line against written rules and marks it alert, allow or ignore", alt: "PolicyGuard: a log line stopped at a gate and marked let it through", href: onPage(pages.lab, "gate", "https://igorcsis.github.io/policyguard/"), open: "Try it" },
        { shot: "lab4", label: "Prompt Library", about: "shows how a strong prompt is built, layer by layer", alt: "Prompt Library: the nine layers of a prompt stacked on a shelf", href: onPage(pages.lab, "prompts", "https://igorcsis.github.io/prompt-library/"), open: "Try it" },
      ],
    },
  ],
};

/** Finished tools with a set scope and one price each. */
export const readyMade = {
  label: "Ready-made for trades",
  title: "Two finished tools. One set price each.",
  intro:
    "These are already designed and built, so there is no range to guess at. I install them on top of Jobber or Housecall Pro and hand you the keys. Work drawn from scratch starts as a range, then a fixed quote.",
  items: [
    {
      id: "instant-lead",
      name: "Instant Lead Response",
      price: price.instantLead,
      hook: "The lead gets a text back while you are still on the job.",
      bullets: ["Missed-call text-back", "One qualifying question on your form", "Name, job, city and urgency on your phone"],
      need: need.instantLead,
      cta: "Get lead response",
      demo: onPage(pages.trades, "reply", "https://igorcsis.github.io/instant-lead-response/"),
      featured: false,
    },
    {
      id: "trades-pair",
      name: "Both, installed together",
      price: price.tradesPair,
      hook: `From the first call to the Google review. ${price.pairSaving} less than buying them apart.`,
      bullets: ["Everything in Instant Lead Response", "Everything in Review Ask", "One install, one person to call"],
      need: need.tradesPair,
      cta: "Get both",
      demo: pages.trades,
      featured: true,
    },
    {
      id: "review-ask",
      name: "Review Ask",
      price: price.reviewAsk,
      hook: "Ask for the review while the good work is still fresh.",
      bullets: ["Your branded page and real Google review link", "Text and email in your wording", "A reminder only if the link was never tapped"],
      need: need.reviewAsk,
      cta: "Get Review Ask",
      demo: onPage(pages.trades, "review", "https://igorcsis.github.io/review-ask/"),
      featured: false,
    },
  ],
  terms: [
    { k: "How you pay", v: "Half to start. Half when it is live and sending, not before." },
    { k: "After that", v: `Nothing you have to pay me. Monthly plans are optional, from ${price.care}.` },
    { k: "Yours to cover", v: "Your own text messaging usage, and Jobber or Housecall Pro if you use them." },
  ],
} as const;

export const automation = {
  label: "Automation lane",
  title: "When the brand is fine and the week is not.",
  intro:
    "Python and workflow automation stay available, priced in the open, without taking over the headline. Same person, same fixed quotes, same one-business-day reply.",
  steps: [
    {
      step: "01",
      name: "Automation audit",
      price: price.automationAudit,
      duration: "About one week",
      body: "I sit with you and your team, watch how the work actually gets done, and write it down. You get a map of every repetitive workflow, an honest estimate of the hours it burns, and a ranked list of what to automate first with a fixed price on each item.",
      bullets: [
        "Written deliverable you keep, whatever you decide next",
        "Fixed prices on every recommendation",
        "Credited toward your first build",
      ],
      need: need.audit,
    },
    {
      step: "02",
      name: "Custom automation build",
      price: price.automationBuild,
      duration: "Usually two to four weeks",
      body: "Pick an item off the audit and I build it. Fixed quote agreed before I start. You see working software every week. At handover you get the code, the documentation, and a walkthrough.",
      bullets: [
        "Fixed price agreed before work starts",
        "Working software demoed weekly",
        "You own the code and the repository",
      ],
      need: need.build,
    },
  ],
} as const;

export const about = {
  label: "About",
  title: "I ran stores before I wrote software. It shows.",
  lead: "I spent years operating mattress stores. Payroll, inventory, vendors, the daily reports, the month that goes sideways because one number was typed wrong on a Tuesday.",
  paragraphs: [
    "I know what a weak brand and a slow week cost a small business, because I paid for both. Now I draw the logo, build the website and write the software that takes the busywork off your desk.",
    "You work with me directly. No account manager, and no handoff to someone you never met. That is why quotes are fixed and timelines are short.",
  ],
  facts: [
    { k: "Based in", v: "El Cajon, California" },
    { k: "Works with", v: "Small businesses in San Diego, and clients anywhere" },
    { k: "Languages", v: "English, Portuguese, Spanish" },
    { k: "Studying", v: "Applied AI at Grossmont College" },
    { k: "Reply time", v: "Within one business day" },
  ],
} as const;

export const faq = {
  label: "Questions",
  title: "The things people ask before they write.",
  /** One drawer per group. The numbers are how many questions each drawer holds, in order. */
  drawers: [
    { name: "The work", count: 5 },
    { name: "Process", count: 3 },
    { name: "Working together", count: 4 },
  ],
  items: [
  {
    "q": "What do you build for local businesses?",
    "a": "Logos, brands and interactive websites for contractors and small businesses in El Cajon, East County and San Diego, and for clients anywhere who work with me remotely. I also set up local search so people can find you on Google and in AI search. If office work is the real problem, I build automation too."
  },
  {
    "q": "How much does a website or brand cost?",
    "a": `A Brand + Vector Logo Kit is ${price.brand}. An Interactive Flagship Site is ${price.site}. Together they are ${price.brandSite}, less than buying them apart. Full Local Authority is ${price.authority}. You get a fixed quote before any work starts. Ready-made tools for trades have one set price, from ${price.reviewAsk}.`
  },
  {
    "q": "Are the projects on this site client work?",
    "a": "No. Ridgeview Remodeling is a studio showcase, a demo brand built to show the craft. The other contractor pieces are labeled demos or live tools. I do not invent testimonials, client logos, or revenue numbers."
  },
  {
    "q": "I already have a website. Can you still help?",
    "a": "Yes. Send me the link and I will tell you what works and what gets in the way of calls. If the site is fine, I will say so. If it needs work, I can rebuild it. I can also fix the parts that lose people, like a hidden phone number or a hard form."
  },
  {
    "q": "Do you work with clients outside San Diego?",
    "a": "Yes. I work remotely with small businesses across the US and in other countries, in English, and also in Portuguese and Spanish. Everything happens by email, a video or phone call, and shared files. You get the same fixed quote and the same one business day reply."
  },
  {
    "q": "How long does a brand and site take?",
    "a": "Brand + Flagship Site usually lands in about 10 to 14 days. Full Local Authority runs about 2 to 3 weeks. If something is genuinely urgent, say so in your message and I will tell you honestly whether I can hit your date."
  },
  {
    "q": "What do you need from me?",
    "a": "For a brand and site: the business name, the services, the cities you cover, any existing logo files, and a handful of photos if you have them. For automation: roughly two hours during the audit, a walkthrough of how the work gets done today, and sample files."
  },
  {
    "q": "What happens after I send the form?",
    "a": "I read it myself and reply within one business day. If it looks like a fit, you get a fixed quote in writing within one business day. Want to talk it through? A short call is optional. Work starts when you say yes."
  },
  {
    "q": "Do I own what you build, and what do I pay each month?",
    "a": `Yes, you own it. Logo files, site code, repository and documentation all transfer to you at handover. Hosting can sit on GitHub Pages or Cloudflare Pages at $0/mo. There is no license to keep paying. If you want me to look after it, there are three optional monthly plans: Care at ${price.care}, Growth at ${price.growth} and Partner at ${price.partner}. They run month to month and you can cancel whenever. Time you do not use does not roll over, and bigger jobs get their own quote.`
  },
  {
    "q": "Who is this not for?",
    "a": "Companies that want a full ERP replacement, a ten person team, or an enterprise rollout with a procurement process. I am one person who ships focused brand, site, and automation work. If you need a vendor with a sales department, I am the wrong call and I will say so on the first conversation."
  },
  {
    "q": "What is not included?",
    "a": "Third party costs stay yours: domain names, paid ads, API usage, software licenses, and any vendor fees a build depends on. I tell you what those run before you commit. Hardware and ongoing staff training beyond the handover session are also outside the quote."
  },
  {
    "q": "Do you still automate office work?",
    "a": `Yes. Automation starts with a ${price.automationAudit} audit that is credited toward the first build. Custom builds run ${price.automationBuild} after the map is written. You own the code and the repository at handover.`
  }
],
} as const;

export const contact = {
  label: "Contact",
  title: "Tell me what the business needs to look like, or what is eating the week.",
  intro:
    "A short note is enough. I read everything myself and reply within one business day. If it looks like a fit, your fixed quote comes back in writing within one business day. Want to talk it through? A short call is optional.",
  needs: Object.values(need),
  steps: [
    { n: "01", text: "You send a short note. I read it within one business day." },
    { n: "02", text: "You get a fixed quote in writing within one business day. Want to talk it through? A short call is optional." },
    { n: "03", text: "Work starts when you say yes." },
  ],
  promises: [
    "Fixed quotes, agreed before work starts",
    "You own the files, the code, and the repository",
    "Straight answer if I am not the right fit",
    "English, Portuguese, and Spanish",
  ],
  elsewhere: [
    {
      label: "LinkedIn",
      note: "The background, in full",
      href: "https://www.linkedin.com/in/mrigorlima",
      primary: true,
    },
    {
      label: "Ridgeview demo",
      note: "Studio showcase, live on the web",
      href: "https://ridgeview-demo.pages.dev/",
      primary: true,
    },
    {
      label: "GitHub",
      note: "The code",
      href: "https://github.com/IgorCSIS",
      primary: false,
    },
  ],
} as const;

export const brandingPage = {
  title: "Brand Identity and Vector Logo Design | Nifty Studio",
  description:
    `Vector logo kits and brand identity for small businesses in San Diego and remote. SVG, PNG, favicon, social covers and a color and font guide. ${price.brand}.`,
  eyebrow: "Brand identity",
  headline: "A logo that holds at favicon size and on a truck door.",
  answer:
    `I draw logos and brands for small businesses in San Diego and for clients anywhere. A Brand + Vector Logo Kit is ${price.brand} and takes 4 to 6 days.`,
  cta: "Ask about a brand",
  sections: [
    {
      title: "What you get",
      body: "Your logo as SVG and PNG, a favicon, social and Google Business Profile covers, and a color and font guide. Files are named so a printer, a sign shop and a website can all use them.",
    },
    {
      title: "If you already have a logo",
      body: "Send the sketch, the fuzzy PNG or a photo of the truck magnet. I redraw it as clean vector lines, and you see the old one and the new one side by side before anything else is designed.",
    },
    {
      title: "Where it goes next",
      body: "The same colors and type become your website, your Google Business Profile cover and your social cards, so people recognize you wherever they find you.",
    },
  ],
  offers: [
    { name: "Brand + Vector Logo Kit", price: price.brand, time: "4 to 6 days", body: "The full logo pack with the color and font guide." },
    { name: "Brand + Flagship Site", price: price.brandSite, time: "About 10 to 14 days", body: "The logo kit and a custom website together, for less than buying them apart." },
  ],
  faq: [
    { q: "How much does a logo cost?", a: `The Brand + Vector Logo Kit is ${price.brand}. You see the range first, then you get one fixed price in writing before any work starts.` },
    { q: "Can you redraw a logo I already have?", a: "Yes. A photo, a sketch or a small image is enough. I redraw it as a vector, so it stays sharp at any size." },
    { q: "Do I own the logo?", a: "Yes. Every file is yours at handover, with no license to keep paying." },
    { q: "Do you work with businesses outside San Diego?", a: "Yes. I work remotely with clients across the US and in other countries, in English, Portuguese and Spanish." },
  ],
} as const;

export const websitesPage = {
  title: "Interactive Website Design for Small Business | Nifty Studio",
  description:
    "Custom interactive websites for small businesses, built in San Diego for clients anywhere. Lead forms, local SEO and AI Search setup, $0/mo hosting.",
  eyebrow: "Interactive websites",
  headline: "A website people enjoy using, and call from.",
  answer:
    `I design and build custom websites for small businesses in San Diego and for clients anywhere. An Interactive Flagship Site is ${price.site} and takes 5 to 8 days.`,
  cta: "Ask about a website",
  sections: [
    {
      title: "What it has to do",
      body: "Say what you do, where you work and what it costs, then make it easy to ask for a quote. Every site comes with a working lead form that emails you right away.",
    },
    {
      title: "Something to touch",
      body: "A before and after slider, a live quote estimator, a model that turns. Each site gets one that fits the business, like the 3D house on the Ridgeview demo.",
    },
    {
      title: "Easy to find, cheap to keep",
      body: "Pages load fast and are written so Google and AI search can read them. Hosting can be $0 a month, and the code is yours at handover.",
    },
  ],
  offers: [
    { name: "Interactive Flagship Site", price: price.site, time: "5 to 8 days", body: "A custom website with a working lead form and one interactive piece." },
    { name: "Brand + Flagship Site", price: price.brandSite, time: "About 10 to 14 days", body: "The site and a logo kit together, for less than buying them apart." },
    { name: "Full Local Authority", price: price.authority, time: "About 2 to 3 weeks", body: "Both of those, plus service and city pages that help people find you on Google and in AI search." },
  ],
  faq: [
    { q: "How much does a website cost?", a: `An Interactive Flagship Site is ${price.site}. With a logo and brand it is ${price.brandSite}. You get one fixed price in writing before any work starts.` },
    { q: "How long does it take?", a: "A site on its own takes 5 to 8 days. A brand and a site together take about 10 to 14 days." },
    { q: "Will people find me on Google and in AI search?", a: `Every site is built so search engines can read it. Full Local Authority, ${price.authority}, adds service and city pages, business details in the format search engines use, and a checklist for your listings. Nobody can honestly promise a ranking.` },
    { q: "What do I pay each month?", a: `Nothing you have to pay me. Hosting can sit on a free plan. Monthly plans are optional, from ${price.care}, and you can cancel whenever.` },
  ],
} as const;
