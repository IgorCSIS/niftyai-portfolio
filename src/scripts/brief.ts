/**
 * Shared sales brief for the contact form.
 *
 * Sandbox and estimator both write the same hidden summary so the
 * Web3Forms email arrives as a ready-to-close note: business, trade,
 * vibe, and any estimator package already chosen.
 */

export interface SalesBrief {
  business: string;
  trade: string;
  vibe: string;
  packageName: string;
}

export function selectedEstimatorPackage(): string {
  const need = document.querySelector<HTMLSelectElement>("#cf-need")?.value ?? "";
  const pressed = Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-estimate-card][aria-pressed='true']")
  ).map((card) => card.querySelector("span:nth-child(2)")?.textContent?.trim() || card.dataset.estimateCard || "");
  if (pressed.length > 0) return pressed.join(", ");
  return need;
}

function renderVisibleBrief(brief: SalesBrief, website: string): void {
  const panel = document.querySelector<HTMLElement>("#cf-brief-visible");
  if (!panel) return;

  const hasSignal = Boolean(brief.business || brief.trade || brief.vibe || website);
  panel.classList.toggle("hidden", !hasSignal);
  if (!hasSignal) return;

  const set = (key: string, value: string) => {
    const node = panel.querySelector<HTMLElement>(`[data-brief-${key}]`);
    if (node) node.textContent = value || "Not given";
  };

  set("business", brief.business);
  set("trade", brief.trade);
  set("vibe", brief.vibe);
  set("package", brief.packageName);
  set("website", website);
}

export function writeSalesBrief(partial: Partial<SalesBrief> = {}): SalesBrief {
  const business =
    partial.business ??
    document.querySelector<HTMLInputElement>("#cf-business")?.value.trim() ??
    "";
  const trade = partial.trade ?? document.querySelector<HTMLInputElement>("#cf-trade")?.value ?? "";
  const vibe = partial.vibe ?? document.querySelector<HTMLInputElement>("#cf-vibe")?.value ?? "";
  const packageName = partial.packageName ?? selectedEstimatorPackage();
  const website = document.querySelector<HTMLInputElement>("#cf-website")?.value.trim() ?? "";

  const brief = [
    "Sales brief",
    `Business Name: ${business || "Not given"}`,
    `Trade: ${trade || "Not given"}`,
    `Selected Palette/Vibe: ${vibe || "Not given"}`,
    `Estimator Package: ${packageName || "Not picked"}`,
    `Current website or Google Business link: ${website || "Not given"}`,
  ].join("\n");

  const briefField = document.querySelector<HTMLInputElement>("#cf-brief");
  const tradeField = document.querySelector<HTMLInputElement>("#cf-trade");
  const vibeField = document.querySelector<HTMLInputElement>("#cf-vibe");
  const packageField = document.querySelector<HTMLInputElement>("#cf-package");
  if (briefField) briefField.value = brief;
  if (tradeField && trade) tradeField.value = trade;
  if (vibeField && vibe) vibeField.value = vibe;
  if (packageField) packageField.value = packageName;

  const result = { business, trade, vibe, packageName };
  renderVisibleBrief(result, website);
  return result;
}
