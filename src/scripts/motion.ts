/**
 * Site motion: Lenis smooth scroll, GSAP entrances, and a few tactile
 * interactions. Everything here is skipped when the visitor asks for
 * reduced motion, and every target starts visible so a slow or missing
 * script never leaves the page blank.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

let lenis: Lenis | null = null;
let motionReady = false;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function finePointer(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function coarsePointer(): boolean {
  return window.matchMedia("(pointer: coarse)").matches;
}

function markReady(): void {
  motionReady = true;
  (window as Window & { __niftyMotionReady?: boolean }).__niftyMotionReady = true;
}

function revealAll(): void {
  document.documentElement.classList.remove("motion");
  document.querySelectorAll<HTMLElement>(".reveal, [data-split], [data-hero-fade], [data-hero-showcase]").forEach((el) => {
    el.classList.add("is-visible");
    el.style.opacity = "1";
    el.style.transform = "none";
    el.style.filter = "none";
  });
  document.querySelectorAll<SVGElement>("[data-brand-fill]").forEach((el) => {
    el.style.opacity = "1";
  });
}

export function scrollToId(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenis) {
    // Lenis already honors scroll-margin-top and scroll-padding-top.
    lenis.scrollTo(target);
    return;
  }

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function transitionPanels(
  outgoing: HTMLElement | null,
  incoming: HTMLElement,
  finish: () => void
): void {
  if (!motionReady || prefersReducedMotion() || !outgoing || outgoing === incoming) {
    finish();
    gsap.set(incoming, { clearProps: "opacity,transform,visibility" });
    return;
  }

  gsap.killTweensOf([outgoing, incoming]);
  gsap
    .timeline({
      defaults: { overwrite: "auto" },
      onComplete: () => {
        gsap.set([outgoing, incoming], { clearProps: "opacity,transform,visibility" });
      },
    })
    .to(outgoing, { autoAlpha: 0, scale: 0.985, duration: 0.2, ease: "power2.in" })
    .add(() => {
      finish();
      gsap.set(incoming, { autoAlpha: 0, scale: 0.985 });
    })
    .to(incoming, { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power3.out" });
}

function initLenis(): void {
  // Touch phones stay on native scroll. Fine-pointer desktops, and
  // environments that report no pointer at all, get the weighted Lenis feel.
  if (coarsePointer() || window.innerWidth < 768) return;

  document.documentElement.style.scrollBehavior = "auto";

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
    anchors: true,
    autoRaf: false,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

function initLogoDraw(): void {
  const marks = document.querySelectorAll<SVGElement>("[data-brand-draw]");
  if (marks.length === 0) return;

  marks.forEach((mark) => {
    const strokes = mark.querySelectorAll<SVGGeometryElement>("[data-draw]");
    const fill = mark.querySelector<SVGElement>("[data-brand-fill]");
    if (strokes.length === 0) return;

    gsap.set(strokes, { drawSVG: "0%" });
    if (fill) gsap.set(fill, { opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(strokes, { drawSVG: "100%", duration: 0.75, stagger: 0.035 });
    if (fill) tl.to(fill, { opacity: 1, duration: 0.28 }, "-=0.28");
  });
}

function splitHeading(heading: HTMLElement, trigger: boolean): void {
  SplitText.create(heading, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    aria: "auto",
    linesClass: "split-line",
    onSplit(self) {
      gsap.set(heading, { opacity: 1 });
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: 0.82,
        stagger: 0.07,
        ease: "power3.out",
        delay: trigger ? 0 : 0.08,
        scrollTrigger: trigger
          ? {
              trigger: heading,
              start: "top 86%",
              once: true,
            }
          : undefined,
      });
    },
  });
}

function initHeadlineReveals(): void {
  const heroHeading = document.querySelector<HTMLElement>("#hero h1[data-split], h1[data-split]");
  document.querySelectorAll<HTMLElement>("[data-split]").forEach((heading) => {
    splitHeading(heading, heading !== heroHeading);
  });
}

function initHeroEntrance(): void {
  const fades = document.querySelectorAll<HTMLElement>("[data-hero-fade]");
  const showcase = document.querySelector<HTMLElement>("[data-hero-showcase]");

  if (fades.length > 0) {
    gsap.fromTo(
      fades,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.78,
        stagger: 0.08,
        delay: 0.12,
        ease: "power3.out",
      }
    );
  }

  if (showcase) {
    gsap.fromTo(
      showcase,
      { autoAlpha: 0, y: 36, scale: 0.965 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1.05,
        delay: 0.22,
        ease: "power3.out",
        onComplete: () => {
          gsap.to(showcase, {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: showcase,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        },
      }
    );
  }
}

function settleReveal(targets: HTMLElement[]): void {
  targets.forEach((el) => {
    el.classList.add("is-visible");
  });
  gsap.set(targets, { clearProps: "transform" });
}

function initSectionReveals(): void {
  const singles = gsap.utils.toArray<HTMLElement>(".reveal").filter((el) => {
    return !el.closest("[data-stagger]");
  });

  singles.forEach((el) => {
    const delay = Number(el.dataset.revealDelay ?? 0) / 1000;
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onComplete: () => settleReveal([el]),
      }
    );
  });

  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
    const items = Array.from(group.querySelectorAll<HTMLElement>(":scope > .reveal, :scope > li.reveal, :scope > article.reveal"));
    if (items.length === 0) return;

    gsap.fromTo(
      items,
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: group,
          start: "top 84%",
          once: true,
        },
        onComplete: () => settleReveal(items),
      }
    );
  });
}

function clamp(value: number, max: number): number {
  return Math.max(-max, Math.min(max, value));
}

function initMagneticCtas(): void {
  if (!finePointer()) return;

  document.documentElement.classList.add("has-magnetic");

  document.querySelectorAll<HTMLElement>(".btn-primary").forEach((btn) => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.32, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.32, ease: "power3.out" });

    btn.addEventListener("pointermove", (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      xTo(clamp(dx * 0.16, 7));
      yTo(clamp(dy * 0.16, 6));
    });

    btn.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initBriefCard(): void {
  const panel = document.querySelector<HTMLElement>("#cf-brief-visible");
  if (!panel) return;

  const observer = new MutationObserver(() => {
    if (panel.classList.contains("hidden") || prefersReducedMotion()) return;
    gsap.fromTo(
      panel,
      { autoAlpha: 0, y: 12, scale: 0.985 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }
    );
  });

  observer.observe(panel, { attributes: true, attributeFilter: ["class"] });
}

export function initMotion(): void {
  if (prefersReducedMotion()) {
    revealAll();
    markReady();
    return;
  }

  document.documentElement.classList.add("motion");

  try {
    initLenis();
    initLogoDraw();
    initHeadlineReveals();
    initHeroEntrance();
    initSectionReveals();
    initMagneticCtas();
    initBriefCard();
    markReady();
    ScrollTrigger.refresh();
  } catch (error) {
    console.error(error);
    revealAll();
    markReady();
  }
}
