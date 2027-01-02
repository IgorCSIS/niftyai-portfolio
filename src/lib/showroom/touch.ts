/** Says which piece a visitor is playing with. The quote section offers the one used most. */
let last = "", at = 0;
export function touched(id: string): void {
  const now = performance.now();
  if (id === last && now - at < 700) { at = now; return; }
  last = id; at = now;
  window.dispatchEvent(new CustomEvent("showroom:touch", { detail: id }));
}

/** Calls `near` once when the element is close to the screen, then `seen(true | false)` as it comes and goes. */
export function watch(el: Element, near: () => void, seen: (on: boolean) => void = () => {}): void {
  const a = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { a.disconnect(); near(); } }, { rootMargin: "700px 0px" });
  a.observe(el);
  new IntersectionObserver((l) => seen(l[l.length - 1].isIntersecting)).observe(el);
}
export const calm = matchMedia("(prefers-reduced-motion: reduce)");
