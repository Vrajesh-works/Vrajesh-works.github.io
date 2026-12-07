/**
 * Word splitting for staggered reveals.
 *
 * Text nodes are wrapped word by word; element children (such as the muted
 * `.dim` line of a two-tone heading) are kept and split recursively, so
 * presentational markup survives. Do not use on elements that contain links
 * or other interactive markup.
 */
function wrapNode(node: Node, out: HTMLElement[], hidden: boolean): void {
  for (const child of Array.from(node.childNodes)) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      wrapNode(child, out, hidden);
      continue;
    }
    if (child.nodeType !== Node.TEXT_NODE) continue;

    // Split on breaking whitespace only, so a no-break space keeps its words together.
    const parts = (child.textContent ?? "").split(/([ \t\n\r\f]+)/);
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^[ \t\n\r\f]+$/.test(part)) {
        frag.appendChild(document.createTextNode(" "));
        continue;
      }
      const clip = document.createElement("span");
      clip.className = "w";
      if (hidden) clip.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "wi";
      inner.textContent = part;
      clip.appendChild(inner);
      frag.appendChild(clip);
      out.push(inner);
    }
    child.replaceWith(frag);
  }
}

/**
 * Split an element that carries its own accessible text. The unsplit text
 * becomes the element's aria-label and the word spans are hidden from
 * assistive technology.
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  if (!text) return [];
  el.setAttribute("aria-label", text);
  const out: HTMLElement[] = [];
  wrapNode(el, out, true);
  return out;
}

/** Split an element that is already hidden from assistive technology. */
export function wrapWords(el: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  wrapNode(el, out, false);
  return out;
}
