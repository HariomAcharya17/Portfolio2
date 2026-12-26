import type { ReactNode } from "react";

/** Yellow detection box, the same mark used on the hero photo. */
function Mark({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="var(--mark)" strokeWidth="4" />
      <rect x={x - 2} y={y - 28} width={label.length * 10.5 + 18} height="28" fill="var(--mark)" />
      <text x={x + 7} y={y - 8} fontSize="19" fontWeight="600" fill="#1b1733">
        {label}
      </text>
    </g>
  );
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const main = "var(--fig-main)";
const soft = "var(--fig-soft)";
const bg = "var(--fig-bg)";

function Wave({ from, count, y, scale = 1 }: { from: number; count: number; y: number; scale?: number }) {
  return range(count).map((i) => {
    const h = (14 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * 100) * scale;
    return <rect key={i} x={from + i * 14} y={y - h / 2} width="7" height={h} rx="3.5" />;
  });
}

/** Car seen from above. */
function Car({ x, y, fill = main }: { x: number; y: number; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width="66" height="34" rx="9" fill={fill} />
      <path d={`M${x + 42} ${y + 5}h9v24h-9zM${x + 12} ${y + 6}h7v22h-7z`} fill={bg} />
    </g>
  );
}

function Lanes() {
  return <path d="M0 92h480M0 170h480" stroke={soft} strokeWidth="4" strokeDasharray="26 20" />;
}

function hexagon(cx: number, cy: number, r: number) {
  return range(6)
    .map((i) => `${cx + r * Math.sin((i * Math.PI) / 3)},${cy + r * Math.cos((i * Math.PI) / 3)}`)
    .join(" ");
}

const FIGURES: Record<string, ReactNode> = {
  SecureSamvaad: (
    <>
      <g fill={soft}>
        <Wave from={24} count={14} y={136} />
        <Wave from={378} count={6} y={136} />
      </g>
      <g fill={main}>
        <Wave from={238} count={9} y={136} scale={1.1} />
      </g>
      <Mark x={226} y={66} w={140} h={142} label="Fraud call" />
    </>
  ),
  SecurePark: (
    <>
      <g transform="translate(20 0)">
        <path d="M40 30v78M130 30v78M220 30v78M310 30v78M400 30v78M40 152v78M130 152v78M220 152v78M310 152v78M400 152v78" stroke={soft} strokeWidth="4" />
        <Car x={52} y={52} />
        <Car x={142} y={52} />
        <Car x={322} y={52} />
        <Car x={52} y={174} />
        <Car x={142} y={174} />
        <Car x={232} y={174} />
        <Car x={322} y={174} />
        <Mark x={226} y={36} w={78} h={66} label="Free" />
      </g>
    </>
  ),
  "Quantum Simulation Tools": (
    <>
      <path d="M30 78h420M30 138h420M30 198h420M196 78v60M368 138v60" stroke={soft} strokeWidth="4" />
      {[
        [90, 78, "H"],
        [90, 198, "X"],
        [282, 78, "Z"],
      ].map(([x, y, l]) => (
        <g key={l}>
          <rect x={+x - 22} y={+y - 22} width="44" height="44" fill={main} />
          <text x={x} y={+y + 8} textAnchor="middle" fontSize="24" fontWeight="600" fill={bg}>
            {l}
          </text>
        </g>
      ))}
      <circle cx="196" cy="78" r="10" fill={main} />
      <circle cx="196" cy="138" r="17" fill={bg} stroke={main} strokeWidth="4" />
      <path d="M196 121v34M179 138h34" stroke={main} strokeWidth="4" />
      <circle cx="368" cy="138" r="10" fill={main} />
      <circle cx="368" cy="198" r="10" fill={main} />
      <Mark x={166} y={52} w={60} h={114} label="Entangled" />
    </>
  ),
  TrafficEye: (
    <>
      <Lanes />
      <Car x={40} y={32} fill={soft} />
      <Car x={350} y={36} />
      <Car x={60} y={196} />
      <Car x={270} y={196} fill={soft} />
      <rect x="176" y="112" width="124" height="40" rx="8" fill={main} />
      <path d="M190 119h16v26h-16zM214 119h16v26h-16zM238 119h16v26h-16z" fill={bg} />
      <Mark x={166} y={103} w={144} h={58} label="Bus" />
      <Mark x={340} y={28} w={86} h={50} label="Car" />
    </>
  ),
  "Deepfake Detection": (
    <>
      <path d="M240 30c-58 0-84 40-84 92 0 58 42 110 84 110s84-52 84-110c0-52-26-92-84-92z" fill={soft} opacity=".45" />
      <path
        d="M176 104 210 96l30 12 30-12 34 8M210 96l-2 26 32-14 32 14-2-26M208 122l32 38 32-38M240 108v52M208 122l-10 58 42-20 42 20-10-58M198 180l42 14 42-14M198 180l42 40 42-40M176 104l22 76M304 104l-22 76M210 96l30-50 30 50"
        fill="none"
        stroke={main}
        strokeWidth="2.500"
      />
      {[
        [176, 104], [210, 96], [240, 108], [270, 96], [304, 104], [208, 122], [272, 122], [240, 160], [198, 180], [282, 180], [240, 194], [240, 220], [240, 46],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={main} />
      ))}
      <Mark x={186} y={150} w={108} h={56} label="Swapped" />
    </>
  ),
  "PharmaADR-AI": (
    <>
      {[330, 236, 178, 120, 74].map((w, i) => (
        <g key={w}>
          <circle cx="50" cy={62 + i * 38} r="9" fill={soft} />
          <rect x="76" y={51 + i * 38} width={w} height="22" fill={i ? soft : main} />
        </g>
      ))}
      <Mark x={32} y={44} w={384} h={36} label="Main reason" />
    </>
  ),
  "Prompt-Injection Guard": (
    <>
      {[300, 380, 260, 340, 190].map((w, i) => (
        <rect key={w} x="44" y={42 + i * 40} width={w} height="16" rx="8" fill={i === 2 ? main : soft} />
      ))}
      <Mark x={34} y={110} w={282} h={40} label="Blocked" />
    </>
  ),
  "Traffic density": (
    <>
      <Lanes />
      {[
        [20, 30], [120, 112], [30, 196], [250, 30], [330, 34], [404, 28], [262, 112], [342, 114], [250, 196], [330, 192], [406, 198],
      ].map(([x, y]) => (
        <Car key={`${x}-${y}`} x={x} y={y} fill={x > 240 ? main : soft} />
      ))}
      <Mark x={238} y={98} w={186} h={64} label="Congested" />
    </>
  ),
  "VoiceScript Studio": (
    <>
      <g fill={main}>
        <Wave from={30} count={12} y={130} scale={0.9} />
      </g>
      <path d="M214 130h34m-12-12 12 12-12 12" fill="none" stroke={main} strokeWidth="5" />
      {[150, 120, 160, 90].map((w, i) => (
        <rect key={w} x="282" y={74 + i * 32} width={w} height="14" rx="7" fill={soft} />
      ))}
      <Mark x={270} y={60} w={184} h={134} label="Transcript" />
    </>
  ),
  Entropy: (
    <>
      {range(46).map((i) => (
        <circle
          key={i}
          cx={150 + Math.cos(i * 2.4) * Math.sqrt(i) * 17}
          cy={140 + Math.sin(i * 2.4) * Math.sqrt(i) * 13}
          r="6"
          fill={soft}
        />
      ))}
      <circle cx="384" cy="96" r="10" fill={main} />
      <Mark x={352} y={64} w={64} h={64} label="Fraud" />
    </>
  ),
  ParkVue: (
    <>
      {range(21).map((i) => {
        const row = Math.floor(i / 7);
        const x = 54 + (i % 7) * 60 + (row % 2) * 30;
        return (
          <polygon key={i} points={hexagon(x, 76 + row * 54, 32)} fill={i === 11 ? main : [2, 5, 9, 12, 17, 18].includes(i) ? soft : "none"} stroke={soft} strokeWidth="3" />
        );
      })}
      <Mark x={288} y={92} w={72} h={76} label="Fills next" />
    </>
  ),
  PortOS: (
    <>
      <rect x="60" y="34" width="360" height="196" rx="8" fill="none" stroke={soft} strokeWidth="4" />
      <path d="M60 64h360M150 64v166" stroke={soft} strokeWidth="4" />
      <path d="M78 88h52M78 114h40M78 140h48M78 166h36" stroke={soft} strokeWidth="9" strokeLinecap="round" />
      {[34, 52, 44, 70, 62, 88].map((h, i) => (
        <rect key={h} x={192 + i * 34} y={212 - h} width="20" height={h} fill={main} />
      ))}
      <Mark x={178} y={114} w={222} h={104} label="Visits" />
    </>
  ),
};

/** Small drawing of what each system looks at, with a box on what it finds. Decorative. */
export default function Figure({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 480 260" aria-hidden="true" className="block w-full" style={{ background: bg }}>
      {FIGURES[name]}
    </svg>
  );
}
