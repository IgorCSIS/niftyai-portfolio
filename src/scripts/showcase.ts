/**
 * Curated brand systems showcase.
 *
 * Tabs swap fully rendered concept panels. The CTA writes the selected
 * style and trade into the contact sales brief.
 */

import { selectedEstimatorPackage, writeSalesBrief } from "./brief";
import { scrollToId, transitionPanels } from "./motion";

export function initShowcase(): void {
  const root = document.querySelector<HTMLElement>("[data-showcase]");
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-concept-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-concept-panel]"));
  const cta = root.querySelector<HTMLButtonElement>("[data-showcase-cta]");

  const activate = (id: string): void => {
    const incoming = panels.find((panel) => panel.dataset.conceptPanel === id) ?? null;
    const outgoing = panels.find((panel) => !panel.hidden) ?? null;
    if (!incoming) return;

    tabs.forEach((tab) => {
      const on = tab.dataset.conceptTab === id;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });

    transitionPanels(outgoing, incoming, () => {
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.conceptPanel !== id;
      });
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.conceptTab) activate(tab.dataset.conceptTab);
    });
  });

  cta?.addEventListener("click", () => {
    const active = tabs.find((tab) => tab.getAttribute("aria-selected") === "true") ?? tabs[0];
    const name = active?.dataset.conceptName ?? "";
    const trade = active?.dataset.conceptTrade ?? "";
    const style = active?.dataset.conceptStyle ?? "";
    const need = document.querySelector<HTMLSelectElement>("#cf-need");
    const message = document.querySelector<HTMLTextAreaElement>("#cf-message");
    const pickedPackage = selectedEstimatorPackage();
    const packageName =
      pickedPackage && !pickedPackage.startsWith("Not sure")
        ? pickedPackage
        : "Brand + Flagship Site ($750 to $1,000)";

    if (need) {
      const match = Array.from(need.options).find((option) => option.value === packageName);
      if (match) need.value = packageName;
    }
    if (message) {
      message.value = `Please send a free custom preview for my business. Style: ${name}. Trade: ${trade}.`;
    }

    writeSalesBrief({
      trade,
      vibe: `${name} / ${style}`,
      packageName,
    });

    scrollToId("contact");
    document.querySelector<HTMLInputElement>("#cf-name")?.focus();
  });
}

export function initSpotlight(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const layer = document.createElement("div");
  layer.className = "cursor-spotlight";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  let frame = 0;
  window.addEventListener(
    "pointermove",
    (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        layer.style.setProperty("--sx", `${event.clientX}px`);
        layer.style.setProperty("--sy", `${event.clientY}px`);
      });
    },
    { passive: true }
  );
}
