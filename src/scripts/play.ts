import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

/**
 * Toolkit play area. Two layers, so two systems never drive the same
 * transform: each list item is scattered and scroll-scrubbed back into its
 * group, and the pill inside it can be dragged with a mouse and springs home.
 */
export function initPlay(box: HTMLElement, fine: boolean): () => void {
  const tools = Array.from(box.querySelectorAll<HTMLElement>(".tool"));
  if (tools.length === 0) return () => {};

  const rand = gsap.utils.random;
  const spread = () => Math.min(140, box.clientWidth * 0.12);
  gsap.from(tools, {
    x: () => rand(-spread(), spread()),
    y: () => rand(-90, 90),
    rotation: () => rand(-28, 28),
    ease: "none",
    scrollTrigger: { trigger: box, start: "top 95%", end: "top 40%", scrub: 0.8 },
  });

  if (!fine) return () => {};
  box.classList.add("can-drag");

  const drags = tools.flatMap((tool) => {
    const pill = tool.querySelector<HTMLElement>(".pill");
    if (!pill) return [];
    return Draggable.create(pill, {
      type: "x,y",
      zIndexBoost: true,
      onPress() {
        gsap.killTweensOf(pill);
      },
      onRelease() {
        gsap.to(pill, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.45)" });
      },
    });
  });

  return () => {
    drags.forEach((d) => d.kill());
    tools.forEach((tool) => {
      const pill = tool.querySelector<HTMLElement>(".pill");
      if (pill) gsap.set(pill, { clearProps: "all" });
    });
    box.classList.remove("can-drag");
  };
}
