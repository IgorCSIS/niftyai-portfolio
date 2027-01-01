/** Fills structured data with the prices in data/prices.ts, so search results always match the page. */
import { custom, fixed, overall } from "../data/prices";
import { readyMade } from "../data/site";

const BUSINESS = "https://niftystudio.pages.dev/#business";

const ranges: Record<string, { min: number; max: number }> = {
  "Brand + Vector Logo Kit": custom.brand,
  "Interactive Flagship Site": custom.site,
  "Local SEO + AI Search Setup": custom.seo,
  "Workflow Automation": { min: fixed.automationAudit, max: custom.automationBuild.max },
  "Brand + Flagship Site": custom.brandSite,
  "Full Local Authority": custom.authority,
};
const flat: Record<string, number> = { Care: fixed.care, Growth: fixed.growth, Partner: fixed.partner, "Automation audit": fixed.automationAudit };
const readyMadePrice: Record<string, number> = {
  "instant-lead": fixed.instantLead,
  "trades-pair": fixed.tradesPair,
  "review-ask": fixed.reviewAsk,
};

function priceOffer(offer: any, name: string) {
  const spec = offer.priceSpecification ?? {};
  if (name in ranges) {
    return { ...offer, priceSpecification: { ...spec, minPrice: ranges[name].min, maxPrice: ranges[name].max } };
  }
  if (name in flat) {
    return { ...offer, price: flat[name], priceSpecification: { ...spec, price: flat[name] } };
  }
  throw new Error(`No price in prices.ts for the structured data offer "${name}"`);
}

export function withPrices(graph: any[]): any[] {
  const priced = graph.map((node) => {
    if (node["@type"] === "ProfessionalService") return { ...node, priceRange: overall };
    if (node["@type"] === "Offer") return priceOffer(node, node.name);
    if (node.offers) return { ...node, offers: priceOffer(node.offers, node.name) };
    return node;
  });
  const products = readyMade.items.map((item) => ({
    "@type": "Offer",
    "@id": `https://niftystudio.pages.dev/#offer-${item.id}`,
    name: item.id === "trades-pair" ? "Instant Lead Response and Review Ask, installed together" : item.name,
    description: item.hook,
    price: readyMadePrice[item.id],
    priceCurrency: "USD",
    seller: { "@id": BUSINESS },
    url: "https://niftystudio.pages.dev/#ready-made",
  }));
  return [...priced, ...products];
}
