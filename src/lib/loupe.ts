/** A magnifier you slide over a picture. The clean drawing inside it follows, a little larger. */
export function loupe(root: HTMLElement | null): void {
  const glass = root?.querySelector<HTMLElement>(".glass"), sheet = root?.querySelector("picture img");
  if (!root || !glass || !sheet) return;
  let x = 0, y = 0, w = 1, h = 1, touched = false;
  const put = (nx: number, ny: number) => {
    x = Math.max(w * 0.1, Math.min(w * (w < 900 ? 0.9 : 0.56), nx));
    const phone = w < 900;
    y = Math.max(w * (phone ? 0.6 : 0.14), Math.min(w * (phone ? 1.14 : 0.48), ny));
    glass.style.setProperty("--x", `${x}px`);
    glass.style.setProperty("--y", `${y}px`);
    glass.setAttribute("aria-valuenow", String(Math.round((x / w) * 100)));
  };
  const measure = () => {
    const r = sheet.getBoundingClientRect(), kx = x / w, ky = y / w, first = w === 1;
    w = r.width; h = r.height;
    if (first) put(w * (w < 900 ? 0.46 : 0.27), w * (w < 900 ? 0.73 : 0.2)); else put(kx * w, ky * w);
  };
  new ResizeObserver(measure).observe(sheet);

  let px = 0, py = 0, bx = 0, by = 0;
  glass.addEventListener("pointerdown", (e) => {
    touched = true; glass.setPointerCapture(e.pointerId);
    px = e.clientX; py = e.clientY; bx = x; by = y; e.preventDefault();
  });
  glass.addEventListener("pointermove", (e) => {
    if (glass.hasPointerCapture(e.pointerId)) put(bx + e.clientX - px, by + e.clientY - py);
  });
  glass.addEventListener("keydown", (e) => {
    const s = w * 0.03, go: Record<string, [number, number]> = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] };
    const d = go[e.key];
    if (!d) return;
    e.preventDefault(); touched = true; put(x + d[0], y + d[1]);
  });

  // once, as it comes into view, the glass drifts across the name so the trick explains itself
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const seen = new IntersectionObserver(([s]) => {
    if (!s.isIntersecting) return;
    seen.disconnect();
    const t0 = performance.now(), x0 = x, y0 = y, phone = w < 900, x1 = w * (phone ? 0.3 : 0.17), y1 = w * (phone ? 0.97 : 0.36), x2 = w * (phone ? 0.64 : 0.44);
    const ease = (t: number) => t * t * (3 - 2 * t);
    const step = (now: number) => {
      if (touched) return;
      const t = (now - t0) / 1000;
      if (t < 0.5) return void requestAnimationFrame(step);
      if (t < 1.5) { const q = ease(t - 0.5); put(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q); }
      else { const q = ease(Math.min(1, (t - 1.5) / 2)); put(x1 + (x2 - x1) * q, y1); if (q === 1) return; }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: 0.55 });
  seen.observe(glass);
}
