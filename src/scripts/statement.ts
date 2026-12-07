import gsap from "gsap";

/**
 * Statement: words and word pills brighten in reading order as the block
 * scrolls through the viewport. Words stay real text in their paragraph, so
 * the copy reads normally with or without the effect.
 */
export function initStatement(section: HTMLElement): void {
  const units: HTMLElement[] = [];
  section.querySelectorAll("p").forEach((p) => {
    for (const child of Array.from(p.childNodes)) {
      if (child instanceof HTMLElement) {
        units.push(child);
        continue;
      }
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const frag = document.createDocumentFragment();
      for (const part of (child.textContent ?? "").split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          frag.append(" ");
          continue;
        }
        const span = document.createElement("span");
        span.className = "sw";
        span.textContent = part;
        frag.append(span);
        units.push(span);
      }
      child.replaceWith(frag);
    }
  });

  gsap.fromTo(
    units,
    { opacity: 0.14 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.12,
      scrollTrigger: { trigger: section, start: "top 72%", end: "bottom 62%", scrub: 0.5 },
    },
  );
}
