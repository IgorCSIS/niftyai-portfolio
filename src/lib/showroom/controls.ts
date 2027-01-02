/** Controls that live in their own frame: load them near the screen, rest them when away, and share one sound switch. */
import { touched, watch } from "./touch";

type Win = Window & typeof globalThis & Record<string, any>;
interface Control { win: Win; id: string; }
const list: Control[] = [];
let sound = false;
const listeners: ((on: boolean) => void)[] = [];

const apply = (c: Control) => {
  if (c.win.__SIGNET) { c.win.__SIGNET.state.soundOn = sound; return; }
  const b = c.win.document.querySelector<HTMLButtonElement>(".snd");
  if (b && (b.getAttribute("aria-pressed") === "true") !== sound) b.click();
};
export const soundOn = () => sound;
export const onSound = (f: (on: boolean) => void) => { listeners.push(f); };
export function setSound(on: boolean): void { if (on === sound) return; sound = on; list.forEach(apply); listeners.forEach((f) => f(on)); }

/** Hold a frame's animation while it is off the screen, and let it carry on when it returns. */
function gate(win: Win) {
  const ask = win.requestAnimationFrame.bind(win), drop = win.cancelAnimationFrame.bind(win), held = new Map<number, FrameRequestCallback>();
  let on = true, n = 0;
  win.requestAnimationFrame = (f: FrameRequestCallback) => { if (on) return ask(f); held.set(--n, f); return n; };
  win.cancelAnimationFrame = (i: number) => { if (i < 0) held.delete(i); else drop(i); };
  return (v: boolean) => { on = v; if (v) { const go = [...held.values()]; held.clear(); go.forEach((f) => ask(f)); } };
}

export function mount(box: HTMLElement, ready: (win: Win) => void = () => {}): void {
  let rest: ((on: boolean) => void) | null = null, inView = false;
  watch(box, () => {
    const f = document.createElement("iframe"), id = box.dataset.control!;
    f.title = box.dataset.label!; f.src = box.dataset.src!; f.className = "sr-frame";
    f.addEventListener("load", () => {
      const win = f.contentWindow as Win;
      let doc: Document | null = null; try { doc = win.document; } catch { /* blocked */ }
      if (!doc?.querySelector("canvas")) { f.remove(); return; }
      rest = gate(win); setTimeout(() => { rest!(inView); }, 2500);
      const c = { win, id }; list.push(c);
      // Pressing play is asking for sound.
      doc.querySelector(".key.play")?.addEventListener("click", (e) => { if ((e.currentTarget as Element).getAttribute("aria-label") === "Play") setSound(true); }, true);
      apply(c);
      for (const n of ["pointerdown", "keydown"]) doc.addEventListener(n, () => touched(id), { passive: true });
      setTimeout(() => f.classList.add("in"), 500); ready(win);
    }, { once: true });
    box.append(f);
  }, (on) => { inView = on; rest?.(on); });
}
