/**
 * Before / after slider and stage tabs.
 *
 * Each stage panel owns a range input. Pointer drag updates the same
 * value so mouse, touch, and keyboard stay in sync. Tabs only swap
 * which pair is visible.
 */

import { transitionPanels } from "./motion";

function setSplit(panel: HTMLElement, value: number): void {
  const before = panel.querySelector<HTMLElement>("[data-ba-before]");
  const handle = panel.querySelector<HTMLElement>("[data-ba-handle]");
  const range = panel.querySelector<HTMLInputElement>("[data-ba-range]");
  const clamped = Math.min(100, Math.max(0, value));
  if (before) before.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  if (handle) handle.style.left = `${clamped}%`;
  if (range && range.value !== String(clamped)) range.value = String(clamped);
}

function bindSlider(panel: HTMLElement): void {
  const root = panel.querySelector<HTMLElement>("[data-ba]");
  const range = panel.querySelector<HTMLInputElement>("[data-ba-range]");
  if (!root || !range) return;

  setSplit(panel, Number(range.value));

  range.addEventListener("input", () => setSplit(panel, Number(range.value)));

  const move = (clientX: number): void => {
    const rect = root.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSplit(panel, next);
  };

  root.addEventListener("pointerdown", (event) => {
    root.setPointerCapture(event.pointerId);
    move(event.clientX);
  });

  root.addEventListener("pointermove", (event) => {
    if (!root.hasPointerCapture(event.pointerId)) return;
    move(event.clientX);
  });
}

export function initTransform(): void {
  const root = document.querySelector<HTMLElement>("[data-transform]");
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-stage-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-stage-panel]"));

  panels.forEach((panel) => bindSlider(panel));

  const activate = (id: string): void => {
    const incoming = panels.find((panel) => panel.dataset.stagePanel === id) ?? null;
    const outgoing = panels.find((panel) => !panel.hidden) ?? null;
    if (!incoming) return;

    tabs.forEach((tab) => {
      const on = tab.dataset.stageTab === id;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });

    transitionPanels(outgoing, incoming, () => {
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.stagePanel !== id;
      });
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.stageTab) activate(tab.dataset.stageTab);
    });
  });
}
