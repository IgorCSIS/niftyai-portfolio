/**
 * Every price Nifty Studio shows, in one place.
 *
 * Ready-made products and services with a set scope have one fixed price.
 * Work drawn or coded from scratch has a range, then a fixed quote in writing.
 * The estimator, packages, ready-made section, contact form, FAQ, subpages,
 * structured data and llms.txt all read from here, so change a price once.
 */

type Range = { readonly min: number; readonly max: number };

export const money = (n: number): string => `$${n.toLocaleString("en-US")}`;
export const range = (r: Range): string => `${money(r.min)} to ${money(r.max)}`;

/** Custom work from scratch: ranges. */
export const custom = {
  brand: { min: 800, max: 1400 },
  site: { min: 1800, max: 3200 },
  seo: { min: 800, max: 1500 },
  brandSite: { min: 2400, max: 4200 },
  authority: { min: 3000, max: 5400 },
  automationBuild: { min: 2500, max: 6000 },
} as const;

/** Set scope: one fixed price each. */
export const fixed = {
  automationAudit: 750,
  instantLead: 1250,
  reviewAsk: 750,
  tradesPair: 1800,
  /** Monthly plans. */
  care: 149,
  growth: 349,
  partner: 749,
} as const;

/** Display strings. */
export const price = {
  brand: range(custom.brand),
  site: range(custom.site),
  seo: range(custom.seo),
  brandSite: range(custom.brandSite),
  authority: range(custom.authority),
  automationBuild: range(custom.automationBuild),
  automationAudit: money(fixed.automationAudit),
  instantLead: money(fixed.instantLead),
  reviewAsk: money(fixed.reviewAsk),
  tradesPair: money(fixed.tradesPair),
  care: `${money(fixed.care)}/mo`,
  growth: `${money(fixed.growth)}/mo`,
  partner: `${money(fixed.partner)}/mo`,
  /** All three monthly plans as one span. */
  plans: `${money(fixed.care)} to ${money(fixed.partner)}/mo`,
  /** What the pair saves against buying both tools separately. */
  pairSaving: money(fixed.instantLead + fixed.reviewAsk - fixed.tradesPair),
} as const;

/** Lowest and highest one-time price on the site, for structured data. */
export const overall = `${money(Math.min(custom.brand.min, custom.seo.min, fixed.reviewAsk, fixed.automationAudit))} to ${money(custom.automationBuild.max)}`;

/** Contact form choices. Links that prefill the form use the same strings. */
export const need = {
  brandSite: `Brand + Flagship Site (${price.brandSite})`,
  authority: `Full Local Authority (${price.authority})`,
  brand: `Brand + Vector Logo Kit (${price.brand})`,
  site: `Interactive Flagship Site (${price.site})`,
  seo: `Local SEO + AI Search Setup (${price.seo})`,
  instantLead: `Instant Lead Response (${price.instantLead})`,
  reviewAsk: `Review Ask (${price.reviewAsk})`,
  tradesPair: `Instant Lead Response + Review Ask (${price.tradesPair})`,
  audit: `Automation audit (${price.automationAudit})`,
  build: `Custom automation build (${price.automationBuild})`,
  care: `Care, monthly plan (${price.care})`,
  growth: `Growth, monthly plan (${price.growth})`,
  partner: `Partner, monthly plan (${price.partner})`,
  unsure: "Not sure yet, want to talk it through",
} as const;
