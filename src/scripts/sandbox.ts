/**
 * Live brand sandbox.
 *
 * Updates stay on the main thread with CSS custom properties and text
 * nodes. No innerHTML rebuilds, no extra network calls.
 */

import { sandbox } from "../data/site";
import { selectedEstimatorPackage, writeSalesBrief } from "./brief";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function initSandbox(): void {
  const root = document.querySelector<HTMLElement>("[data-sandbox]");
  if (!root) return;

  const nameInput = root.querySelector<HTMLInputElement>("[data-sandbox-name]");
  const wordmark = root.querySelector<HTMLElement>("[data-sandbox-wordmark]");
  const letters = root.querySelector<SVGTextElement>("[data-sandbox-letters]");
  const motif = root.querySelector<SVGPathElement>("[data-sandbox-motif]");
  const kicker = root.querySelector<HTMLElement>("[data-sandbox-kicker]");
  const headline = root.querySelector<HTMLElement>("[data-sandbox-headline]");
  const barLabel = root.querySelector<HTMLElement>("[data-sandbox-bar-label]");
  const serviceItems = Array.from(root.querySelectorAll<HTMLElement>("[data-sandbox-services] li"));
  const display = root.querySelector<HTMLElement>("[data-sandbox-display]");
  const body = root.querySelector<HTMLElement>("[data-sandbox-body]");
  const buildButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-sandbox-build]"));
  const presetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-preset]"));
  const vibeButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-vibe]"));

  let vibeId = sandbox.vibes[0].id;
  let presetId = sandbox.presets[0].id;
  let tradeLabel: string = sandbox.presets[0].label;
  let paintFrame = 0;

  const currentName = (): string => {
    const value = nameInput?.value.trim() ?? "";
    return value || sandbox.defaultName;
  };

  const activePreset = () => presetButtons.find((button) => button.dataset.preset === presetId);
  const activeVibe = () => vibeButtons.find((button) => button.dataset.vibe === vibeId) ?? vibeButtons[0];

  const paint = (): void => {
    const name = currentName();
    const vibe = activeVibe();
    const preset = activePreset();
    if (!vibe) return;

    root.style.setProperty("--sb-ink", vibe.dataset.vibeInk ?? "");
    root.style.setProperty("--sb-paper", vibe.dataset.vibePaper ?? "");
    root.style.setProperty("--sb-accent", vibe.dataset.vibeAccent ?? "");
    root.style.setProperty("--sb-mute", vibe.dataset.vibeMute ?? "");
    root.style.setProperty("--sb-on-accent", vibe.dataset.vibeOnAccent ?? "");
    root.style.setProperty("--sb-display", vibe.dataset.vibeDisplay ?? "Syne");
    root.style.setProperty("--sb-body", vibe.dataset.vibeBody ?? "Manrope");

    if (wordmark) wordmark.textContent = name;
    if (letters) letters.textContent = initials(name);
    if (motif) {
      motif.setAttribute("d", preset?.dataset.presetMotif ?? "M20 22 H44");
    }
    const nextKicker = preset?.dataset.presetKicker ?? "Local business";
    if (kicker) kicker.textContent = nextKicker;
    if (barLabel) barLabel.textContent = nextKicker;
    if (headline) {
      const presetHeadline = preset?.dataset.presetHeadline;
      const presetName = preset?.dataset.presetName;
      headline.textContent = presetHeadline && name === presetName
        ? presetHeadline
        : `${name}: clear work, a written scope, and a quote in reach.`;
    }
    const items = (preset?.dataset.presetServices ?? "Services|Process|Quote").split("|");
    serviceItems.forEach((item, index) => {
      item.textContent = items[index] ?? "";
      item.hidden = !items[index];
    });
    if (display) display.textContent = vibe.dataset.vibeDisplay ?? "";
    if (body) body.textContent = `${vibe.dataset.vibeBody ?? ""} for the work of reading.`;

    const hexMap = {
      ink: vibe.dataset.vibeInk,
      paper: vibe.dataset.vibePaper,
      accent: vibe.dataset.vibeAccent,
      mute: vibe.dataset.vibeMute,
    } as const;
    (Object.keys(hexMap) as Array<keyof typeof hexMap>).forEach((key) => {
      const hex = root.querySelector<HTMLElement>(`[data-hex="${key}"]`);
      if (hex) hex.textContent = hexMap[key] ?? "";
    });

    buildButtons.forEach((button) => {
      button.textContent = `${sandbox.ctaPrefix} ${name}`;
    });

    presetButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.preset === presetId);
    });
    vibeButtons.forEach((button) => {
      const on = button.dataset.vibe === vibeId;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    });
  };

  const schedulePaint = (): void => {
    if (paintFrame) return;
    paintFrame = window.requestAnimationFrame(() => {
      paintFrame = 0;
      paint();
    });
  };

  nameInput?.addEventListener("input", () => {
    const typed = nameInput.value.trim();
    const preset = activePreset();
    if (preset && typed && typed !== preset.dataset.presetName) {
      tradeLabel = preset.textContent?.trim() || tradeLabel;
    }
    schedulePaint();
  });

  presetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      presetId = button.dataset.preset ?? "";
      tradeLabel = button.textContent?.trim() || "Custom";
      if (nameInput && button.dataset.presetName) nameInput.value = button.dataset.presetName;
      if (button.dataset.presetVibe) vibeId = button.dataset.presetVibe;
      paint();
    });
  });

  vibeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.vibe) vibeId = button.dataset.vibe;
      paint();
    });
  });

  buildButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const name = currentName();
      const vibe = activeVibe();
      const vibeLabel = vibe?.dataset.vibeLabel ?? "";
      const business = document.querySelector<HTMLInputElement>("#cf-business");
      const need = document.querySelector<HTMLSelectElement>("#cf-need");
      const message = document.querySelector<HTMLTextAreaElement>("#cf-message");
      const pickedPackage = selectedEstimatorPackage();
      const packageName =
        pickedPackage && !pickedPackage.startsWith("Not sure")
          ? pickedPackage
          : "Brand + Flagship Site ($750 to $1,000)";

      if (business) business.value = name;
      if (need && (!need.value || need.value.startsWith("Not sure"))) {
        const match = Array.from(need.options).find((option) => option.value === packageName);
        if (match) need.value = packageName;
      }
      if (message) {
        message.value = `Please send a free custom preview for ${name}. Trade: ${tradeLabel}. Vibe: ${vibeLabel}.`;
      }

      writeSalesBrief({
        business: name,
        trade: tradeLabel,
        vibe: vibeLabel,
        packageName,
      });

      document.getElementById("contact")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      business?.focus();
    });
  });

  paint();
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
