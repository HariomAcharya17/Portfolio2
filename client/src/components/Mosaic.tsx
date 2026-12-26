import { useEffect, useRef } from "react";

type Ctx = CanvasRenderingContext2D;

/** One typed character covers this many pixels. */
const CELL_W = 7;
const CELL_H = 11;
const FRAME_MS = 1000 / 30;

const COLORS = {
  day: { figure: "#17110f", plus: "#ead6d3", pale: ["#f5ccd5", "#f8d6bf"], strong: ["#dd7898", "#eda06c"] },
  night: { figure: "#f6f1f0", plus: "#33262b", pale: ["#4b2a38", "#4d3227"], strong: ["#a34d6c", "#a86a40"] },
};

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
const cut = (c: Ctx, draw: () => void) => {
  c.globalCompositeOperation = "destination-out";
  draw();
  c.globalCompositeOperation = "source-over";
};

interface Look {
  x: number;
  y: number;
}

/** Follows the pointer and blinks every few seconds. */
function eye(c: Ctx, t: number, look: Look) {
  const blink = t % 4.2 > 4 ? 0.12 : 1;
  c.strokeStyle = STRONG;
  c.lineWidth = 6;
  for (const x of [-62, -32, 0, 32, 62]) {
    const y = -46 + (x * x) / 190;
    c.beginPath();
    c.moveTo(x, y * blink);
    c.lineTo(x * 1.22, y * blink - 24);
    c.stroke();
  }
  c.save();
  c.scale(1, blink);
  const lids = new Path2D("M-100 0Q0-84 100 0 0 84-100 0Z");
  c.save();
  c.clip(lids);
  c.translate(look.x * 26, look.y * 9);
  c.fillStyle = SOFT;
  disc(c, 0, 0, 36);
  c.lineWidth = 5;
  c.beginPath();
  c.arc(0, 0, 34, 0, 7);
  c.stroke();
  cut(c, () => disc(c, 0, 0, 16));
  c.fillStyle = STRONG;
  disc(c, 6, -5, 5);
  c.restore();
  c.lineWidth = 8;
  c.stroke(lids);
  c.restore();
}

const LAYERS = [3, 5, 4, 2].map((count, layer) =>
  Array.from({ length: count }, (_, i) => ({ x: -90 + layer * 60, y: (i - (count - 1) / 2) * 38 })),
);

/** Signals travel from left to right and light up each layer. */
function network(c: Ctx, t: number) {
  const signal = (t * 0.55) % 1.3;
  c.strokeStyle = SOFT;
  c.fillStyle = STRONG;
  c.lineWidth = 1.7;
  LAYERS.slice(1).forEach((layer, l) => {
    const step = signal * 3 - l;
    LAYERS[l].forEach((a, i) =>
      layer.forEach((b, j) => {
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
        if (step > 0 && step < 1 && (i + j) % 2 === 0) disc(c, a.x + (b.x - a.x) * step, a.y + (b.y - a.y) * step, 4);
      }),
    );
  });
  LAYERS.forEach((layer, l) => {
    const lit = Math.abs(signal * 3 - l) < 0.35;
    for (const n of layer) {
      cut(c, () => disc(c, n.x, n.y, 15));
      c.fillStyle = lit ? STRONG : SOFT;
      disc(c, n.x, n.y, lit ? 13 : 11);
      c.fillStyle = STRONG;
    }
  });
}

/** A bright band sweeps down it. */
function shield(c: Ctx, t: number) {
  const shape = new Path2D("M0-98 78-70V-8C78 46 40 82 0 100-40 82-78 46-78-8V-70Z");
  c.save();
  c.clip(shape);
  c.fillStyle = SOFT;
  c.fillRect(-90, -100, 180, 210);
  c.fillStyle = STRONG;
  c.fillRect(-90, -130 + ((t * 70) % 270), 180, 18);
  c.restore();
  c.strokeStyle = STRONG;
  c.lineWidth = 9;
  c.stroke(shape);
  c.lineWidth = 17;
  cut(c, () => c.stroke(new Path2D("M-36 2-10 30 38-26")));
}

/** The three words of the headline: sees, learns, protects. */
const FIGURES = [eye, network, shield];
const HOLD = 5;
const CHANGE = 1.4;

/**
 * The page background: a figure made of typed characters over a drifting field.
 * The figure breaks up and becomes the next one. After the first screen only a faint field stays.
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
    let pointer: Look | null = null;
    const look: Look = { x: 0, y: 0 };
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
        ? { x: width * 0.76, y: height * 0.54, scale: Math.min(width * 0.36, height * 0.78) / 220 }
        : { x: width * 0.5, y: height * 0.7, scale: Math.min(width * 0.8, height * 0.4) / 220 };

    const render = (figure: (typeof FIGURES)[number]) => {
      const { x, y, scale } = place();
      small.setTransform(1, 0, 0, 1, 0, 0);
      small.clearRect(0, 0, cols, rows);
      small.setTransform(scale / CELL_W, 0, 0, scale / CELL_H, x / CELL_W, (y + Math.sin(time * 0.8) * 10) / CELL_H);
      small.lineCap = small.lineJoin = "round";
      figure(small, time, look);
      return small.getImageData(0, 0, cols, rows).data;
    };

    const draw = () => {
      const colors = COLORS[document.documentElement.dataset.time === "night" ? "night" : "day"];
      const quiet = document.querySelector("[data-quiet]")?.getBoundingClientRect();
      canvas.style.opacity = String(clamp(1 - scrollY / (height * 0.7), 0.13, 1));
      out.clearRect(0, 0, width, height);

      const field: Record<string, number[]> = {};
      for (let y = 5; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const wave =
            Math.sin(x * 0.034 - (time + 40) * 0.22 + Math.sin(y * 0.1 + (time + 40) * 0.16) * 1.5) +
            Math.sin(y * 0.13 + x * 0.021 + (time + 40) * 0.12) +
            Math.sin((x - y * 2) * 0.017 + (time + 40) * 0.09) * 0.7;
          const g = grain(x, y);
          const side = x / cols + g * 0.3 > 0.65 ? 1 : 0;
          const color =
            wave > 1.75 && g > 0.45 ? colors.strong[side] : wave > 0.95 && g > 0.3 ? colors.pale[side] : wave > -0.5 && g > 0.62 ? colors.plus : "";
          if (color) (field[color] ??= []).push(x * CELL_W, y * CELL_H);
        }
      }
      for (const [color, at] of Object.entries(field)) {
        out.fillStyle = color;
        for (let i = 0; i < at.length; i += 2) {
          if (color === colors.plus) {
            out.fillRect(at[i], at[i + 1] + 2.5, 6, 1);
            out.fillRect(at[i] + 2.5, at[i + 1], 1, 6);
          } else out.fillRect(at[i], at[i + 1], 5, 5);
        }
      }

      const shown = clamp(1 - scrollY / (height * 0.6), 0, 1);
      if (!shown) return;
      const turn = Math.floor(time / (HOLD + CHANGE));
      const change = clamp((time % (HOLD + CHANGE)) - HOLD, 0, CHANGE) / CHANGE;
      const now = render(FIGURES[turn % FIGURES.length]);
      const next = change > 0 ? render(FIGURES[(turn + 1) % FIGURES.length]) : now;
      out.font = `600 ${CELL_H}px ui-monospace, Menlo, Consolas, monospace`;
      out.textBaseline = "top";
      out.fillStyle = colors.figure;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const pixels = grain(y, x) < change ? next : now;
          const cover = pixels[i + 3];
          if (cover < 70) continue;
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
      if (pointer) {
        const at = place();
        const dx = pointer.x - at.x;
        const dy = pointer.y - at.y;
        const far = Math.max(220, Math.hypot(dx, dy));
        look.x += (dx / far - look.x) * 0.14;
        look.y += (dy / far - look.y) * 0.14;
      }
      draw();
    };
    const notice = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    const redraw = () => {
      resize();
      draw();
    };

    redraw();
    addEventListener("resize", redraw);
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributeFilter: ["data-time"] });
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
