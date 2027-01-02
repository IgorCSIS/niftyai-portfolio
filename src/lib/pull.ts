import { Reel, frames } from "./reel";

interface Options {
  /** The last picture. */
  last: number;
  /** The picture where the second line of text lights up. */
  mark: number;
  fps: number;
  /** Letting go before this picture sends the handle back. */
  commit: number;
  /** Shake the scene and buzz the phone at the mark. */
  thud?: boolean;
  /** The handle goes up and down instead of sideways. */
  upright?: boolean;
  /** The handle travels up this share of the picture and stays under the finger. */
  reach?: number;
}

/** A rendered machine with a button and a handle. Both play the same set of pictures. */
export function pull(root: HTMLElement | null, { last, mark, fps, commit, thud = false, upright = false, reach = 0 }: Options): void {
  const canvas = root?.querySelector("canvas");
  const key = root?.querySelector("button");
  const grab = root?.querySelector<HTMLElement>(".grab");
  const facts = root?.querySelector<HTMLElement>("[data-facts]");
  const label = key?.querySelector("span");
  if (!root || !canvas || !key || !grab || !facts || !label) return;
  const small = matchMedia("(max-width: 899px)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const reels: Partial<Record<"d" | "m", Reel>> = {};
  const size = () => (small.matches ? "m" : "d");
  const reel = () => (reels[size()] ??= new Reel(canvas, frames(canvas.dataset.dir ?? "", size(), last + 1), [0, last]));
  const first = label.textContent ?? "";
  let at = 0, run = 0, loaded = false;

  const draw = (f: number) => {
    at = Math.max(0, Math.min(last, f));
    reel().show(at);
    root.classList.toggle("stamped", at >= mark);
  };
  const settle = (done: boolean) => {
    label.textContent = (done ? key.dataset.again : undefined) ?? first;
    facts.textContent = done ? facts.dataset.facts ?? "" : "";
  };
  const hit = () => {
    navigator.vibrate?.(22);
    if (!thud) return;
    root.classList.add("thud");
    setTimeout(() => root.classList.remove("thud"), 260);
  };
  const play = (to: number, rate = 1) => new Promise<void>((resolve) => {
    const me = ++run, from = at, start = performance.now(), way = Math.sign(to - from);
    const step = (now: number) => {
      if (me !== run) return resolve();
      const before = at, gone = (Math.max(0, now - start) / 1000) * fps * rate;
      draw(way > 0 ? Math.min(to, from + gone) : Math.max(to, from - gone));
      if (way > 0 && before < mark - 1 && at >= mark - 1) hit();
      if (at !== to) return void requestAnimationFrame(step);
      if (to === last || to === 0) settle(to === last);
      resolve();
    };
    requestAnimationFrame(step);
  });
  const ready = async () => {
    root.classList.add("loading");
    try { await reel().load(Math.round(at)); loaded = true; } finally { root.classList.remove("loading"); }
  };

  // on a phone the button can sit above or below the machine, so bring the machine into view before it moves
  const bring = async () => {
    const box = canvas.getBoundingClientRect(), low = box.bottom - innerHeight + 12, high = box.top - 64;
    const by = low > 40 ? Math.min(low, Math.max(high, 0)) : high < -90 ? high : 0;
    if (!small.matches || !by) return;
    scrollBy({ top: by, behavior: still.matches ? "auto" : "smooth" });
    for (let i = 0, y = -1; i < 60 && y !== scrollY; i++) { y = scrollY; await new Promise((r) => setTimeout(r, 60)); }
  };

  key.addEventListener("click", async () => {
    await Promise.all([ready(), bring()]);
    if (still.matches) { run++; draw(at >= mark ? 0 : last); return settle(at === last); }
    if (at >= mark) {
      await play(0, 3);
      if (at !== 0) return;
      await new Promise((r) => setTimeout(r, 250));
    }
    void play(last);
  });

  let from = 0, base = 0;
  const where = (e: PointerEvent) => (upright ? e.clientY : e.clientX);
  grab.addEventListener("pointerdown", async (e) => {
    grab.setPointerCapture(e.pointerId);
    from = where(e); run++;
    await ready();
    base = at >= mark ? 0 : at;
  });
  grab.addEventListener("pointermove", (e) => {
    if (!grab.hasPointerCapture(e.pointerId) || !loaded) return;
    if (reach) {   // the pictures ease in and out, so undo that easing to keep the ball under the finger
      const up = Math.max(0, Math.min(1, (from - where(e)) / (canvas.clientHeight * reach)));
      return draw(Math.min(mark - 1, base + (0.5 - Math.sin(Math.asin(1 - 2 * up) / 3)) * (mark - base)));
    }
    const pulled = Math.abs(where(e) - from) / ((upright ? grab.clientHeight : grab.clientWidth) * 0.62);
    if (pulled > 0.03) draw(Math.min(mark - 2, base + pulled * mark));
  });
  const drop = (e: PointerEvent) => {
    if (!loaded) return;
    if (e.type === "pointerup" && Math.abs(where(e) - from) < 6) return key.click();
    void play(at > commit ? last : 0, at > commit ? 1 : 1.6);
  };
  grab.addEventListener("pointerup", drop);
  grab.addEventListener("pointercancel", drop);

  new IntersectionObserver(([seen]) => {
    if (seen.isIntersecting) void ready().then(() => draw(at)); else reels[size()]?.rest();
  }, { rootMargin: "700px" }).observe(root);
  small.addEventListener("change", async () => { await ready(); draw(at); });
}
