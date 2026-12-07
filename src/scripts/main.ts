import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { splitWords, wrapWords } from "./split";
import { initHalftone } from "./halftone";
import { initStatement } from "./statement";
import { initProcess } from "./process";
import { initPlay } from "./play";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
const HEADER_OFFSET = 88;

/* ---------- Always-on, motion-independent behaviour ---------- */

function initYear(): void {
  document.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

function initCopy(): void {
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (!navigator.clipboard) return;
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    btn.hidden = false;
    const label = btn.querySelector<HTMLElement>("[data-copy-label]");
    let timer = 0;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? "");
        if (label) label.textContent = "Copied";
        if (status) status.textContent = "Email address copied to clipboard";
      } catch {
        if (label) label.textContent = "Failed";
        if (status) status.textContent = "Could not copy. Use the email link instead.";
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (label) label.textContent = "Copy";
      }, 2200);
    });
  });
}

/** The header steps out of the way while reading down and returns on the way up. */
function initHeaderHide(): () => void {
  const header = document.querySelector<HTMLElement>(".site-header");
  if (!header) return () => {};
  let lastY = window.scrollY;
  let frame = 0;
  const update = () => {
    frame = 0;
    const y = window.scrollY;
    if (Math.abs(y - lastY) < 6) return;
    header.classList.toggle("is-hidden", y > lastY && y > 160);
    lastY = y;
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", onScroll);
    if (frame) cancelAnimationFrame(frame);
  };
}

/** Pause the hero's drifting code tokens while the hero is offscreen. */
function initHeroVisibility(): () => void {
  const hero = document.querySelector<HTMLElement>("[data-hero-section]");
  if (!hero) return () => {};
  const io = new IntersectionObserver(([entry]) => {
    hero.classList.toggle("is-offscreen", !(entry?.isIntersecting ?? true));
  });
  io.observe(hero);
  return () => io.disconnect();
}

function initPortrait(motion: boolean): () => void {
  const stage = document.querySelector<HTMLElement>("[data-portrait]");
  if (!stage) return () => {};
  return initHalftone(stage, { motion, fine: fineQuery.matches });
}

/* ---------- Motion (skipped entirely under reduced motion) ---------- */

function initMotion(): () => void {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // In-page anchors go through Lenis so smooth scroll and the pinned stage agree.
  const onAnchor = (e: Event) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const target = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: target.id === "process" ? 0 : -HEADER_OFFSET, duration: 1.1 });
    history.pushState(null, "", id);
  };
  document.addEventListener("click", onAnchor);

  const ctx = gsap.context(() => {
    // Hero: the two headline lines rise word by word, then the supporting
    // copy, then the portrait's annotations. Nav and CTAs are usable at once.
    const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
    const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
    const words = lines.length ? lines.flatMap((line) => wrapWords(line)) : heroTitle ? splitWords(heroTitle) : [];
    const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]");
    const decos = gsap.utils.toArray<HTMLElement>("[data-hero-deco]");
    gsap.set(words, { yPercent: 115 });
    gsap.set(heroItems, { y: 20, opacity: 0 });
    gsap.set(decos, { scale: 0.9, opacity: 0 });
    root.classList.add("ready");
    gsap
      .timeline({ defaults: { ease: "expo.out" } })
      .to(words, { yPercent: 0, duration: 1.1, stagger: 0.06 }, 0.05)
      .to(heroItems, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.45)
      .to(decos, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.12, ease: "back.out(1.7)" }, 1.1);

    // Section headings: word by word, once.
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      gsap.from(splitWords(el), {
        yPercent: 115,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    // Supporting copy and cards fade up as they arrive.
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: group, start: "top 88%", once: true },
      });
    });

    const statement = document.querySelector<HTMLElement>("[data-scrub]");
    if (statement) initStatement(statement);
  });

  // The pinned stage needs room to breathe; short viewports keep the static list.
  const mm = gsap.matchMedia();
  const processSection = document.querySelector<HTMLElement>("[data-process]");
  if (processSection) {
    mm.add("(min-height: 640px)", () => initProcess(processSection, lenis));
  }

  const playBox = document.querySelector<HTMLElement>("[data-play]");
  const disposePlay = playBox ? initPlay(playBox, fineQuery.matches) : () => {};

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  void document.fonts?.ready.then(refresh);

  return () => {
    window.removeEventListener("load", refresh);
    document.removeEventListener("click", onAnchor);
    disposePlay();
    mm.revert();
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

/**
 * Shipped shelf (About page): mouse drag to scroll, with a short momentum
 * glide. Touch and keyboard (the shelf is a focusable region) scroll natively.
 */
function initShelf(): () => void {
  const shelf = document.querySelector<HTMLElement>("[data-shelf]");
  if (!shelf || !fineQuery.matches) return () => {};
  shelf.classList.add("can-drag");

  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0;
  let moved = false;
  let active = false;

  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    gsap.killTweensOf(shelf);
    active = true;
    moved = false;
    startX = lastX = e.clientX;
    startScroll = shelf.scrollLeft;
    lastT = performance.now();
    velocity = 0;
  };
  const move = (e: PointerEvent) => {
    if (!active) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) {
      moved = true;
      shelf.classList.add("is-dragging");
      shelf.setPointerCapture(e.pointerId);
    }
    if (!moved) return;
    const now = performance.now();
    velocity = (e.clientX - lastX) / Math.max(now - lastT, 1);
    lastX = e.clientX;
    lastT = now;
    shelf.scrollLeft = startScroll - dx;
  };
  const up = (e: PointerEvent) => {
    if (!active) return;
    active = false;
    if (shelf.hasPointerCapture(e.pointerId)) shelf.releasePointerCapture(e.pointerId);
    if (!moved) return;
    const release = () => shelf.classList.remove("is-dragging");
    if (reduceQuery.matches) {
      release();
      return;
    }
    gsap.to(shelf, {
      scrollLeft: shelf.scrollLeft - velocity * 320,
      duration: 0.7,
      ease: "expo.out",
      onComplete: release,
      onInterrupt: release,
    });
  };
  // A drag must not also open the link under the cursor.
  const click = (e: MouseEvent) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  };

  shelf.addEventListener("pointerdown", down);
  shelf.addEventListener("pointermove", move);
  shelf.addEventListener("pointerup", up);
  shelf.addEventListener("pointercancel", up);
  shelf.addEventListener("click", click, true);
  return () => {
    gsap.killTweensOf(shelf);
    shelf.removeEventListener("pointerdown", down);
    shelf.removeEventListener("pointermove", move);
    shelf.removeEventListener("pointerup", up);
    shelf.removeEventListener("pointercancel", up);
    shelf.removeEventListener("click", click, true);
  };
}

/* ---------- Boot ---------- */

initYear();
initCopy();
const motion = !reduceQuery.matches;
const disposeHero = initHeroVisibility();
const disposeHeader = initHeaderHide();
const disposeShelf = initShelf();
const disposePortrait = initPortrait(motion);
let disposeMotion: () => void = () => {};

if (motion) {
  disposeMotion = initMotion();
} else {
  // Final states render immediately: no smooth scroll, no scrubbed timelines.
  root.classList.add("ready");
}

// Switching the OS preference mid-session re-evaluates everything cleanly.
reduceQuery.addEventListener("change", () => window.location.reload());

window.addEventListener("pagehide", () => {
  disposeMotion();
  disposePortrait();
  disposeShelf();
  disposeHero();
  disposeHeader();
});
