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

import { brand } from "./brand.mjs";
import { custom, fixed, money, need, price } from "./prices";

export const site = {
  name: "Igor Lima",
  studio: brand.name,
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
  facebook: "https://www.facebook.com/limalanestudio/",
  email: brand.email as string | null,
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
  title: `Web Design, Branding and Automation in San Diego | ${brand.name}`,
  description:
    "Websites, logos, local SEO and automation for small businesses in El Cajon, San Diego and beyond, by Igor Lima. Fixed quotes, and you own it all.",
} as const;

export const nav = [
  { label: "Showcase", href: "#showcase" },
  { label: "Work", href: "#work" },
  { label: "Packages", href: "#packages" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  eyebrow: `Igor Lima / ${brand.name} / El Cajon, CA`,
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
  title: "Pick what you need. See a range before you write.",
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
    { k: "Month to month", v: "You never need a plan to keep what I build. Cancel whenever." },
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
  /** The two sides of the display. */
  kinds: [
    { id: "websites", tab: "Websites", title: "Five websites you can open and judge.", intro: "Pick one to look at, then open the real thing and try everything that moves." },
    { id: "tools", tab: "Tools", title: "Eight tools. Each one does one job.", intro: "These are working programs, not websites. Pick one to see what it does, then try it free in your browser." },
  ],
  note: "These are studio builds, not client work. Cleave, Snapline, Lampblack, Amarelle and Ridgeview Remodeling are demo brands.",
  projects: [
    {
      name: "Demo sites",
      status: "5 demo brands",
      tagline: "Invented businesses, real websites. Each one is built around its own trade.",
      views: [
        { shot: "cleave", label: "Cleave", sum: "An architecture studio. Scroll, and the house splits open to show the rooms.", about: "an architecture studio, with a house that splits open as you scroll", alt: "Cleave front page: a brick and timber house at dusk under the words One house, cut in two", href: "https://cleave-demo.pages.dev/", open: "Open the site" },
        { shot: "snapline", label: "Snapline", sum: "Roof, air and water crews. Take the house apart to see what they do in each layer.", about: "roof, air and water crews, with a house that comes apart", alt: "Snapline front page: a model house with a pool on bright blue, under the words One call, from the ridge to the pool", href: "https://snapline-demo.pages.dev/", open: "Open the site" },
        { shot: "lampblack", label: "Lampblack", sum: "A paint and detailing studio. Move the lamp to find the scratches, then polish them out.", about: "a paint and detailing studio, with a lamp that finds the scratches", alt: "Lampblack front page: a dark green sports car under one lamp, beside the words Park it under our lamp", href: "https://lampblack-demo.pages.dev/", open: "Open the site" },
        { shot: "amarelle", label: "Amarelle", sum: "A dental and skin studio. Pick a shade of white and see it in morning or evening light.", about: "a dental and skin studio, with a shade picker", alt: "Amarelle front page: a porcelain smile on a stand with a row of shades to choose from", href: "https://amarelle-demo.pages.dev/", open: "Open the site" },
        { shot: "ridgeview", label: "Ridgeview Remodeling", sum: "A remodeler. Turn the 3D home, compare rooms before and after, and get a price range.", about: "a remodeler, with a 3D home and a price estimator", alt: "Ridgeview Remodeling front page with a 3D model of a finished house", href: "https://ridgeview-demo.pages.dev/", open: "Open the site" },
      ],
    },
    {
      name: "Trades Lane",
      status: "4 tools for contractors",
      tagline: "From the first call to the closed books.",
      views: [
        { shot: "trades1", label: "Instant Lead Response", sum: "Someone calls while you are on a job. This texts them back in seconds and sends you their name, job and city.", about: "texts a missed caller back in seconds and sends you the name, job and city", alt: "Instant Lead Response: two phones on a dark wooden stage with a brass hand between them that counts the seconds until the caller gets a text", href: onPage(pages.trades, "reply", "https://nifty-lead-response.pages.dev/"), open: "Try it" },
        { shot: "trades2", label: "Lead Follow-up", sum: "Give it your list of leads. It drafts the follow-up texts and emails, so nobody is forgotten.", about: "drafts follow-up texts and emails from your list of leads", alt: "Lead Follow-up: a list of leads beside a written reply coming out of a blue envelope", href: onPage(pages.trades, "follow", "https://nifty-lead-followup.pages.dev/"), open: "Try it" },
        { shot: "trades3", label: "Review Ask", sum: "The job is done and the customer is happy. This asks them for a Google review before the moment passes.", about: "asks a happy customer for a Google review while the job is still fresh", alt: "Review Ask: a bronze star on a stand between a text message and a list of the five steps", href: onPage(pages.trades, "review", "https://nifty-review-ask.pages.dev/"), open: "Try it" },
        { shot: "trades4", label: "Job Cost Check", sum: "Put in your closed jobs. It compares them and points at the cost that does not fit.", about: "compares closed jobs and points at the cost that does not fit", alt: "Job Cost Check: a rack of steel plates, one for each closed job, beside a card with the middle value of each cost", href: onPage(pages.trades, "jobs", "https://nifty-job-cost.pages.dev/"), open: "Try it" },
      ],
    },
    {
      name: "Lab Lane",
      status: "4 tools for everything else",
      tagline: "Books, numbers, security and writing.",
      views: [
        { shot: "lab1", label: "Ask the Book", sum: "Ask the Bible a question in plain words. It opens the passage and highlights the exact lines that answer you. It takes your own books too.", about: "answers a question and shows the exact lines the answer came from", alt: "Ask the Book: a question answered with highlighted lines from an open book", href: onPage(pages.lab, "book", "https://nifty-scripture-rag.pages.dev/"), open: "Try it" },
        { shot: "lab2", label: "Stats Lane", sum: "Paste a table from a spreadsheet. It gives you the charts, the statistics and the finding in plain words.", about: "turns a pasted table into charts and statistics you can check", alt: "Stats Lane: a chart of marketing spend and revenue with the finding written out beside it", href: onPage(pages.lab, "stats", "https://niftystats.pages.dev/"), open: "Try it" },
        { shot: "lab3", label: "PolicyGuard", sum: "Give it a computer log. It checks every line against written rules and marks it alert, allow or ignore.", about: "checks each log line against written rules and marks it alert, allow or ignore", alt: "PolicyGuard: log lines on a dark screen, each marked ignore, allow or alert, beside an open padlock", href: onPage(pages.lab, "gate", "https://nifty-policyguard.pages.dev/"), open: "Try it" },
        { shot: "lab4", label: "Prompt Library", sum: "See how a strong AI prompt is built, layer by layer, with the full text beside it.", about: "shows how a strong prompt is built, layer by layer", alt: "Prompt Library: a prompt split into nine purple layers, with the full text beside it", href: onPage(pages.lab, "prompts", "https://nifty-prompt-library.pages.dev/"), open: "Try it" },
      ],
    },
  ],
};

/** Finished tools with a set scope and one price each. */
export const readyMade = {
  label: "Ready-made for trades",
  hint: "Press a tool on top to add it or take it out.",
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
      demo: onPage(pages.trades, "reply", "https://nifty-lead-response.pages.dev/"),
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
      demo: onPage(pages.trades, "review", "https://nifty-review-ask.pages.dev/"),
      featured: false,
    },
  ],
  terms: [
    { k: "What you get", v: "Tools that are already designed and built. I install them on top of Jobber or Housecall Pro and hand you the keys." },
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
    "a": "I read it myself and reply within one business day. If it looks like a fit, you get a fixed quote in writing within one business day. Want to talk it through? A 20-minute call is optional. Work starts when you say yes."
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

/** What happens after someone writes. The PDF is for the days when the calendar is full. */
export const firstSteps = {
  title: "What happens after you write",
  pdf: "while-you-wait.pdf",
  steps: [
    { when: "Today", name: "You send a short note", text: "Say what your business does and what you need. A few lines are enough." },
    { when: "Within one business day", name: "You hear back from me", text: "If it looks like a fit, your fixed quote comes in writing within one business day." },
    { when: "20 minutes, optional", name: "We talk it through", text: "One phone call to go over the quote and your questions." },
    { when: "When you say yes", name: "Work starts", text: "If I am booked, you still get a head start: eight things to get ready in the meantime.", link: "Open the to-do list (PDF)" },
  ] as { when: string; name: string; text: string; link?: string }[],
};

export const contact = {
  label: "Contact",
  title: "Tell me what the business needs to look like, or what is eating the week.",
  intro:
    "A short note is enough. I read everything myself and reply within one business day. If it looks like a fit, your fixed quote comes back in writing within one business day. Want to talk it through? A 20-minute call is optional.",
  needs: Object.values(need),
  steps: [
    { n: "01", text: "You send a short note. I read it within one business day." },
    { n: "02", text: "You get a fixed quote in writing within one business day. Want to talk it through? A 20-minute call is optional." },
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
    {
      label: "Facebook",
      note: "The studio page",
      href: "https://www.facebook.com/limalanestudio/",
      primary: false,
    },
  ],
} as const;

export const brandingPage = {
  title: `Logo and Brand Design in San Diego | ${brand.name}`,
  description:
    `Vector logo kits and brand identity for small businesses in San Diego and remote. SVG, PNG, favicon, social covers and a color and font guide. ${price.brand}.`,
  eyebrow: "Brand identity",
  headline: "A logo that holds at favicon size and on a truck door.",
  answer:
    `I draw logos and brands for small businesses in San Diego and for clients anywhere. A Brand + Vector Logo Kit is ${price.brand} and takes 4 to 6 days.`,
  cta: "Ask about a brand",
  /** The opening: an arm traces the small icon and paints the same logo on a truck door. */
  arm: {
    pull: "Draw it", again: "Draw it again", hint: "Or drag the orange ball.",
    status: "The arm traced the small icon, and the same logo is now painted on the truck door.",
    note: "Ridgeview is a demo brand I made.",
  },
  /** The magnifier over a fuzzy old logo. */
  /** The fan deck: one blade for each part of the kit. `src` is its picture, `alt` what it shows. */
  deck: {
    hint: "Drag the deck, or tap a blade.", label: "The brand kit as a fan deck. Use the arrow keys to turn it.",
    blades: ["Logo, as SVG and PNG", "Logo for dark backgrounds, as SVG and PNG", "Favicon, sharp when tiny", "Covers for social pages and Google", "Colors, with print and web codes", "Fonts for headings and text"],
  },
  loupe: { hint: "Drag the magnifier.", label: "Magnifier. Drag it, or use the arrow keys, to see the redrawn logo under the fuzzy one." },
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
  title: `Small Business Website Design, San Diego | ${brand.name}`,
  description:
    "Custom interactive websites for small businesses, built in San Diego for clients anywhere. Lead forms, local SEO and AI Search setup, $0/mo hosting.",
  eyebrow: "Interactive websites",
  headline: "A website people enjoy using, and call from.",
  answer:
    `I design and build custom websites for small businesses in San Diego and for clients anywhere. An Interactive Flagship Site is ${price.site} and takes 5 to 8 days.`,
  cta: "Ask about a website",
  /** The opening: a shop shutter goes up and the lit window is the website. */
  shop: {
    pull: "Open the shop", again: "Open it again", hint: "Or drag the orange ball up.",
    status: "The shutter is up. Behind it, a lit window with a headline and a model house.",
  },
  /** The meter on the wall. */
  meter: { big: "$0", small: "a month to host", label: "Tap the meter" },
  /** The turntable. */
  turn: { hint: "Slide the orange ball to turn the house.", label: "Model house on a turntable. Drag it, or use the arrow keys, to turn it." },
  /** The counter bell. Each press sends out the next sample request. */
  bell: {
    label: "Ring the bell", hint: "Ring the bell.", again: "Ring it again.",
    head: "New quote request", foot: "Sample. Yours go to your inbox.",
    cards: [
      { name: "Dana", job: "Kitchen remodel", place: "La Mesa", when: "Starting in spring" },
      { name: "Marcus", job: "Two bathrooms", place: "Santee", when: "As soon as possible" },
      { name: "Elena", job: "Backyard ADU", place: "El Cajon", when: "Still planning" },
    ],
  },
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

export const localSeoPage = {
  title: `Local SEO and AI Search Setup in El Cajon | ${brand.name}`,
  description:
    `Help nearby customers find you on Google Maps, in search and in AI answers. Service pages, business details and listings for San Diego shops. ${price.seo}.`,
  eyebrow: "Local SEO and AI search",
  headline: "Be easy to find when someone nearby needs you.",
  answer:
    `I set up the pages, business details and listings that Google and AI search read, for local businesses in El Cajon, East County and San Diego. Local SEO + AI Search Setup is ${price.seo} and takes 4 to 7 days.`,
  cta: "Ask about local search",
  /** The map in the opening: who searches, from where, and what on your side answers it. */
  searches: [
    { from: "La Mesa", ask: "kitchen remodel near me", gets: "Your kitchen remodeling page" },
    { from: "Lakeside", ask: "who fixes AC on a Sunday?", gets: "Your hours and phone number" },
    { from: "Spring Valley", ask: "best reviewed roofer nearby", gets: "Your Google reviews" },
  ],
  mapNote: "The roads and hills are real. The searches are examples, and no one can promise a ranking.",
  mapCredit: "Roads \u00a9 OpenStreetMap contributors, Overture Maps. Terrain: USGS.",
  /** The demo on the page: one question, what the page says, and what a search engine takes from it. */
  exhibit: [
    { ask: "What do you do?", page: "Kitchen remodels, bathroom remodels, ADUs and whole-home remodels.", fact: "Services", value: "Kitchen, bathroom, ADU, whole home" },
    { ask: "Where do you work?", page: "We work in El Cajon, La Mesa, Santee, Alpine and Rancho San Diego.", fact: "Area served", value: "Five East County communities" },
    { ask: "How do I reach you?", page: "Call (619) 555-0180 or send the quote form.", fact: "Phone", value: "(619) 555-0180" },
  ],
  /** The press after the map: the same page before and after the visitor pulls the handle. */
  press: {
    title: "I write the page for people, then press out the facts for search.",
    pull: "Pull the press",
    again: "Press it again",
    hint: "Or drag the orange handle.",
    note: "Example from Ridgeview Remodeling, a demo brand I made.",
  },
  /** The cabinet after the press: three places that disagree until the visitor turns the crank. */
  listings: {
    title: "Everywhere they look, they find the same number.",
    pull: "Turn the crank",
    again: "Turn it again",
    hint: "Or drag the orange handle.",
    before: "An old phone number on one site and an old address on another make people doubt you. I give you a checklist to line up Google Business Profile, Bing Places and the other places people look.",
    after: "You also get a printed card with a QR code, so a happy customer can leave a review in a few taps.",
    note: "Ridgeview is a demo brand with invented details. Your card opens your own review form.",
    status: "Google, Bing and Maps now show the same name and phone number, and a printed review card came out of the top.",
  },
  sections: [
    {
      title: "Pages that answer the search",
      body: "A page for each service you want to be known for, and for a city when you have something real to say about working there. I don't copy one page twenty times and swap the city name.",
    },
    {
      title: "Details a machine can read",
      body: "Your services, area, phone number and common questions, marked up in the format search engines use. They say the same thing everywhere, so nothing contradicts your listing.",
    },
    {
      title: "Listings and reviews",
      body: "A checklist to line up Google Business Profile, Bing Places and the other places people look, and a printed card with a QR code so a happy customer can leave a review in a few taps.",
    },
    {
      title: "Made for East County",
      body: "I live and work in El Cajon. If you serve La Mesa, Santee, Lakeside, Alpine or Spring Valley, I can meet you there and write about the work you do there.",
    },
    {
      title: "What AI search needs",
      body: "Google says its AI answers use the same basics as normal search: pages it can open, clear facts and something worth quoting. So this is one job, not two.",
    },
    {
      title: "What I won't promise",
      body: "Nobody controls where Google or ChatGPT puts you. I won't sell you a number one spot. You get the groundwork done properly and a list of what to keep doing.",
    },
  ],
  offers: [
    { name: "Local SEO + AI Search Setup", price: price.seo, time: "4 to 7 days", body: "Service and city pages, business details, the listings checklist and the review card, added to a site you already have." },
    { name: "Full Local Authority", price: price.authority, time: "About 2 to 3 weeks", body: "The same setup with a new logo kit and a custom website, for less than buying them apart." },
    { name: "Growth, monthly plan", price: price.growth, time: "Month to month", body: "Optional. Up to 2 hours a month for photos, reviews, listing upkeep and a short report." },
  ],
  faq: [
    { q: "How much does local SEO cost?", a: `The one-time setup is ${price.seo}. You get one fixed price in writing before any work starts. Monthly upkeep is optional, from ${price.care}.` },
    { q: "How long until people find me?", a: "The setup takes 4 to 7 days. After that, search engines decide when to visit and what to show. It can take weeks or months, and a brand new site usually takes longer." },
    { q: "Can I be on Google Maps if I work from home?", a: "Usually, yes, if you meet customers in person, like a contractor who goes to their homes. You hide your home address and list the area you serve. A business that only works online doesn't qualify." },
    { q: "How do I show up in ChatGPT or Google's AI answers?", a: "Start with the same things: a site search engines can read, the same facts everywhere, and real reviews and mentions on other sites. Nobody can buy or guarantee a place in the answer." },
    { q: "Do I need a new website first?", a: "Not always. Send me the link. If your site can be edited and loads well, I add to it. If it gets in the way, I'll tell you." },
    { q: "Who sets up the accounts?", a: "You own them. Your Google Business Profile, Search Console and Bing accounts are in your name, and I work as a guest." },
  ],
} as const;

export const automationPage = {
  title: `Business Automation for Small Business, San Diego | ${brand.name}`,
  description:
    `Custom software that takes quotes, invoices and follow-ups off your desk, plus ready-made tools for contractors. Start with a ${price.automationAudit} audit.`,
  eyebrow: "Automation and tools for trades",
  headline: "Take the repeat work off your desk.",
  answer:
    `I build small, dependable software for local businesses in San Diego and clients anywhere. It starts with a ${price.automationAudit} audit, credited toward your first build. Contractors can also pick a ready-made tool at one set price.`,
  cta: "Ask about automation",
  machine: {
    pull: "Turn the handle", again: "Do it again", hint: "Or drag the orange ball.",
    status: "The pile went through the machine and came out as one stack. Quotes sent, invoices filed, reports ready.",
  },
  jobs: [
    { now: "Typed from scratch every time.", then: "Filled in from the request, ready for you to check." },
    { now: "Copied over from the quote.", then: "Made from the quote they approved." },
    { now: "Photos and notes in five places.", then: "One page, built from the day's notes." },
    { now: "The same details typed again and again.", then: "Typed once, then sent where they're needed." },
    { now: "Put together by hand, late.", then: "Waiting for you on Monday." },
  ],
  tools: [onPage(pages.trades, "reply", "https://nifty-lead-response.pages.dev/"), onPage(pages.trades, "review", "https://nifty-review-ask.pages.dev/")],
  sections: [
    {
      title: "I ran stores first",
      body: "Payroll, inventory, vendors and the daily reports were my job before software was. I know what it costs when one number is typed wrong on a Tuesday.",
    },
    {
      title: "Start with the audit",
      body: "I watch how the work gets done and write it down. You get a map of the repeated jobs, an honest estimate of the hours they take and a fixed price to fix each one. It's yours to keep either way.",
    },
    {
      title: "Then build one thing",
      body: "Pick an item and I build it. You see working software every week. At handover you get the code, the instructions and a walkthrough.",
    },
    {
      title: "Good jobs to hand over",
      body: "Quotes and invoices, job reports, new customer intake, and the weekly spreadsheet nobody wants to touch. If someone copies the same data between the same places, it's a good start.",
    },
    {
      title: "Instant Lead Response",
      body: "When you miss a call, the customer gets a text back while you are still on the job, and you get their name, job and city. It works on top of Jobber or Housecall Pro.",
    },
    {
      title: "Review Ask",
      body: "When the job is done, the customer gets one polite message with your real Google review link, and a single reminder only if they never tapped it.",
    },
  ],
  offers: [
    { name: "Automation audit", price: price.automationAudit, time: "About one week", body: "A written map of the repeat work, with a fixed price on each fix. Credited toward your first build." },
    { name: "Custom automation build", price: price.automationBuild, time: "Usually two to four weeks", body: "One job from the map, built, tested and handed over with the code." },
    { name: "Instant Lead Response", price: price.instantLead, time: "One time", body: "Installed on your number and your form." },
    { name: "Review Ask", price: price.reviewAsk, time: "One time", body: "Your branded page, your wording and your real review link." },
    { name: "Both tools together", price: price.tradesPair, time: "One time", body: `One install, ${price.pairSaving} less than buying them apart.` },
  ],
  faq: [
    { q: "How much does automation cost?", a: `The audit is ${price.automationAudit}, credited toward the first build. Custom builds run ${price.automationBuild}. Ready-made tools for trades start at ${price.reviewAsk}.` },
    { q: "Can I try the tools first?", a: "Yes. All four trade tools have a free demo you can use in your browser, including Lead Follow-up and Job Cost Check." },
    { q: "Do I own the software?", a: "For a custom build, yes. The code, the repository and the instructions are yours at handover." },
    { q: "What else will I pay for?", a: "Your own text messaging, and Jobber or Housecall Pro if you use them. Some builds use a paid service, and I tell you what it costs before you commit." },
    { q: "How much of my time does it take?", a: "About two hours during the audit, plus a walkthrough of how the work gets done today and a few sample files." },
    { q: "Do you work outside San Diego?", a: "Yes. I work remotely with clients across the US and in other countries, in English, Portuguese and Spanish." },
  ],
} as const;
