/** A counter bell. Each press sends the next card down out of the slot, and the one before drops away. */
export function bell(root: HTMLElement | null): void {
  const key = root?.querySelector<HTMLElement>(".bell"), hint = root?.querySelector<HTMLElement>(".nudge");
  const cards = [...(root?.querySelectorAll<HTMLElement>(".ask") ?? [])];
  if (!root || !key || !hint || !cards.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let now = -1, rung = false;
  const ring = () => {
    key.classList.remove("hit"); void key.offsetWidth; key.classList.add("hit");
    setTimeout(() => key.querySelector<HTMLElement>(".top")?.parentElement?.classList.remove("hit"), 640);
    const old = cards[now]; now = (now + 1) % cards.length; const card = cards[now];
    for (const c of cards) if (c !== old && c !== card) { c.getAnimations().forEach((a) => a.cancel()); c.hidden = true; }
    card.getAnimations().forEach((a) => a.cancel());
    card.hidden = false; card.style.zIndex = "0"; if (old) old.style.zIndex = "1";
    if (still) { if (old) old.hidden = true; return; }
    // out of the slot in three short feeds, the way a printer does it
    card.animate([{ transform: "translateY(-104%)" }, { transform: "translateY(-64%)", offset: 0.3, easing: "ease-in-out" }, { transform: "translateY(-60%)", offset: 0.4 }, { transform: "translateY(-22%)", offset: 0.68, easing: "ease-in-out" }, { transform: "translateY(-19%)", offset: 0.76 }, { transform: "none" }], { duration: 1150, delay: old ? 180 : 90, fill: "backwards", easing: "ease-out" });
    old?.animate([{ transform: "none" }, { transform: "translateY(110%)" }], { duration: 360, easing: "cubic-bezier(.5,0,.9,.5)", fill: "forwards" }).finished.then(() => { if (cards[now] !== old) old.hidden = true; }, () => {});
  };
  key.addEventListener("click", () => { rung = true; hint.textContent = hint.dataset.again ?? ""; navigator.vibrate?.(14); ring(); });
  // once, when it comes into view, so nobody has to guess what the bell does
  const seen = new IntersectionObserver(([s]) => { if (s.isIntersecting) { seen.disconnect(); setTimeout(() => { if (!rung) ring(); }, 500); } }, { threshold: 0.7 });
  seen.observe(key);
}
