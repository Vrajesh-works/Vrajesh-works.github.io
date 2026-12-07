import gsap from "gsap";

interface HalftoneOptions {
  /** Play the dot-reveal intro and react to the pointer. */
  motion: boolean;
  /** A fine pointer (mouse or pen) is available. */
  fine: boolean;
}

const TAU = Math.PI * 2;
const REACH = 110; // pointer lens radius in CSS px
const PUSH = 10; // max ring displacement in CSS px

/** Value at percentile q (0..1) of a sorted copy of the input. */
function percentile(values: number[], q: number): number {
  if (values.length === 0) return 0;
  const sorted = Float32Array.from(values).sort();
  return sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))] ?? 0;
}

/**
 * Halftone portrait: the photo in the stage is re-drawn as ink dots sized by
 * darkness. The <img> stays in the DOM as the accessible, no-JS fallback and
 * is only hidden once the canvas has painted.
 */
export function initHalftone(root: HTMLElement, { motion, fine }: HalftoneOptions): () => void {
  const canvas = root.querySelector<HTMLCanvasElement>("canvas");
  const img = root.querySelector<HTMLImageElement>("img");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !img || !ctx) return () => {};

  const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#0b1410";
  const state = { reveal: motion ? 0 : 1 };
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };

  let xs = new Float32Array(0);
  let ys = new Float32Array(0);
  let rs = new Float32Array(0);
  let ds = new Float32Array(0);
  let count = 0;
  let size = 0;
  let dpr = 1;
  let raf = 0;
  let inView = true;
  let disposed = false;
  let intro: gsap.core.Tween | null = null;

  function sample(): boolean {
    if (!canvas || !img) return false;
    size = canvas.clientWidth;
    if (!size) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    const spacing = size < 420 ? 5 : 6;
    const cols = Math.floor(size / spacing);
    const pad = (size - cols * spacing) / 2;
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = cols;
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!octx) return false;
    octx.drawImage(img, 0, 0, cols, cols);

    let data: Uint8ClampedArray;
    try {
      data = octx.getImageData(0, 0, cols, cols).data;
    } catch {
      return false;
    }

    // Stretch the subject's own tonal range so the face keeps its features.
    const lums: number[] = [];
    for (let i = 0; i < data.length; i += 4) {
      if ((data[i + 3] ?? 0) < 128) continue;
      lums.push((0.299 * (data[i] ?? 0) + 0.587 * (data[i + 1] ?? 0) + 0.114 * (data[i + 2] ?? 0)) / 255);
    }
    const lo = percentile(lums, 0.04);
    const hi = percentile(lums, 0.97);
    const span = Math.max(hi - lo, 0.05);

    const maxR = spacing * 0.6;
    const px: number[] = [];
    const py: number[] = [];
    const pr: number[] = [];
    const pd: number[] = [];
    for (let row = 0; row < cols; row++) {
      for (let col = 0; col < cols; col++) {
        const i = (row * cols + col) * 4;
        const a = (data[i + 3] ?? 0) / 255;
        if (a < 0.08) continue;
        const lum = (0.299 * (data[i] ?? 0) + 0.587 * (data[i + 1] ?? 0) + 0.114 * (data[i + 2] ?? 0)) / 255;
        const dark = 1 - Math.min(1, Math.max(0, (lum - lo) / span));
        // Dot area follows darkness, so the radius follows its square root.
        const tone = 0.03 + 0.97 * Math.pow(dark, 1.5);
        // The lowest rows thin out so the bust dissolves into the page.
        const fade = Math.min(1, (cols - row) / (cols * 0.16));
        const r = maxR * Math.sqrt(tone) * Math.min(1, a * 1.2) * fade;
        if (r < 0.4) continue;
        px.push(pad + (col + 0.5) * spacing);
        py.push(pad + (row + 0.5) * spacing);
        pr.push(r);
        // Bottom rows arrive first, with a little grain.
        pd.push((1 - row / cols) * 0.75 + Math.random() * 0.25);
      }
    }
    xs = Float32Array.from(px);
    ys = Float32Array.from(py);
    rs = Float32Array.from(pr);
    ds = Float32Array.from(pd);
    count = xs.length;
    return count > 0;
  }

  function draw(): void {
    if (!ctx || disposed) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = ink;
    ctx.beginPath();
    const reveal = state.reveal;
    const strength = pointer.s;
    const reach2 = REACH * REACH;
    for (let i = 0; i < count; i++) {
      let x = xs[i] ?? 0;
      let y = ys[i] ?? 0;
      let r = rs[i] ?? 0;
      if (reveal < 1) {
        const t = (reveal * 1.35 - (ds[i] ?? 0)) / 0.35;
        if (t <= 0) continue;
        if (t < 1) r *= t * t * (3 - 2 * t);
      }
      if (strength > 0.001) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach2) {
          // A lens: dots swell toward the centre and bow outward in a ring.
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / REACH) * strength;
          const ring = 4 * f * (1 - f);
          x += (dx / d) * ring * PUSH;
          y += (dy / d) * ring * PUSH;
          r *= 1 + f * 0.85;
        }
      }
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, TAU);
    }
    ctx.fill();
  }

  function tick(): void {
    raf = 0;
    pointer.x += (pointer.tx - pointer.x) * 0.2;
    pointer.y += (pointer.ty - pointer.y) * 0.2;
    pointer.s += (pointer.ts - pointer.s) * 0.12;
    draw();
    const settled =
      Math.abs(pointer.tx - pointer.x) < 0.3 &&
      Math.abs(pointer.ty - pointer.y) < 0.3 &&
      Math.abs(pointer.ts - pointer.s) < 0.004;
    if (settled) {
      pointer.s = pointer.ts;
      draw();
    } else {
      kick();
    }
  }

  function kick(): void {
    if (!raf && inView && !document.hidden && !disposed) raf = requestAnimationFrame(tick);
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch" || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointer.tx = e.clientX - rect.left;
    pointer.ty = e.clientY - rect.top;
    if (pointer.s < 0.01) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
    pointer.ts = 1;
    kick();
  };
  const onLeave = () => {
    pointer.ts = 0;
    kick();
  };
  const onVisibility = () => {
    if (document.hidden) onLeave();
  };

  const io = new IntersectionObserver(([entry]) => {
    inView = entry?.isIntersecting ?? true;
    if (inView) kick();
  });
  let lastWidth = 0;
  const ro = new ResizeObserver(() => {
    if (!canvas || canvas.clientWidth === lastWidth) return;
    lastWidth = canvas.clientWidth;
    if (sample()) draw();
  });

  const start = () => {
    if (disposed || !sample()) return;
    lastWidth = canvas.clientWidth;
    root.classList.add("has-halftone");
    draw();
    ro.observe(canvas);
    io.observe(root);
    if (motion) {
      intro = gsap.to(state, { reveal: 1, duration: 1.8, delay: 0.3, ease: "power2.out", onUpdate: draw });
      if (fine) {
        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);
        window.addEventListener("blur", onLeave);
        document.addEventListener("visibilitychange", onVisibility);
      }
    }
  };

  // Keep the fallback image if decoding fails; the stage is still complete.
  img
    .decode()
    .then(start)
    .catch(() => {
      if (img.complete && img.naturalWidth) start();
    });

  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    intro?.kill();
    io.disconnect();
    ro.disconnect();
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
    document.removeEventListener("visibilitychange", onVisibility);
    root.classList.remove("has-halftone");
  };
}
