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
 *  - Prices stated here are the prices stated on the page. If one changes,
 *    change it here and both the visible copy and the JSON-LD follow.
 *  - No em dashes or en dashes in user-facing copy.
 */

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
  keywords: [
    "branding San Diego",
    "logo design East County",
    "vector logo tracing",
    "web design El Cajon",
    "local SEO San Diego",
    "AI Search optimization",
    "interactive websites San Diego",
    "Python automation San Diego",
    "Nifty Studio",
    "Igor Lima",
  ],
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
  headlinePre: "Brands and websites that",
  headlineAccent: "win the first three seconds.",
  sub: "Custom branding, vector logo craft, and interactive websites for San Diego and East County businesses that want to show up on Google and in AI Search. Python automation stays on the bench when the busywork is the real problem.",
  primaryCta: { label: "Get a fixed quote", href: "#contact" },
  secondaryCta: { label: "See a before and after", href: "#before-after" },
  panel: {
    label: "Studio Showcase",
    title: "Ridgeview Remodeling",
    lines: [
      "Vector-traced mark and extracted palette",
      "Interactive contractor site with a live quote form",
      "The same craft I bring to a real local business",
    ],
    footnote: "Open the live demo. Then drag the before and after below.",
    href: "https://ridgeview-demo.pages.dev/",
    image: "images/work/ridgeview.webp",
    imageAlt: "Ridgeview Remodeling demo homepage, a studio showcase by Igor Lima",
  },
} as const;

export const trustStrip = [
  "El Cajon / San Diego",
  "Branding and vector logos",
  "Interactive websites",
  "Fixed quotes",
  "EN / PT / ES",
] as const;

export const lanes = {
  label: "Services",
  title: "The public face of the business, and the work behind it.",
  intro:
    "Most owners come to me for a brand and a site that show up on Google and in AI search. Some already have that and need office work to stop eating the week. Either way, you talk to the person building it.",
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
      "$500 automation audit, credited toward the first build",
      "$2,000 to $5,000 custom automation builds",
      "You own the code and the repository at handover",
    ],
    href: "#automation",
    cta: "See the automation lane",
  },
} as const;

export const transform = {
  label: "Before and after",
  title: "Drag the handle. Watch a local trade get a real brand.",
  intro:
    "Ridgeview Remodeling is a Studio Showcase. The raw mark, the traced vector, the palette, and the live site are all on this page so you can judge the craft yourself.",
  note: "Studio Showcase",
  liveHref: "https://ridgeview-demo.pages.dev/",
  stages: [
    {
      id: "logo",
      label: "Raw logo",
      afterLabel: "Vector-traced SVG",
      caption: "A fuzzy raster sketch becomes a clean vector mark that holds at favicon size and on a truck door.",
    },
    {
      id: "system",
      label: "Traced mark",
      afterLabel: "Palette and type",
      caption: "The traced mark locks a color system and a type pairing the rest of the brand can actually use.",
    },
    {
      id: "site",
      label: "Brand system",
      afterLabel: "Interactive website",
      caption: "The system becomes a live site with prices, process, and a quote form that delivers.",
    },
  ],
} as const;

export const showcase = {
  label: "Curated brand systems",
  title: "Three studio concepts. One standard of craft.",
  intro:
    "Switch between three fully art-directed Studio Showcase brands. Each one has a custom geometric mark, a locked palette, a type pairing, and a site hero built to win the first look. Your business gets the same treatment, traced from your real art.",
  cta: "Request a Free Custom Preview for Your Business",
  concepts: [
    {
      id: "ridgeview",
      name: "Ridgeview Remodeling",
      trade: "Remodeling",
      style: "Ink, clay, and paper",
      kicker: "East County remodeling",
      headline: "Brand and websites for local businesses that want more calls.",
      sub: "A clear process, honest ranges, and a quote path that stays in reach on a phone.",
      display: "Fraunces",
      body: "Manrope",
      colors: {
        ink: "#0F1C2E",
        paper: "#FAF7F2",
        accent: "#C2410C",
        mute: "#8A8175",
      },
      trust: ["Licensed remodeler", "Written scope", "East County"],
      services: ["Kitchens", "Baths", "ADUs"],
    },
    {
      id: "pacific",
      name: "Pacific Crest Detailing",
      trade: "Auto Detailing",
      style: "Night signal",
      kicker: "Mobile auto detailing",
      headline: "Paint correction and ceramic, booked from the driveway.",
      sub: "High-contrast type, a sharp offer, and a booking button that never hides.",
      display: "Syne",
      body: "Manrope",
      colors: {
        ink: "#090807",
        paper: "#F7F3EB",
        accent: "#FF4D1A",
        mute: "#A89F90",
      },
      trust: ["Mobile service", "Ceramic coating", "Same-week booking"],
      services: ["Correction", "Ceramic", "Interior"],
    },
    {
      id: "canyon",
      name: "Canyon & Clay",
      trade: "Landscaping",
      style: "Grove and clay",
      kicker: "Landscaping and outdoor living",
      headline: "Outdoor rooms built for dry heat and long evenings.",
      sub: "Design, install, and seasonal care, presented with the same calm as the yard itself.",
      display: "Fraunces",
      body: "Manrope",
      colors: {
        ink: "#1A241C",
        paper: "#F3EDE1",
        accent: "#3F6B4A",
        mute: "#8A7A62",
      },
      trust: ["Design and install", "Drought-wise planting", "Seasonal care"],
      services: ["Design", "Install", "Care"],
    },
  ],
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
      min: 350,
      max: 500,
      timeline: "4 to 6 days",
    },
    {
      id: "site",
      name: "Interactive Flagship Site",
      blurb: "Custom Astro site, $0/mo hosting, working lead form, and a Before/After or quote estimator.",
      min: 400,
      max: 550,
      timeline: "5 to 8 days",
    },
    {
      id: "seo",
      name: "Local SEO + AI Search Setup",
      blurb: "Service and city pages, LocalBusiness schema, listing sync checklist, printable QR review card.",
      min: 450,
      max: 800,
      timeline: "4 to 7 days",
    },
    {
      id: "automation",
      name: "Workflow Automation",
      blurb: "Starts with the $500 audit. Custom builds run $2,000 to $5,000 after the map is written.",
      min: 500,
      max: 5000,
      timeline: "1 week audit, then 2 to 4 weeks",
    },
  ],
  packages: {
    brandSiteMin: 750,
    brandSiteMax: 1000,
    authorityMin: 1200,
    authorityMax: 1800,
    brandSiteTimeline: "About 10 to 14 days",
    authorityTimeline: "About 2 to 3 weeks",
  },
} as const;

export const packages = {
  label: "Packages",
  title: "Honest ranges up front. A fixed quote before we start.",
  intro:
    "Brand and site work is the front door. Automation is the second lane. Care is optional. Nothing here is a retainer you cannot leave.",
  items: [
    {
      id: "brand-site",
      name: "Brand + Flagship Site",
      price: "$750 to $1,000",
      duration: "About 10 to 14 days",
      featured: true,
      badge: "A good place to start",
      body: "The full public face: a vector logo pack, a brand guide, and a custom interactive site that can take a lead the same day it goes live.",
      bullets: [
        "Vector-traced logo pack: SVG, PNG, favicon, social and Google Business Profile cover",
        "Extracted brand color and font guide",
        "Custom interactive Astro site with $0/mo hosting",
        "Interactive Before/After or live quote estimator",
        "Working lead form with instant email alerts",
      ],
      need: "Brand + Flagship Site ($750 to $1,000)",
    },
    {
      id: "authority",
      name: "Full Local Authority",
      price: "$1,200 to $1,800",
      duration: "About 2 to 3 weeks",
      featured: false,
      badge: "",
      body: "Everything in Brand + Flagship Site, plus the pages and markup that help a San Diego business get named on Google and in AI Search.",
      bullets: [
        "Everything in Brand + Flagship Site",
        "Dedicated Service and City pages",
        "LocalBusiness, Service, and FAQPage JSON-LD for Google and AI Search",
        "Google Business Profile, Bing Places, and ChatGPT listing sync checklist",
        "Printable QR review card",
      ],
      need: "Full Local Authority ($1,200 to $1,800)",
    },
    {
      id: "care",
      name: "Care Plan",
      price: "$75 to $150/mo",
      duration: "Month to month",
      featured: false,
      badge: "Optional",
      body: "For owners who want the site and listings kept current after launch. Cancel whenever. Plenty of people never need this.",
      bullets: [
        "Monthly photo and review updates",
        "Seasonal promos on the site",
        "Ongoing listing upkeep",
      ],
      need: "Care Plan ($75 to $150/mo)",
    },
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
      price: "$500",
      duration: "About one week",
      body: "I sit with you and your team, watch how the work actually gets done, and write it down. You get a map of every repetitive workflow, an honest estimate of the hours it burns, and a ranked list of what to automate first with a fixed price on each item.",
      bullets: [
        "Written deliverable you keep, whatever you decide next",
        "Fixed prices on every recommendation",
        "Credited toward your first build",
      ],
      need: "The $500 automation audit",
    },
    {
      step: "02",
      name: "Custom automation build",
      price: "$2,000 to $5,000",
      duration: "Usually two to four weeks",
      body: "Pick an item off the audit and I build it. Fixed quote agreed before I start. You see working software every week. At handover you get the code, the documentation, and a walkthrough.",
      bullets: [
        "Fixed price agreed before work starts",
        "Working software demoed weekly",
        "You own the code and the repository",
      ],
      need: "A custom automation build",
    },
  ],
} as const;

export const work = {
  label: "Selected work",
  title: "Live work you can open and judge.",
  intro:
    "Live builds you can open on your phone. The contractor pieces follow one job from the first call to the final invoice.",
  note: "These are studio showcases and live tools, not client case studies. Ridgeview Remodeling is a demo brand. Instant Lead Response, Review Ask, and Job Cost Odd-One-Out are labeled demos on their own pages. Nothing here invents a testimonial or a revenue number.",
  projects: [
    {
      name: "Ridgeview Remodeling",
      tagline: "Brand and lead-capture site for an East County remodeler",
      status: "Demo brand",
      tone: "demo",
      summary:
        "Vector mark, extracted palette, honest price ranges, and a quote form that actually delivers. The front of the same lead loop the other contractor pieces pick up.",
      image: "images/work/ridgeview.webp",
      imageAlt: "Homepage preview of the Ridgeview Remodeling studio showcase",
      links: [
        { label: "Open the demo", href: "https://ridgeview-demo.pages.dev/", external: true },
        { label: "Read the code", href: "https://github.com/IgorCSIS/ridgeview-remodeling-demo", external: true },
      ],
      featured: true,
    },
    {
      name: "Instant Lead Response",
      tagline: "Instant customer reply and owner SMS notify for trades",
      status: "Demo",
      tone: "demo",
      summary:
        "A click-through demo paced to the real clock. The lead lands, the customer gets a text back, and the owner's phone buzzes with the job. Demo only. Nothing is sent.",
      image: "images/work/instant-lead.webp",
      imageAlt: "Homepage preview of the Instant Lead Response demo",
      links: [
        { label: "Open the demo", href: "https://igorcsis.github.io/instant-lead-response/", external: true },
        { label: "Read the code", href: "https://github.com/IgorCSIS/instant-lead-response", external: true },
      ],
      featured: false,
    },
    {
      name: "Lead Follow-up",
      tagline: "Same-day text and email drafts for contractor leads",
      status: "Live tool",
      tone: "live",
      summary:
        "A free browser tool that turns a CSV of leads into a ready-to-send text and email for each one. No account, no API key, and the list never leaves the device.",
      image: "images/work/lead-followup.webp",
      imageAlt: "Homepage preview of the Lead Follow-up browser tool",
      links: [
        { label: "Open the tool", href: "https://igorcsis.github.io/lead-followup/", external: true },
        { label: "Read the code", href: "https://github.com/IgorCSIS/lead-followup", external: true },
      ],
      featured: false,
    },
    {
      name: "Review Ask",
      tagline: "The after-job Google review ask for trades",
      status: "Demo",
      tone: "demo",
      summary:
        "One short message after the job, a reminder only if the link was never tapped, and a thank-you after it is. Nothing is offered for a review. Demo only. Nothing is sent.",
      image: "images/work/review-ask.webp",
      imageAlt: "Homepage preview of the Review Ask demo",
      links: [
        { label: "Open the demo", href: "https://igorcsis.github.io/review-ask/", external: true },
        { label: "Read the code", href: "https://github.com/IgorCSIS/review-ask", external: true },
      ],
      featured: false,
    },
    {
      name: "Job Cost Odd-One-Out",
      tagline: "The closed-job cost check for trades",
      status: "Demo",
      tone: "demo",
      summary:
        "Two dozen made-up closed jobs. One button finds the job sitting farthest from the pack and names the line that put it there, in two plain sentences.",
      image: "images/work/job-cost.webp",
      imageAlt: "Homepage preview of the Job Cost Odd-One-Out demo",
      links: [
        { label: "Open the demo", href: "https://igorcsis.github.io/job-cost-odd-one-out/", external: true },
        { label: "Read the code", href: "https://github.com/IgorCSIS/job-cost-odd-one-out", external: true },
      ],
      featured: false,
    },
    {
      name: "NiftyStats",
      tagline: "Statistics in the browser, no install",
      status: "Live",
      tone: "live",
      summary:
        "Real Python in the browser tab. Load a file, run the test, read the output. Nothing gets uploaded because nothing leaves the machine.",
      image: "images/work/niftystats.webp",
      imageAlt: "Homepage preview of NiftyStats, statistics in the browser",
      links: [
        { label: "Open NiftyStats", href: "https://igorcsis.github.io/niftystats/", external: true },
      ],
      featured: false,
    },
    {
      name: "MASTER Prompt Library",
      tagline: "A working library of prompts used in client builds",
      status: "Live",
      tone: "live",
      summary:
        "A career-grade prompt library built on the MASTER framework. Open it, search it, and use the prompts. This is a live tool, not a PDF sitting in a folder.",
      image: "images/work/prompt-library.webp",
      imageAlt: "Homepage preview of the MASTER Prompt Library",
      links: [
        { label: "Open the library", href: "https://igorcsis.github.io/prompt-library/", external: true },
      ],
      featured: false,
    },
  ],
  also: {
    title: "Also built",
    items: [
      { name: "NiftyVid", note: "Video generation tooling and pipelines" },
      { name: "PolicyGuard", note: "Defensive log classifier compiled into a DFA" },
    ],
  },
} as const;

export const about = {
  label: "About",
  title: "I ran stores before I wrote software. It shows.",
  paragraphs: [
    "I spent years operating mattress stores. Payroll, inventory, vendors, the daily reports, the month that goes sideways because one number was typed wrong on a Tuesday. I know what a weak brand and a slow week cost a small business because I paid for both.",
    "Now I draw the mark, build the site, and write the software that removes the busywork. Vector logos and interactive Astro sites for the public face. Python when the office is the bottleneck. I study Applied AI at Grossmont and I am based in El Cajon.",
    "I work with people directly. No account manager, no handoff to a junior you never met. You talk to the person building it, which is why the quotes are fixed and the timelines are short.",
  ],
  facts: [
    { k: "Based in", v: "El Cajon, California" },
    { k: "Languages", v: "English, Portuguese, Spanish" },
    { k: "Studying", v: "Applied AI at Grossmont College" },
    { k: "Works with", v: "Small businesses in San Diego and clients anywhere, remote" },
    { k: "Reply time", v: "Within one business day" },
  ],
  stack: [
    "Vector logos",
    "Astro",
    "Local SEO",
    "JSON-LD",
    "Python",
    "TypeScript",
    "Automation",
  ],
} as const;

export const faq = {
  label: "Questions",
  title: "The things people ask before they write.",
  items: [
  {
    "q": "What do you build for local businesses?",
    "a": "Logos, brands and interactive websites for contractors and small businesses in El Cajon, East County and San Diego, and for clients anywhere who work with me remotely. I also set up local search so people can find you on Google and in AI search. If office work is the real problem, I build automation too."
  },
  {
    "q": "How much does a website or brand cost?",
    "a": "A Brand + Vector Logo Kit is $350 to $500. An Interactive Flagship Site is $400 to $550. Most owners pick Brand + Flagship Site at $750 to $1,000. Full Local Authority is $1,200 to $1,800. You get a fixed quote before any work starts."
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
    "a": "Yes, you own it. Logo files, site code, repository and documentation all transfer to you at handover. Hosting can sit on GitHub Pages or Cloudflare Pages at $0/mo. There is no license to keep paying. The Care Plan at $75 to $150/mo is optional, and you can cancel whenever."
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
    "a": "Yes. Automation starts with a $500 audit that is credited toward the first build. Custom builds run $2,000 to $5,000 after the map is written. You own the code and the repository at handover."
  }
],
} as const;

export const contact = {
  label: "Contact",
  title: "Tell me what the business needs to look like, or what is eating the week.",
  intro:
    "A short note is enough. I read everything myself and reply within one business day. If it looks like a fit, your fixed quote comes back in writing within one business day. Want to talk it through? A short call is optional.",
  needs: [
    "Brand + Flagship Site ($750 to $1,000)",
    "Full Local Authority ($1,200 to $1,800)",
    "Care Plan ($75 to $150/mo)",
    "Brand + Vector Logo Kit",
    "Interactive Flagship Site",
    "Local SEO + AI Search Setup",
    "The $500 automation audit",
    "A custom automation build",
    "Not sure yet, want to talk it through",
  ],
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
    "Vector logo kits and brand identity for small businesses in San Diego and remote. SVG, PNG, favicon, social covers and a color and font guide. $350 to $500.",
  eyebrow: "Brand identity",
  headline: "A logo that holds at favicon size and on a truck door.",
  answer:
    "Igor Lima of Nifty Studio draws and vector-traces logos for small businesses in San Diego and for clients anywhere. A Brand + Vector Logo Kit ($350 to $500) includes SVG, PNG, favicon, social and Google Business Profile covers, plus an extracted color and font guide. Most owners pair it with a flagship site in the $750 to $1,000 range.",
  sections: [
    {
      title: "What you get",
      body: "A traced vector mark, a small lockup system, and files named so a printer, a sign shop, and a website can all use them. No mystery folder of flattened screenshots.",
    },
    {
      title: "How the tracing works",
      body: "If you already have a sketch, a photo of a truck magnet, or a fuzzy PNG, I rebuild it as clean SVG paths. You see the raw mark and the traced mark side by side before anything else is designed.",
    },
    {
      title: "Where it goes next",
      body: "The same palette and type pairing become the flagship site, the Google Business Profile cover, and the social cards. Full Local Authority adds service pages, city pages, and schema so search engines can quote the business accurately.",
    },
  ],
} as const;

export const websitesPage = {
  title: "Interactive Website Design for Small Business | Nifty Studio",
  description:
    "Custom interactive websites for small businesses, built in San Diego for clients anywhere. Lead forms, local SEO and AI Search setup, $0/mo hosting.",
  eyebrow: "Interactive websites",
  headline: "A site a local owner can send, and a search engine can read.",
  answer:
    "Igor Lima of Nifty Studio builds custom interactive websites for small businesses in San Diego and for clients anywhere. A Brand + Flagship Site runs $750 to $1,000 and includes a working lead form, $0/mo hosting, and an interactive Before/After or quote estimator. Full Local Authority runs $1,200 to $1,800 and adds service pages, city pages, and LocalBusiness schema for Google and AI search.",
  sections: [
    {
      title: "What the site has to do",
      body: "Say what the business does, where it works, what it costs in honest ranges, and how to ask for a quote. The Ridgeview Remodeling showcase is the public example of that pattern, labeled as a demo brand.",
    },
    {
      title: "How it is built",
      body: "Static Astro, very little JavaScript, and hosting on GitHub Pages or Cloudflare Pages. The contact form posts to Web3Forms and lands in the studio inbox. You own the repository at handover.",
    },
    {
      title: "Search and AI Search",
      body: "Titles, descriptions, canonical URLs, Open Graph, and JSON-LD are part of the build, not a later add-on. Full Local Authority adds Service and City pages plus a listing sync checklist for Google Business Profile, Bing Places, and ChatGPT.",
    },
  ],
} as const;
