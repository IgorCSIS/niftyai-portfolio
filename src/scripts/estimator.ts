/**
 * Tap-to-select quote estimator.
 *
 * Brand + site maps to the published Brand + Flagship Site range.
 * Adding local search maps to Full Local Authority. Automation stays
 * on its own audit and build range so the two lanes do not blur.
 */

import { writeSalesBrief } from "./brief";
import { scrollToId } from "./motion";
import { packages, automation } from "../data/site";

interface CardPrice {
  min: number;
  max: number;
  timeline: string;
  name: string;
}

const CARD_PRICES: Record<string, CardPrice> = {
  brand: { min: 350, max: 500, timeline: "4 to 6 days", name: "Brand + Vector Logo Kit" },
  site: { min: 400, max: 550, timeline: "5 to 8 days", name: "Interactive Flagship Site" },
  seo: { min: 450, max: 800, timeline: "4 to 7 days", name: "Local SEO + AI Search Setup" },
  automation: { min: 500, max: 5000, timeline: "1 week audit, then 2 to 4 weeks", name: "Workflow Automation" },
};

function money(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

function summarize(selected: string[]): {
  price: string;
  timeline: string;
  note: string;
  need: string;
  message: string;
} {
  const has = (id: string) => selected.includes(id);
  const brandSite = has("brand") && has("site") && !has("seo");
  const authority = has("brand") && has("site") && has("seo");
  const onlySeo = has("seo") && !has("brand") && !has("site");

  let min = 0;
  let max = 0;
  let timeline = "";
  let need = "Not sure yet, want to talk it through";
  const names = selected.map((id) => CARD_PRICES[id]?.name).filter(Boolean);

  if (authority) {
    min = 1200;
    max = 1800;
    timeline = "About 2 to 3 weeks";
    need = "Full Local Authority ($1,200 to $1,800)";
  } else if (brandSite) {
    min = 750;
    max = 1000;
    timeline = "About 10 to 14 days";
    need = "Brand + Flagship Site ($750 to $1,000)";
  } else if (selected.length === 1 && has("automation")) {
    min = 500;
    max = 5000;
    timeline = CARD_PRICES.automation.timeline;
    need = "The $500 automation audit";
  } else {
    selected.forEach((id) => {
      const card = CARD_PRICES[id];
      if (!card) return;
      min += card.min;
      max += card.max;
    });
    timeline = selected.map((id) => CARD_PRICES[id]?.timeline).filter(Boolean).join(" / ");
    if (has("brand") && !has("site") && !has("seo") && !has("automation")) need = "Brand + Vector Logo Kit";
    else if (has("site") && !has("brand") && !has("seo") && !has("automation")) need = "Interactive Flagship Site";
    else if (onlySeo && !has("automation")) need = "Local SEO + AI Search Setup";
    else if (has("automation") && selected.length > 1) need = "Not sure yet, want to talk it through";
  }

  if (has("automation") && (authority || brandSite || has("brand") || has("site") || has("seo"))) {
    // Bundles set a fixed price, so automation is added here.
    // The fallback sum already includes the automation card exactly once.
    if (authority || brandSite) {
      min += CARD_PRICES.automation.min;
      max += CARD_PRICES.automation.max;
    } else {
      timeline = selected
        .filter((id) => id !== "automation")
        .map((id) => CARD_PRICES[id]?.timeline)
        .filter(Boolean)
        .join(" / ");
    }
    timeline = timeline + " plus automation";
  }

  const price = min === max ? money(min) : `${money(min)} to ${money(max)}`;
  const pkgLabel = (name: string): string => {
    const pkg = packages.items.find((item) => item.name === name);
    return pkg ? `${pkg.name} (${pkg.price})` : name;
  };
  const auditPrice = automation.steps[0]?.price ?? money(CARD_PRICES.automation.min);
  const withAutomation = has("automation") && (authority || brandSite);
  const note = authority
    ? withAutomation
      ? `${pkgLabel("Full Local Authority")} plus automation (starts with the ${auditPrice} audit).`
      : "This matches Full Local Authority: brand, flagship site, and local search setup."
    : brandSite
      ? withAutomation
        ? `${pkgLabel("Brand + Flagship Site")} plus automation (starts with the ${auditPrice} audit).`
        : "This matches Brand + Flagship Site. Add Local SEO to move into Full Local Authority."
      : "Ranges match the packages. Your fixed quote comes back in writing within one business day.";

  const message = `I used the quote estimator. Selected: ${names.join(", ")}. Estimated range: ${price}. Timeline: ${timeline}.`;

  return { price, timeline, note, need, message };
}

export function initEstimator(): void {
  const root = document.querySelector<HTMLElement>("[data-estimator]");
  if (!root) return;

  const cards = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-estimate-card]"));
  const priceEl = root.querySelector<HTMLElement>("[data-estimate-price]");
  const timelineEl = root.querySelector<HTMLElement>("[data-estimate-timeline]");
  const noteEl = root.querySelector<HTMLElement>("[data-estimate-note]");
  const send = root.querySelector<HTMLButtonElement>("[data-estimate-send]");
  const selected = new Set<string>();

  const render = (): void => {
    const ids = Array.from(selected);
    cards.forEach((card) => {
      const on = selected.has(card.dataset.estimateCard ?? "");
      card.setAttribute("aria-pressed", String(on));
    });

    if (ids.length === 0) {
      root.dataset.estimateNeed = "";
      if (priceEl) priceEl.textContent = "Pick a card";
      if (timelineEl) timelineEl.textContent = "Timeline appears here once you choose.";
      if (send) send.disabled = true;
      return;
    }

    const summary = summarize(ids);
    root.dataset.estimateNeed = summary.need;
    if (priceEl) priceEl.textContent = summary.price;
    if (timelineEl) timelineEl.textContent = summary.timeline;
    if (noteEl) noteEl.textContent = summary.note;
    if (send) send.disabled = false;
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.estimateCard;
      if (!id) return;
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
      render();
    });
  });

  send?.addEventListener("click", () => {
    const ids = Array.from(selected);
    if (ids.length === 0) return;
    const summary = summarize(ids);
    const need = document.querySelector<HTMLSelectElement>("#cf-need");
    const message = document.querySelector<HTMLTextAreaElement>("#cf-message");
    if (need) {
      const match = Array.from(need.options).find((option) => option.value === summary.need);
      if (match) need.value = summary.need;
    }
    if (message) message.value = summary.message;
    writeSalesBrief({ packageName: summary.need });
    scrollToId("contact");
    message?.focus();
  });
}
