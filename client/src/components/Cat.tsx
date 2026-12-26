import { useEffect, useRef, useState } from "react";

type Pose = "run" | "sit" | "sleep";
interface Point {
  x: number;
  y: number;
}

const LABELS: Record<Pose, string> = { run: "Cat, running", sit: "Cat, sitting", sleep: "Cat, asleep" };

const WIDTH = 92;
const HEIGHT = 58;
/** The cat stops this far from the pointer so it never sits on what you are about to click. */
const POLITE_DISTANCE = 90;
const BORED_AFTER = 3500;

const between = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

/** The basket in the footer, if it is on screen. */
function basket(): Point | null {
  const box = document.getElementById("basket")?.getBoundingClientRect();
  if (!box || box.top > innerHeight - 20 || box.bottom < 120) return null;
  return { x: box.left + box.width / 2, y: box.top + box.height * 0.55 };
}

function Head({ asleep = false }: { asleep?: boolean }) {
  return (
    <>
      <path d="M69 18 68 1l13 9zM81 10 93 2l0 16z" />
      <circle cx="80" cy="24" r="13.500" />
      <path className="cat-stripe" d="M77 12v5M82 12v5" />
      <ellipse className="cat-white" cx="88" cy="29" rx="6" ry="4.500" />
      <circle cx="93" cy="27" r="1.800" fill="#d9607a" />
      <path className="cat-hair" d="M88 30l12-2M88 32l11 3" />
      {asleep ? <path className="cat-hair" d="M81 23q3 2.500 6 0" /> : <circle className="cat-ink" cx="84" cy="22" r="2.200" />}
    </>
  );
}

function Drawing({ pose }: { pose: Pose }) {
  if (pose === "run") {
    return (
      <g className="cat-body">
        <g className="cat-line cat-far">
          <path className="leg leg-b" d="M30 40l-4 10 5 10" />
          <path className="leg leg-front leg-a" d="M61 40l-1 10 3 10" />
        </g>
        <path className="cat-line" d="M22 32C8 32 4 20 10 8" />
        <rect x="17" y="25" width="54" height="20" rx="10" />
        <path className="cat-line" d="M64 32l10-5" style={{ strokeWidth: 15 }} />
        <path className="cat-stripe" d="M32 26v8M41 26v9M50 26v8" />
        <Head />
        <g className="cat-line">
          <path className="leg leg-a" d="M25 40l-4 10 5 10" />
          <path className="leg leg-front leg-b" d="M66 40l-1 10 3 10" />
        </g>
      </g>
    );
  }
  if (pose === "sit") {
    return (
      <>
        <path className="cat-line cat-tail" d="M28 59C10 62 4 50 13 42" />
        <circle cx="41" cy="48" r="14.500" />
        <path className="cat-line" d="M44 45l17-13" style={{ strokeWidth: 20 }} />
        <path className="cat-stripe" d="M33 37q4 4 3 9M42 31q4 4 3 9" />
        <path className="cat-line" d="M42 60h12M63 38v22" />
        <g transform="translate(-13 -1)">
          <Head />
        </g>
      </>
    );
  }
  return (
    <>
      <rect x="16" y="36" width="64" height="27" rx="13.500" />
      <path className="cat-stripe" d="M34 37v8M43 37v9M52 37v8" />
      <g transform="translate(-5 23)">
        <Head asleep />
      </g>
      <path className="cat-line cat-far" d="M19 55q8 8 34 6" />
    </>
  );
}

/**
 * Chases the pointer anywhere on the screen. When the pointer rests it explores by itself,
 * and it goes to sleep in the footer basket once that is on screen.
 */
export default function Cat({ awake }: { awake: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  const drawing = useRef<SVGSVGElement>(null);
  const [pose, setPose] = useState<Pose>("run");

  useEffect(() => {
    const el = holder.current;
    const svg = drawing.current;
    if (!el || !svg) return;

    const draw = (at: Point, left: boolean, tilt = 0) => {
      el.style.transform = `translate(${at.x - WIDTH / 2}px, ${at.y - HEIGHT}px)`;
      svg.style.transform = `scaleX(${left ? -1 : 1}) rotate(${tilt}deg)`;
    };

    if (!awake) {
      const corner = () => draw({ x: innerWidth - 70, y: innerHeight - 14 }, true);
      corner();
      addEventListener("resize", corner);
      return () => removeEventListener("resize", corner);
    }

    const cat: Point = { x: -60, y: innerHeight * 0.7 };
    let pointer: Point | null = null;
    let pointerAt = -Infinity;
    let goal: Point = { x: innerWidth * 0.55, y: innerHeight * 0.8 };
    let restUntil = 0;
    let napping = false;
    let moving = true;
    let left = false;
    let crossing = false;
    let current: Pose = "run";
    let last = performance.now();
    let frame = 0;

    const show = (next: Pose) => {
      if (next !== current) setPose((current = next));
    };

    /** Alternates between a dash across the middle and a rest near an edge, clear of the text. */
    const explore = () => {
      crossing = !crossing;
      goal = crossing
        ? { x: between(0.2, 0.8) * innerWidth, y: between(0.25, 0.8) * innerHeight }
        : Math.random() < 0.5
          ? { x: between(0.1, 0.9) * innerWidth, y: innerHeight - 10 }
          : { x: Math.random() < 0.5 ? 60 : innerWidth - 60, y: between(0.25, 0.95) * innerHeight };
    };

    const step = (now: number) => {
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;

      const chasing = pointer !== null && now - pointerAt < BORED_AFTER;
      const bed = chasing ? null : basket();
      if (chasing && pointer) goal = pointer;
      else if (bed) goal = bed;

      const target = { x: clamp(goal.x, 50, innerWidth - 50), y: clamp(goal.y, 160, innerHeight - 12) };
      const dx = target.x - cat.x;
      const dy = target.y - cat.y;
      const distance = Math.hypot(dx, dy);
      const stopAt = chasing ? POLITE_DISTANCE : 4;

      // Once stopped, wait for a clear gap before running again, so it does not jitter.
      if (distance > stopAt + (moving ? 1 : 30)) {
        if (!moving && !chasing && !bed && now < restUntil) {
          show(napping ? "sleep" : "sit");
        } else {
          moving = true;
          const speed = clamp(distance * 2.4, 170, 680);
          const travel = Math.min(distance - stopAt, speed * seconds);
          cat.x += (dx / distance) * travel;
          cat.y += (dy / distance) * travel;
          if (Math.abs(dx) > 8) left = dx < 0;
          const slope = (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI;
          draw(cat, left, clamp(slope, -32, 32));
          show("run");
        }
      } else {
        if (moving) {
          moving = false;
          napping = Math.random() < 0.35;
          restUntil = crossing && !chasing ? 0 : now + between(2500, 5500);
          draw(cat, left);
        }
        show(bed || (napping && !chasing) ? "sleep" : "sit");
        if (!chasing && !bed && now > restUntil) explore();
      }
      frame = requestAnimationFrame(step);
    };

    const notice = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      pointerAt = performance.now();
    };

    addEventListener("pointermove", notice, { passive: true });
    addEventListener("pointerdown", notice, { passive: true });
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", notice);
      removeEventListener("pointerdown", notice);
    };
  }, [awake]);

  return (
    <div
      ref={holder}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40"
      style={{ width: WIDTH, height: HEIGHT, transform: "translate(-200px, 0)" }}
    >
      <span className="absolute -inset-1.5 border-2 border-mark">
        <span className="absolute bottom-full -left-0.5 bg-mark px-1.5 text-xs font-semibold whitespace-nowrap text-mark-ink">
          {LABELS[awake ? pose : "sleep"]}
        </span>
      </span>
      <svg ref={drawing} viewBox="0 0 104 66" className="cat h-full w-full overflow-visible">
        <Drawing pose={awake ? pose : "sleep"} />
      </svg>
    </div>
  );
}
