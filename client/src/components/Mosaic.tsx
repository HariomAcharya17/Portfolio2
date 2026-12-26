import { useEffect, useRef } from "react";

type Ctx = CanvasRenderingContext2D;

/** One typed character covers this many pixels. */
const CELL_W = 7;
const CELL_H = 11;
const FRAME_MS = 1000 / 30;

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
/** A fixed random number from 0 to 1 for each cell. */
const grain = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Body in mid grey, details in white: brightness later picks the character. */
const SOFT = "rgb(120 120 120)";
const STRONG = "rgb(255 255 255)";

const disc = (c: Ctx, x: number, y: number, r: number) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
};
interface Point {
  x: number;
  y: number;
}

const LAYERS = [3, 4, 5, 4, 2].map((count, layer) =>
  Array.from({ length: count }, (_, i) => ({ x: -100 + layer * 50, y: (i - (count - 1) / 2) * 44 })),
);
/** Each node is wired to those closest in height in the next layer. */
const REACH = 40;
/** Nodes this close to the pointer wake up. */
const TOUCH = 46;

/** Signals run from left to right and light up each layer. `pointer` is in the drawing's own units. */
function network(c: Ctx, t: number, pointer: Point | null) {
  const signal = (t * 0.32) % 1.25;
  const drift = (p: Point) => ({ x: p.x + Math.sin(t * 0.7 + p.y) * 2.5, y: p.y + Math.cos(t * 0.6 + p.x) * 3.5 });
  const touched = (p: Point) => pointer !== null && Math.hypot(p.x - pointer.x, p.y - pointer.y) < TOUCH;
  const layers = LAYERS.map((layer) => layer.map(drift));

  c.lineCap = "round";
  layers.slice(1).forEach((layer, l) => {
    const step = signal * 4 - l;
    layers[l].forEach((a, i) =>
      layer.forEach((b, j) => {
        if (Math.abs(a.y - b.y) > REACH) return;
        const awake = touched(a) || touched(b);
        c.strokeStyle = awake ? STRONG : SOFT;
        c.lineWidth = awake ? 4 : 2;
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
        c.fillStyle = STRONG;
        if (step > 0 && step < 1 && (i + j) % 2 === 0) disc(c, a.x + (b.x - a.x) * step, a.y + (b.y - a.y) * step, 3.4);
      }),
    );
  });
  layers.forEach((layer, l) => {
    const lit = Math.abs(signal * 4 - l) < 0.35;
    for (const n of layer) {
      c.globalCompositeOperation = "destination-out";
      disc(c, n.x, n.y, 13);
      c.globalCompositeOperation = "source-over";
      const strong = lit || touched(n);
      c.fillStyle = strong ? STRONG : SOFT;
      disc(c, n.x, n.y, strong ? 11 : 9);
    }
  });
}

/**
 * The page background: a neural network made of typed characters over a drifting field.
 * After the first screen only a faint field stays.
 */
export default function Mosaic({ moving }: { moving: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const out = canvas?.getContext("2d");
    // One pixel here is one character on screen.
    const small = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!canvas || !out || !small) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let pointer: Point | null = null;
    let frame = 0;
    let last = 0;
    let time = 0;

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      out.setTransform(ratio, 0, 0, ratio, 0, 0);
      cols = small.canvas.width = Math.ceil(width / CELL_W);
      rows = small.canvas.height = Math.ceil(height / CELL_H);
    };

    /** Beside the headline on wide screens, below it on narrow ones. */
    const place = () =>
      width >= 1024
        ? { x: width * 0.75, y: height * 0.54, scale: Math.min(width * 0.4, height * 0.82) / 240 }
        : { x: width * 0.5, y: height * 0.7, scale: Math.min(width * 0.86, height * 0.42) / 240 };

    /** Theme colours, read again only when the theme changes. */
    let colors = { ink: "", tones: ["", ""] };
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      const get = (name: string) => css.getPropertyValue(name).trim();
      colors = { ink: get("--ink"), tones: [get("--tone-1"), get("--tone-2")] };
    };

    const draw = () => {
      const quiet = document.querySelector("[data-quiet]")?.getBoundingClientRect();
      canvas.style.opacity = String(clamp(1 - scrollY / (height * 0.7), 0.13, 1));
      out.clearRect(0, 0, width, height);

      // Three strengths of two colours: solid tiles, pale tiles, then small plus signs.
      const field: number[][] = [[], [], [], [], [], []];
      for (let y = 5; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const t = time + 40;
          const wave =
            Math.sin(x * 0.034 - t * 0.22 + Math.sin(y * 0.1 + t * 0.16) * 1.5) +
            Math.sin(y * 0.13 + x * 0.021 + t * 0.12) +
            Math.sin((x - y * 2) * 0.017 + t * 0.09) * 0.7;
          const g = grain(x, y);
          const level = wave > 1.75 && g > 0.45 ? 0 : wave > 0.95 && g > 0.3 ? 1 : wave > -0.5 && g > 0.62 ? 2 : -1;
          if (level >= 0) field[level * 2 + (x / cols + g * 0.3 > 0.65 ? 1 : 0)].push(x * CELL_W, y * CELL_H);
        }
      }
      field.forEach((at, k) => {
        const level = k >> 1;
        out.fillStyle = colors.tones[k % 2];
        out.globalAlpha = [0.85, 0.38, 0.26][level];
        for (let i = 0; i < at.length; i += 2) {
          if (level === 2) {
            out.fillRect(at[i], at[i + 1] + 2.5, 6, 1);
            out.fillRect(at[i] + 2.5, at[i + 1], 1, 6);
          } else out.fillRect(at[i], at[i + 1], 5, 5);
        }
      });
      out.globalAlpha = 1;

      const shown = clamp(1 - scrollY / (height * 0.6), 0, 1);
      if (!shown) return;
      const at = place();
      small.setTransform(1, 0, 0, 1, 0, 0);
      small.clearRect(0, 0, cols, rows);
      small.setTransform(at.scale / CELL_W, 0, 0, at.scale / CELL_H, at.x / CELL_W, at.y / CELL_H);
      network(small, time, pointer && { x: (pointer.x - at.x) / at.scale, y: (pointer.y - at.y) / at.scale });
      const pixels = small.getImageData(0, 0, cols, rows).data;
      out.font = `600 ${CELL_H}px ui-monospace, Menlo, Consolas, monospace`;
      out.textBaseline = "top";
      out.fillStyle = colors.ink;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const cover = pixels[i + 3];
          if (cover < 56) continue;
          const px = x * CELL_W;
          const py = y * CELL_H;
          const behindText = quiet && px > quiet.left - 14 && px < quiet.right + 14 && py > quiet.top - 14 && py < quiet.bottom + 6;
          out.globalAlpha = shown * (behindText ? 0.12 : 1) * (cover < 150 ? 0.55 : 0.9);
          out.fillText(cover < 150 ? "+" : pixels[i] > 165 || grain(x, y) > 0.86 ? "#" : "*", px, py);
        }
      }
      out.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS - 2) return;
      const seconds = Math.min(0.06, (now - last) / 1000);
      last = now;
      time += seconds;
      draw();
    };
    const notice = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    const redraw = () => {
      resize();
      draw();
    };

    readColors();
    redraw();
    addEventListener("resize", redraw);
    const theme = new MutationObserver(() => {
      readColors();
      draw();
    });
    theme.observe(document.documentElement, { attributeFilter: ["data-time", "data-palette"] });
    if (moving) {
      addEventListener("pointermove", notice, { passive: true });
      frame = requestAnimationFrame(tick);
    } else addEventListener("scroll", draw, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      removeEventListener("resize", redraw);
      removeEventListener("pointermove", notice);
      removeEventListener("scroll", draw);
    };
  }, [moving]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
