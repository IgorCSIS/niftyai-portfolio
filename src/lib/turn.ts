/** A model on a turntable: a ring of see-through pictures that turns under the finger and glides to a stop. */
export function turn(root: HTMLElement | null, count: number): void {
  const canvas = root?.querySelector("canvas"), table = root?.querySelector<HTMLElement>(".table");
  if (!root || !canvas || !table) return;
  const handle = root.querySelector<HTMLElement>(".handle"), knob = handle?.querySelector<HTMLElement>(".knob");
  const pen = canvas.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wrap = (i: number) => ((i % count) + count) % count;
  const url = (i: number) => `${canvas.dataset.dir}/${String(i).padStart(2, "0")}.webp`;
  const open = new Map<number, ImageBitmap | null>();
  let files: Promise<Blob[]> | undefined, blobs: Blob[] = [], at = still ? 0 : 23, shown = -1, speed = 0, held = false, pulled = false, pull = 0, raf = 0, then = 0;

  const paint = (i: number) => {
    const p = open.get(i);
    if (!p || !pen) return;
    if (canvas.width !== p.width) { canvas.width = p.width; canvas.height = p.height; }
    pen.clearRect(0, 0, p.width, p.height); pen.drawImage(p, 0, 0); shown = i;
  };
  const unpack = async (i: number) => {
    if (open.has(i) || !blobs[i]) return;
    open.set(i, null);
    const p = await createImageBitmap(blobs[i]);
    if (!open.has(i)) return p.close();
    open.set(i, p); if (i === wrap(Math.round(at))) paint(i);
  };
  const show = () => {
    const i = wrap(Math.round(at));
    if (i !== shown) paint(i);
    for (const [k, p] of open) { const far = Math.min(wrap(k - i), wrap(i - k)); if (far > 13) { p?.close(); open.delete(k); } }
    for (let k = 0; k <= 9; k++) { void unpack(wrap(i + k)); void unpack(wrap(i - k)); }
    table.setAttribute("aria-valuenow", String(Math.round((i / count) * 360)));
  };
  const load = async () => {
    files ??= Promise.all(Array.from({ length: count }, async (_, i) => { const r = await fetch(url(i)); if (!r.ok) throw new Error(`Missing picture: ${url(i)}`); return r.blob(); }));
    try { blobs = await files; } catch (e) { files = undefined; throw e; }
    show();
  };
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - then) / 1000); then = now;
    if (pulled) speed = pull * 42;
    if (!held) { at += speed * dt; if (!pulled) speed *= Math.exp(-dt * 2.1); }
    show();
    // The ball shows how fast the house is turning, and slides home as it slows down.
    if (!pulled) { const to = Math.max(-1, Math.min(1, speed / 42)); pull += (to - pull) * (1 - Math.exp(-dt * 9)); if (Math.abs(pull) < 0.004) pull = 0; }
    knob?.style.setProperty("--pull", pull.toFixed(3));
    if (held || pulled || pull || Math.abs(speed) > 0.6) raf = requestAnimationFrame(tick); else raf = 0;
  };
  const go = () => { if (!raf) { then = performance.now(); raf = requestAnimationFrame(tick); } };

  let x0 = 0, a0 = 0, lx = 0, lt = 0;
  const per = () => count / (table.clientWidth * 1.5);   // across the table is two thirds of a turn
  table.addEventListener("pointerdown", (e) => { if (e.button) return; held = true; x0 = lx = e.clientX; lt = e.timeStamp; a0 = at; speed = 0; table.setPointerCapture(e.pointerId); go(); });
  table.addEventListener("pointermove", (e) => {
    if (!held) return;
    at = a0 + (e.clientX - x0) * per();
    speed = speed * 0.55 + ((e.clientX - lx) * per() / Math.max(1, e.timeStamp - lt)) * 1000 * 0.45; lx = e.clientX; lt = e.timeStamp;
  });
  const drop = (e: PointerEvent) => { if (!held) return; held = false; if (still || e.timeStamp - lt > 90) speed = 0; speed = Math.max(-90, Math.min(90, speed)); };
  table.addEventListener("pointerup", drop); table.addEventListener("pointercancel", drop);
  if (handle) {
    const reach = (e: PointerEvent) => { const r = handle.getBoundingClientRect(); pull = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width * 0.34))); };
    handle.addEventListener("pointerdown", (e) => { if (e.button) return; pulled = true; reach(e); handle.setPointerCapture(e.pointerId); void load(); go(); });
    handle.addEventListener("pointermove", (e) => { if (pulled) reach(e); });
    const free = () => { if (!pulled) return; pulled = false; if (still) speed = 0; };
    handle.addEventListener("pointerup", free); handle.addEventListener("pointercancel", free);
  }
  table.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 2, ArrowLeft: -2, ArrowUp: 2, ArrowDown: -2 }[e.key];
    if (!d) return;
    e.preventDefault(); at += d; show();
  });
  new IntersectionObserver(([s]) => { if (s.isIntersecting) void load(); }, { rootMargin: "700px" }).observe(root);
  if (still) return;
  const seen = new IntersectionObserver(([s]) => { if (s.isIntersecting) { seen.disconnect(); void load().then(() => { if (!held && !pulled) { speed = -48; go(); } }); } }, { threshold: 0.6 });
  seen.observe(table);   // one slow push to show that it turns
}
