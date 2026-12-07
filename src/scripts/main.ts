import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { splitWords } from "./split";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

/* ---------- Always-on, motion-independent behaviour ---------- */

function initYear(): void {
  document.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

function initCopy(): void {
  const btn = document.querySelector<HTMLButtonElement>("[data-copy]");
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (!btn || !navigator.clipboard) return;
  btn.hidden = false;
  const label = btn.querySelector<HTMLElement>("span");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
      if (label) label.textContent = "Copied";
      if (status) status.textContent = "Email address copied to clipboard";
    } catch {
      if (label) label.textContent = "Copy failed";
      if (status) status.textContent = "Could not copy. Use the email link instead.";
    }
    window.setTimeout(() => {
      if (label) label.textContent = "Copy email";
    }, 2200);
  });
}

/** Header colour follows the section under it. */
function initHeaderTone(): () => void {
  const header = document.querySelector<HTMLElement>(".site-header");
  const sections = document.querySelectorAll<HTMLElement>("[data-tone]:not(.site-header)");
  if (!header || sections.length === 0) return () => {};
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          header.dataset.tone = (entry.target as HTMLElement).dataset.tone ?? "ground";
        }
      }
    },
    { rootMargin: "0px 0px -85% 0px" },
  );
  sections.forEach((s) => io.observe(s));
  return () => io.disconnect();
}

/** Floating screenshot that follows the cursor over index rows. */
function initPreview(): () => void {
  const rows = document.querySelectorAll<HTMLElement>("[data-preview]");
  const box = document.querySelector<HTMLElement>(".preview");
  const img = box?.querySelector("img");
  if (!box || !img || rows.length === 0 || !fineQuery.matches) return () => {};

  const moveX = gsap.quickTo(box, "x", { duration: 0.45, ease: "power3.out" });
  const moveY = gsap.quickTo(box, "y", { duration: 0.45, ease: "power3.out" });
  const disposers: Array<() => void> = [];

  rows.forEach((row) => {
    const src = row.dataset.preview ?? "";
    const enter = () => {
      img.src = src;
      gsap.to(box, { opacity: 1, duration: 0.2, overwrite: "auto" });
    };
    const leave = () => gsap.to(box, { opacity: 0, duration: 0.2, overwrite: "auto" });
    const move = (e: MouseEvent) => {
      moveX(Math.min(e.clientX + 24, window.innerWidth - 344));
      moveY(Math.min(e.clientY + 24, window.innerHeight - 200));
    };
    row.addEventListener("mouseenter", enter);
    row.addEventListener("mouseleave", leave);
    row.addEventListener("mousemove", move);
    disposers.push(() => {
      row.removeEventListener("mouseenter", enter);
      row.removeEventListener("mouseleave", leave);
      row.removeEventListener("mousemove", move);
    });
  });
  return () => disposers.forEach((d) => d());
}

/* ---------- Motion (skipped entirely under reduced motion) ---------- */

function initMotion(): () => void {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // In-page anchors go through Lenis so smooth scroll and pinned panels agree.
  const onAnchor = (e: Event) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const target = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -(parseFloat(getComputedStyle(root).getPropertyValue("--hdr")) || 64), duration: 1.1 });
    history.pushState(null, "", id);
  };
  document.addEventListener("click", onAnchor);

  const ctx = gsap.context(() => {
    // Hero: composed intro. Nav and CTAs are readable immediately after.
    const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
    const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]:not([data-hero-title])");
    if (heroTitle) {
      const words = splitWords(heroTitle);
      gsap.set(words, { yPercent: 115 });
      gsap.set(heroItems, { y: 20 });
      root.classList.add("ready");
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(words, { yPercent: 0, duration: 1.1, stagger: 0.07 }, 0.05)
        .to(heroItems, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.45);
    } else {
      root.classList.add("ready");
    }

    // Section headings: word by word, once.
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      const words = splitWords(el);
      gsap.from(words, {
        yPercent: 115,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    // Supporting copy and rows fade up as they arrive.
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

    // Signature: project panels stack, and the one beneath recedes.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px) and (min-height: 760px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".project");
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        const inner = panel.querySelector<HTMLElement>(".project-inner");
        if (!next || !inner) return;
        gsap.to(inner, {
          scale: 0.965,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top top+=64",
            scrub: true,
          },
        });
      });
    });
  });

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  void document.fonts?.ready.then(refresh);

  return () => {
    window.removeEventListener("load", refresh);
    document.removeEventListener("click", onAnchor);
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

/**
 * Shipped shelf: mouse drag to scroll, with a short momentum glide.
 * Touch and keyboard (the shelf is a focusable region) use native scrolling.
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
const disposeTone = initHeaderTone();
const disposePreview = initPreview();
const disposeShelf = initShelf();
let disposeMotion: () => void = () => {};

if (reduceQuery.matches) {
  // Final states render immediately: no smooth scroll, no scrubbed timelines.
  root.classList.add("ready");
} else {
  disposeMotion = initMotion();
}

// Switching the OS preference mid-session re-evaluates everything cleanly.
reduceQuery.addEventListener("change", () => window.location.reload());

window.addEventListener("pagehide", () => {
  disposeMotion();
  disposePreview();
  disposeShelf();
  disposeTone();
});
