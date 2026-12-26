import { useEffect, useRef } from "react";
import type { CoverName } from "../data";

type Ctx = CanvasRenderingContext2D;
const CELL_W = 6;
const CELL_H = 9;

const stroke = (c: Ctx, width: number, path: string) => {
  c.lineWidth = width;
  c.stroke(new Path2D(path));
};
const dot = (c: Ctx, x: number, y: number, r: number) => {
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
};

/** Each picture is drawn on a 100 by 60 board, then shown as typed characters. `t` moves it on hover. */
const PICTURES: Record<CoverName, { colors: [string, string]; draw: (c: Ctx, t: number) => void }> = {
  call: {
    colors: ["#7a1f4b", "#e0708c"],
    draw: (c, t) => {
      for (let i = 0; i < 17; i++) {
        const h = 4 + 19 * Math.abs(Math.sin(i * 0.9 + t * 2) * Math.cos(i * 0.33));
        stroke(c, 2.6, `M${14 + i * 4.5} ${30 - h}V${30 + h}`);
      }
    },
  },
  atom: {
    colors: ["#1f2a5c", "#7d7fd6"],
    draw: (c, t) => {
      c.lineWidth = 1.8;
      for (let i = 0; i < 3; i++) {
        const turn = (i * Math.PI) / 3;
        c.beginPath();
        c.ellipse(50, 30, 27, 9, turn, 0, 7);
        c.stroke();
        const a = t * 1.5 + i * 2.1;
        const x = Math.cos(a) * 27;
        const y = Math.sin(a) * 9;
        dot(c, 50 + x * Math.cos(turn) - y * Math.sin(turn), 30 + x * Math.sin(turn) + y * Math.cos(turn), 3);
      }
      dot(c, 50, 30, 5);
    },
  },
  face: {
    colors: ["#a1402b", "#f0a35e"],
    draw: (c, t) => {
      const slip = 4 + Math.sin(t * 2) * 2;
      const half = (dy: number) => {
        c.beginPath();
        c.ellipse(50, 29 + dy, 17, 22, 0, 0, 7);
        c.fill();
        c.globalCompositeOperation = "destination-out";
        dot(c, 43, 26 + dy, 2.6);
        dot(c, 57, 26 + dy, 2.6);
        stroke(c, 2, `M42 ${39 + dy}q8 6 16 0`);
        c.globalCompositeOperation = "source-over";
      };
      for (const side of [0, 1]) {
        c.save();
        c.beginPath();
        c.rect(side ? 51 : 0, 0, side ? 49 : 49, 60);
        c.clip();
        half(side ? slip : -slip / 2);
        c.restore();
      }
    },
  },
  pill: {
    colors: ["#17544f", "#6fbfa6"],
    draw: (c, t) => {
      c.save();
      c.translate(50, 30);
      c.rotate(-0.6 + Math.sin(t * 1.5) * 0.25);
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(-27, -10, 54, 20, 10);
      c.stroke();
      c.beginPath();
      c.roundRect(-27, -10, 27, 20, [10, 0, 0, 10]);
      c.fill();
      for (const [x, y] of [[7, -3], [13, 3], [19, -2], [8, 5]]) dot(c, x, y, 1.6);
      c.restore();
    },
  },
  shield: {
    colors: ["#26304f", "#d9557f"],
    draw: (c, t) => {
      c.fill(new Path2D("M50 6 71 13v17c0 13-9 21-21 25-12-4-21-12-21-25V13z"));
      c.globalCompositeOperation = "destination-out";
      stroke(c, 4.5, "M40 30l8 8 14-16");
      c.globalCompositeOperation = "source-over";
      for (const y of [18, 30, 42]) stroke(c, 1.8, `M${4 + ((t * 12 + y) % 14)} ${y}h9`);
    },
  },
  road: {
    colors: ["#8a3b12", "#f4b45f"],
    draw: (c, t) => {
      const car = (x: number, y: number) => {
        c.fill(new Path2D(`M${x} ${y + 9}v-5l4-1 3-5h10l4 5 4 1v5z`));
        dot(c, x + 6, y + 9.500, 2.700);
        dot(c, x + 19, y + 9.500, 2.700);
      };
      for (let i = 0; i < 4; i++) {
        car(((i * 34 + t * 14) % 136) - 28, 11);
        car(108 - ((i * 34 + 14 + t * 10) % 136), 38);
      }
      for (let x = 2; x < 100; x += 14) stroke(c, 1.6, `M${x} 30h7`);
    },
  },
  voice: {
    colors: ["#4a2563", "#c77fc0"],
    draw: (c, t) => {
      c.beginPath();
      c.roundRect(42, 7, 16, 29, 8);
      c.fill();
      stroke(c, 2.4, "M35 26v4a15 15 0 0 0 30 0v-4M50 45v8M42 53h16");
      for (let i = 0; i < 4; i++) {
        const h = 3 + 9 * Math.abs(Math.sin(i * 1.4 + t * 2.5));
        stroke(c, 2.2, `M${27 - i * 5} ${27 - h}v${h * 2}M${73 + i * 5} ${27 - h}v${h * 2}`);
      }
    },
  },
  outlier: {
    colors: ["#17324a", "#6fb0c9"],
    draw: (c, t) => {
      for (let i = 0; i < 46; i++) {
        const a = i * 2.4 + t * 0.4;
        const r = 2.4 * Math.sqrt(i);
        dot(c, 40 + Math.cos(a) * r * 1.6, 34 + Math.sin(a) * r, 1.3);
      }
      dot(c, 80, 14, 3);
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(80, 14, 7 + Math.sin(t * 3), 0, 7);
      c.stroke();
    },
  },
  hexes: {
    colors: ["#2d4a22", "#b6c86a"],
    draw: (c, t) => {
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 7; col++) {
          const x = 10 + col * 14 + (row % 2) * 7;
          const y = 9 + row * 13;
          const hex = new Path2D();
          for (let k = 0; k < 6; k++) hex.lineTo(x + 7 * Math.sin((k * Math.PI) / 3), y + 7 * Math.cos((k * Math.PI) / 3));
          hex.closePath();
          c.lineWidth = 1.3;
          if (Math.sin(col * 1.9 + row * 2.7 + t * 1.5) > 0.35) c.fill(hex);
          else c.stroke(hex);
        }
      }
    },
  },
  windows: {
    colors: ["#5b2030", "#e98f7a"],
    draw: (c, t) => {
      c.lineWidth = 1.8;
      c.strokeRect(16, 8, 46, 32);
      c.fillRect(16, 8, 46, 6);
      c.clearRect(44, 22, 42, 32);
      c.strokeRect(44, 22, 42, 32);
      c.fillRect(44, 22, 42, 6);
      for (let i = 0; i < 6; i++) {
        const h = 6 + 11 * Math.abs(Math.sin(i * 1.1 + t * 1.5));
        c.fillRect(49 + i * 6, 51 - h, 3.500, h);
      }
    },
  },
};

export default function Cover({ name, moving }: { name: CoverName; moving: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const out = canvas?.getContext("2d");
    const small = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!canvas || !out || !small) return;
    let frame = 0;
    let last = 0;
    let time = 1;

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      out.scale(ratio, ratio);
      const cols = (small.canvas.width = Math.ceil(width / CELL_W));
      const rows = (small.canvas.height = Math.ceil(height / CELL_H));
      small.scale(cols / 100, rows / 60);
      small.strokeStyle = small.fillStyle = "#fff";
      small.lineCap = small.lineJoin = "round";
      PICTURES[name].draw(small, time);
      const pixels = small.getImageData(0, 0, cols, rows).data;
      out.font = `600 ${CELL_H + 1}px ui-monospace, Menlo, Consolas, monospace`;
      out.textBaseline = "top";
      out.fillStyle = "#fff";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const cover = pixels[(y * cols + x) * 4 + 3];
          out.globalAlpha = cover > 60 ? 0.95 : 0.2;
          out.fillText(cover > 190 ? "#" : cover > 110 ? "*" : cover > 60 ? "+" : "·", x * CELL_W, y * CELL_H);
        }
      }
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 40) return;
      time += Math.min(0.06, (now - last) / 1000);
      last = now;
      draw();
    };
    const play = () => {
      if (moving) frame = requestAnimationFrame(tick);
    };
    const pause = () => cancelAnimationFrame(frame);

    const size = new ResizeObserver(draw);
    size.observe(canvas);
    canvas.addEventListener("pointerenter", play);
    canvas.addEventListener("pointerleave", pause);
    return () => {
      pause();
      size.disconnect();
      canvas.removeEventListener("pointerenter", play);
      canvas.removeEventListener("pointerleave", pause);
    };
  }, [name, moving]);

  const [from, to] = PICTURES[name].colors;
  return <canvas ref={ref} aria-hidden="true" className="h-full w-full" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} />;
}
