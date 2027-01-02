/** A paint roller that stays level on the screen while the page moves under it, and leaves the finished boards behind. */
export function roll(root: HTMLElement | null): void {
  const bar = root?.querySelector<HTMLElement>(".roller"), paint = root?.querySelector<HTMLElement>(".painted"), nap = root?.querySelector<HTMLElement>(".nap i");
  if (!root || !bar || !paint || !nap) return;
  let w = 1, h = 1, top = 0, from = 0, end = 1, y = -1, want = 0, raf = 0, then = 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const put = () => {
    bar.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    nap.style.transform = `translate3d(0, ${(y % 64).toFixed(2)}px, 0)`;
    paint.style.clipPath = `inset(0 0 ${Math.max(0, h - y).toFixed(2)}px 0)`;
  };
  const aim = () => { want = still ? end : Math.max(want, Math.min(end, Math.max(from, scrollY + innerHeight * 0.7 - top))); };
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - then) / 1000); then = now;
    y += (want - y) * (1 - Math.exp(-dt * 11));
    if (Math.abs(want - y) < 0.2) { y = want; raf = 0; } else raf = requestAnimationFrame(step);
    put();
  };
  const move = () => { aim(); if (!raf && y !== want) { then = performance.now(); raf = requestAnimationFrame(step); } };
  const measure = () => {
    const r = root.getBoundingClientRect(), done = y >= 0 ? (y - from) / (end - from) : 0, phone = innerWidth < 900;
    w = r.width; h = r.height; top = r.top + scrollY;
    from = w * (phone ? 0.575 : 0.184); end = w * (phone ? 1.962 : 0.554);
    want = y = from + done * (end - from); aim(); if (still) y = want; put(); move();
  };
  new ResizeObserver(measure).observe(root);
  new ResizeObserver(() => { top = root.getBoundingClientRect().top + scrollY; }).observe(document.body);
  addEventListener("scroll", move, { passive: true });
}
