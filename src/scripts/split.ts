/**
 * Split a plain-text element into word spans for a staggered reveal.
 * The unsplit text stays as the accessible name; the split words are hidden
 * from assistive technology. Only use on elements that contain text alone
 * (no links or inline markup).
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  if (!text) return [];

  el.setAttribute("aria-label", text);
  el.textContent = "";

  const inner: HTMLElement[] = [];
  text.split(" ").forEach((word, i, all) => {
    const clip = document.createElement("span");
    clip.className = "w";
    clip.setAttribute("aria-hidden", "true");

    const span = document.createElement("span");
    span.className = "wi";
    span.textContent = word;

    clip.appendChild(span);
    el.appendChild(clip);
    if (i < all.length - 1) el.appendChild(document.createTextNode(" "));
    inner.push(span);
  });
  return inner;
}
