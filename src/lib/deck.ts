/** A fan deck on a screw. Blades to the left lie under the one in front, blades to the right wait their turn. */
export function deck(root: HTMLElement | null): void {
  const fan = root?.querySelector<HTMLElement>(".fan");
  if (!root || !fan) return;
  const blades = [...fan.querySelectorAll<HTMLElement>(".blade")], last = blades.length - 1;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const names = blades.map((b) => b.dataset.name ?? "");
  let p = 2, to = 2, v = 0, open = still ? 1 : 0, openTo = open, ov = 0, raf = 0, then = 0;

  const angle = (d: number) => (d <= 0 ? 11.5 * d : 59 * Math.min(d, 1) + 8 * Math.max(0, d - 1));
  const draw = () => blades.forEach((b, i) => { b.style.transform = `rotate(${(angle(i - p) * open + (i - 2.5) * 0.7 * (1 - open)).toFixed(3)}deg)`; });
  const tick = (now: number) => {
    let dt = Math.min(0.05, (now - then) / 1000); then = now;
    for (; dt > 0; dt -= 0.008) {   // two soft springs: one for the turn, one for the opening
      const h = Math.min(dt, 0.008);
      if (!held) { v += ((to - p) * 90 - v * 17) * h; p += v * h; }
      ov += ((openTo - open) * 46 - ov * 12) * h; open += ov * h;
    }
    draw();
    if (held || Math.abs(to - p) + Math.abs(v) + Math.abs(openTo - open) + Math.abs(ov) > 0.002) raf = requestAnimationFrame(tick);
    else { p = to; open = openTo; v = ov = 0; raf = 0; draw(); }
  };
  const wake = () => { if (!raf) { then = performance.now(); raf = requestAnimationFrame(tick); } };
  const go = (n: number) => {
    to = Math.max(0, Math.min(last, n)); openTo = 1;
    fan.setAttribute("aria-valuenow", String(to + 1)); fan.setAttribute("aria-valuetext", names[to]);
    if (still) { p = to; draw(); } else wake();
  };

  let held = false, x0 = 0, p0 = 0, lx = 0, lt = 0, speed = 0, moved = false;
  const span = () => fan.clientWidth * (innerWidth < 900 ? 0.5 : 0.13);
  fan.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    held = true; moved = false; x0 = lx = e.clientX; lt = e.timeStamp; p0 = p; speed = 0; v = 0;
    fan.setPointerCapture(e.pointerId); wake();
  });
  fan.addEventListener("pointermove", (e) => {
    if (!held) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 6) moved = true;
    const q = p0 - dx / span();
    p = q < 0 ? q * 0.3 : q > last ? last + (q - last) * 0.3 : q;   // it resists at both ends
    speed = speed * 0.6 - ((e.clientX - lx) / Math.max(1, e.timeStamp - lt) / span()) * 1000 * 0.4; lx = e.clientX; lt = e.timeStamp;
  });
  const drop = (e: PointerEvent) => {
    if (!held) return;
    held = false;
    if (moved) { v = speed; const n = Math.round(p + speed * 0.14); go(Math.max(Math.round(p0) - 1 - Math.floor(Math.abs(p - p0)), Math.min(Math.round(p0) + 1 + Math.floor(Math.abs(p - p0)), n))); return; }
    if (e.type !== "pointerup") return go(Math.round(p));
    fan.releasePointerCapture(e.pointerId);
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => n.closest(".blade"))?.closest<HTMLElement>(".blade");
    const i = hit ? blades.indexOf(hit) : -1;
    if (i >= 0) go(i === to ? (to === last ? 0 : to + 1) : i);   // tap one to bring it forward, tap the front one for the next
  };
  fan.addEventListener("pointerup", drop); fan.addEventListener("pointercancel", drop);
  fan.addEventListener("keydown", (e) => {
    const n = { ArrowRight: to + 1, ArrowDown: to + 1, ArrowLeft: to - 1, ArrowUp: to - 1, Home: 0, End: last }[e.key];
    if (n === undefined) return;
    e.preventDefault(); go(n);
  });

  draw();
  if (still) return;
  const seen = new IntersectionObserver(([s]) => { if (s.isIntersecting) { seen.disconnect(); openTo = 1; wake(); } }, { threshold: 0.45 });
  seen.observe(fan);
}
