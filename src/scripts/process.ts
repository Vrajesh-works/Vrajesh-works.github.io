import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

/** Which sidebar item lights up for each of the five steps. */
const SIDE_FOR_STEP = [0, 1, 2, 3, 3] as const;

/**
 * Process stage: the section pins while scroll walks the BindBench
 * illustration through Problem, Data, Model, Interface and Ship. Without
 * this module (no JS, reduced motion, short viewports) the markup already
 * shows the finished product and every step caption as a static list.
 */
export function initProcess(section: HTMLElement, lenis: Lenis): () => void {
  const steps = Array.from(section.querySelectorAll<HTMLElement>(".step"));
  const scenes = Array.from(section.querySelectorAll<HTMLElement>("[data-scene]"));
  const sides = Array.from(section.querySelectorAll<HTMLElement>("[data-side]"));
  const ship = section.querySelector<HTMLElement>("[data-ship]");
  const caption = section.querySelector<HTMLElement>("[data-caption]");
  if (steps.length !== 5 || scenes.length !== 4 || !ship || !caption) return () => {};

  section.classList.add("is-live");

  // Step names become buttons that jump to their point in the sequence.
  let st: ScrollTrigger | null = null;
  const go = (i: number) => {
    if (!st) return;
    lenis.scrollTo(st.start + (st.end - st.start) * (i / 4), { duration: 1.2 });
  };
  const swaps = steps.map((step, i) => {
    const name = step.querySelector<HTMLElement>(".step-name");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "step-name";
    btn.textContent = name?.textContent ?? "";
    btn.addEventListener("click", () => go(i));
    name?.replaceWith(btn);
    return { btn, name };
  });

  let current = -1;
  const setStep = (i: number) => {
    if (i === current) return;
    current = i;
    steps.forEach((step, j) => step.classList.toggle("is-active", j === i));
    swaps.forEach(({ btn }, j) => {
      if (j === i) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    caption.textContent = steps[i]?.querySelector(".step-caption")?.textContent ?? "";
    sides.forEach((side, j) => side.classList.toggle("on", j === SIDE_FOR_STEP[i]));
  };

  const rows = section.querySelectorAll<HTMLElement>("[data-row]");
  gsap.set(scenes, { autoAlpha: 0 });
  gsap.set(scenes[0] ?? [], { autoAlpha: 1 });
  gsap.set(ship, { autoAlpha: 0, y: 14, scale: 0.96 });

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 0.45 } });
  for (let i = 0; i < 3; i++) {
    const from = scenes[i];
    const to = scenes[i + 1];
    if (!from || !to) continue;
    const at = i + 0.3;
    tl.to(from, { autoAlpha: 0, y: -12 }, at)
      .fromTo(to, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0 }, at + 0.15)
      .from(to.querySelectorAll("[data-row]"), { autoAlpha: 0, x: -10, stagger: 0.06, duration: 0.3 }, at + 0.3);
  }
  tl.to(ship, { autoAlpha: 1, y: 0, scale: 1, ease: "back.out(1.6)" }, 3.35);
  tl.set({}, {}, 4);

  st = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => `+=${window.innerHeight * 3}`,
    pin: true,
    scrub: 0.6,
    animation: tl,
    invalidateOnRefresh: true,
    onUpdate: (self) => setStep(Math.min(4, Math.max(0, Math.round(self.progress * 4)))),
  });
  setStep(0);

  return () => {
    st?.kill(true);
    tl.kill();
    gsap.set([...scenes, ship, ...rows], { clearProps: "all" });
    swaps.forEach(({ btn, name }) => {
      if (name) btn.replaceWith(name);
    });
    steps.forEach((step, j) => step.classList.toggle("is-active", j === 4));
    sides.forEach((side, j) => side.classList.toggle("on", j === 3));
    caption.textContent = "";
    section.classList.remove("is-live");
  };
}
