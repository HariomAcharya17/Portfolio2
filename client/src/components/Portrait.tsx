/** Box positions are percentages of the 640 by 600 drawing. */
const BOXES = [
  { label: "Charmi, waving", at: { left: "9%", top: "11%", width: "66%", height: "80%" } },
  { label: "Laptop, training", at: { left: "53%", top: "71%", width: "36%", height: "20.500%" } },
];

/** Charmi at a desk: waves on arrival, then blinks and breathes. `moving` is the cat button. */
export default function Portrait({ moving }: { moving: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[40rem]">
      <svg
        viewBox="0 0 640 600"
        role="img"
        aria-label="Illustration of Charmi Padh with long dark hair, glasses, a navy blazer and a red conference lanyard, waving from behind a laptop"
        className={moving ? "portrait block w-full" : "block w-full"}
      >
        <path d="M60 546V250C60 110 180 26 330 26s250 90 250 230v290z" fill="var(--backdrop)" />

        <g className="p-breathe">
          <g className="p-head">
            <path d="M320 82c-84 0-116 62-118 140-2 70-14 130-34 184 40 22 90 20 120 6h90c26 40 74 44 100 26-22-60-34-140-38-216-4-82-36-140-120-140z" fill="#1d1416" />
          </g>

          <path d="M286 270h68v100h-68z" fill="#b9794f" />
          <path d="M286 296c18 22 50 22 68 0v-20h-68z" fill="#9c6340" />

          <path d="M250 346h140l14 204H236z" fill="#fffaf5" />
          <path d="M282 330h76l2 24c-18 26-62 26-80 0z" fill="#b9794f" />
          <path d="M279 336l33 112h16l33-112" fill="none" stroke="#d92f3a" strokeWidth="13" strokeLinejoin="round" />
          <path d="M307 444h26v14h-26z" fill="#fffaf5" />
          <path d="M310 458h20v16h-20z" fill="#d92f3a" />

          <path d="M280 332c-40 12-76 20-90 58-14 40-16 100-18 160h132c-6-80-18-150-30-190z" fill="#26304f" />
          <path d="M360 332c40 12 78 20 92 58 16 44 18 100 20 160H336c10-80 20-150 30-190z" fill="#26304f" />
          <path d="M280 332l-30 48 22 16-14 14 46 140c-4-84-14-164-24-218zM360 332l30 48-22 16 14 14-46 140c4-84 14-164 24-218z" fill="#34416a" />
          <path d="M432 430c10 40 10 80 8 112" fill="none" stroke="#1b2340" strokeWidth="4" strokeLinecap="round" />

          <path d="M212 388c-20 34-44 64-76 88" fill="none" stroke="#26304f" strokeWidth="54" strokeLinecap="round" />
          <g className="p-head">
            <path d="M404 230c4 80 20 130 6 216-22 6-40-2-48-14 18-60 14-120 6-176z" fill="#2a1d20" />
            <path d="M244 224c0 60-4 110-28 170 16 8 34 6 46-4 8-50 8-90 6-130z" fill="#2a1d20" />
            <ellipse cx="247" cy="218" rx="11" ry="17" fill="#b9794f" />
            <ellipse cx="393" cy="218" rx="11" ry="17" fill="#b9794f" />
            <path d="M320 112c-52 0-74 40-74 92 0 62 36 104 74 104s74-42 74-104c0-52-22-92-74-92z" fill="#cd8c60" />
            <path d="M320 98c-62 0-86 48-82 124 14-18 20-34 26-52 26-8 46-26 56-52 10 26 30 44 56 52 6 18 12 34 26 52 4-76-20-124-82-124z" fill="#1d1416" />

            <path d="M268 183c10-7 24-7 34-2M338 181c10-5 24-5 34 2" fill="none" stroke="#2a1d20" strokeWidth="5" strokeLinecap="round" />
            <g className="p-eyes">
              <ellipse cx="287" cy="209" rx="7" ry="8.500" fill="#23140f" />
              <ellipse cx="353" cy="209" rx="7" ry="8.500" fill="#23140f" />
              <circle cx="289.500" cy="206" r="2.300" fill="#fff" />
              <circle cx="355.500" cy="206" r="2.300" fill="#fff" />
            </g>
            <g fill="#fff" fillOpacity="0.18" stroke="#4a3a36" strokeWidth="4">
              <rect x="261" y="188" width="50" height="44" rx="20" />
              <rect x="329" y="188" width="50" height="44" rx="20" />
              <path d="M311 206q9-6 18 0M261 204l-13-3M379 204l13-3" fill="none" strokeLinecap="round" />
            </g>
            <path d="M320 216c-3 10-6 16-6 20 2 4 8 4 11 2" fill="none" stroke="#9c6340" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="270" cy="246" rx="13" ry="8" fill="#e0705a" opacity="0.35" />
            <ellipse cx="370" cy="246" rx="13" ry="8" fill="#e0705a" opacity="0.35" />
            <path d="M293 254q27 9 54 0c-4 16-15 23-27 23s-23-7-27-23z" fill="#8a2c35" />
            <path d="M296 256.500q24 7 48 0c-1 6-4 10-7 12-11 3-23 3-34 0-3-2-6-6-7-12z" fill="#fff" />
          </g>

          <g className="p-wave">
            <g fill="none" stroke="#cd8c60" strokeLinecap="round">
              <path d="M118 372l-4-34" strokeWidth="28" />
              <path d="M100 322l-14-38M112 316l-5-46M124 316l5-45M135 322l14-37" strokeWidth="15" />
              <path d="M134 344l24-15" strokeWidth="13" />
            </g>
            <path d="M94 330c0-18 48-20 48 0 0 20-8 34-24 34s-24-14-24-34z" fill="#cd8c60" />
            <path d="M136 476l-14-86" fill="none" stroke="#26304f" strokeWidth="46" strokeLinecap="round" />
            <path d="M97 376l44-7" stroke="#fffaf5" strokeWidth="9" strokeLinecap="round" />
          </g>
        </g>

        <g className="p-bubble">
          <path d="M92 116h78c14 0 24 10 24 24v26c0 14-10 24-24 24h-22l-18 24-4-24H92c-14 0-24-10-24-24v-26c0-14 10-24 24-24z" fill="var(--accent)" />
          <text x="131" y="166" textAnchor="middle" fontSize="36" fontWeight="600" fill="var(--paper)">
            Hi!
          </text>
        </g>

        <g className="p-float">
          <rect x="486" y="112" width="136" height="104" rx="16" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
          <text x="502" y="140" fontSize="17" fontWeight="500" fill="var(--muted)">
            Loss
          </text>
          <path className="p-curve" pathLength="1" d="M502 146c10 34 20 42 34 40s14 10 28 10 20 4 42 4" fill="none" stroke="var(--accent-2)" strokeWidth="5" strokeLinecap="round" />
        </g>

        <path d="M350 438h206c8 0 13 6 12 13l-10 95H348l-10-95c-1-7 4-13 12-13z" fill="#d9d3d6" />
        <path d="M453 480l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="var(--accent)" />
        <path d="M330 540h246v8H330z" fill="#b7aeb3" />
        <path d="M28 552h584" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div aria-hidden="true">
        {BOXES.map((b, i) => (
          <div
            key={b.label}
            className="detection absolute border-2 border-mark md:border-3"
            style={{ ...b.at, animationDelay: `${0.3 + i * 0.25}s` }}
          >
            <span className="absolute bottom-full -left-0.5 bg-mark px-1.5 text-xs font-semibold whitespace-nowrap text-mark-ink md:-left-[3px] md:px-2 md:py-0.5 md:text-base">
              {b.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
