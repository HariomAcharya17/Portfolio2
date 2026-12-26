import { useEffect, useRef } from "react";

function Eye() {
  return (
    <>
      <path d="M266 225c6-15 32-18 41-2-8 11-32 13-41 2z" fill="#fffaf6" />
      <g className="p-look">
        <circle cx="288" cy="221" r="9.500" fill="url(#me-iris)" />
        <circle cx="288" cy="221" r="4.500" fill="#160b08" />
        <circle cx="291" cy="217.500" r="2.800" fill="#fff" />
        <circle cx="285" cy="224.500" r="1.300" fill="#fff" opacity="0.7" />
      </g>
      <path d="M259 220c5 1 6 2 8 5 7-15 31-18 41-2-10-10-28-10-38 2-3 1-8-1-11-5z" fill="#1c0f0e" />
      <path d="M272 207c9-6 21-6 30 0" fill="none" stroke="#c98a66" strokeWidth="1.800" strokeLinecap="round" />
    </>
  );
}

function FrontHair() {
  return (
    <>
      <path d="M321 66c-72-4-112 48-112 128 0 62-4 104-18 152-14 50-12 92 4 122 8 16 10 30 4 46 26-8 44-26 52-50 10-32 2-58-6-88-10-40-8-80-2-124 8-54 42-96 78-131z" fill="url(#me-hair)" />
      <g fill="none" stroke="#8a5a4a" strokeLinecap="round" opacity="0.55">
        <path d="M296 88c-40 18-62 58-64 108-2 56-8 96-18 140" strokeWidth="4" />
        <path d="M284 108c-24 22-34 54-36 88" strokeWidth="2.500" />
        <path d="M212 366c-10 40-4 70 8 106" strokeWidth="3" />
      </g>
    </>
  );
}

function Lapel() {
  return (
    <>
      <path d="M287 366c-20 12-34 26-42 44l16 54-18 14 56 162h14c-4-100-12-190-26-274z" fill="#3b4a7a" />
      <path d="M245 410l16 54-18 14" fill="none" stroke="#1d2645" strokeWidth="2.500" strokeLinejoin="round" />
    </>
  );
}

/** Charmi in a round frame: waves, blinks, and looks at the pointer. `moving` is the pause button. */
export default function Portrait({ moving }: { moving: boolean }) {
  const drawing = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = drawing.current;
    if (!svg || !moving) return;
    const look = (e: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height * 0.36);
      const far = Math.max(260, Math.hypot(dx, dy));
      svg.style.setProperty("--look-x", (dx / far).toFixed(3));
      svg.style.setProperty("--look-y", (dy / far).toFixed(3));
    };
    addEventListener("pointermove", look, { passive: true });
    return () => {
      removeEventListener("pointermove", look);
      svg.style.removeProperty("--look-x");
      svg.style.removeProperty("--look-y");
    };
  }, [moving]);

  return (
    <svg
      ref={drawing}
      viewBox="0 0 640 640"
      role="img"
      aria-label="Illustration of Charmi Padh, smiling and waving, with long dark hair, round glasses, a navy blazer and a red conference lanyard"
      className={`mx-auto block w-full max-w-[30rem] overflow-visible ${moving ? "portrait" : ""}`}
    >
      <defs>
        <linearGradient id="me-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="color-mix(in oklab, var(--tone-1) 58%, white)" />
          <stop offset="1" stopColor="color-mix(in oklab, var(--tone-2) 85%, white)" />
        </linearGradient>
        <linearGradient id="me-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24150f" />
          <stop offset="0.600" stopColor="#3a2224" />
          <stop offset="1" stopColor="#5a3530" />
        </linearGradient>
        <linearGradient id="me-skin" x1="0" y1="0" x2="0.300" y2="1">
          <stop offset="0" stopColor="#fbd3b2" />
          <stop offset="1" stopColor="#eeb18a" />
        </linearGradient>
        <linearGradient id="me-coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#33406c" />
          <stop offset="1" stopColor="#1f2847" />
        </linearGradient>
        <radialGradient id="me-iris">
          <stop offset="0.300" stopColor="#3a1d12" />
          <stop offset="1" stopColor="#7a4526" />
        </radialGradient>
        <radialGradient id="me-blush">
          <stop offset="0" stopColor="#e8604f" stopOpacity="0.300" />
          <stop offset="1" stopColor="#e8604f" stopOpacity="0" />
        </radialGradient>
        <clipPath id="me-frame">
          <path d="M-60-60h760v410H580a260 260 0 0 1-520 0H-60z" />
        </clipPath>
      </defs>

      <circle className="p-ring" cx="320" cy="350" r="284" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="2 16" strokeLinecap="round" />
      <circle className="p-disc" cx="320" cy="350" r="260" fill="url(#me-sky)" />
      <circle className="p-disc" cx="400" cy="270" r="150" fill="#fff" opacity="0.160" />

      <g clipPath="url(#me-frame)">
        <g className="p-enter">
          <g className="p-breathe">
            <path
              className="p-sway"
              d="M320 66c-88-2-124 60-120 146 3 74-22 122-34 182-12 58 6 106 50 134h212c46-30 60-78 48-136-12-58-38-106-36-180 4-86-32-148-120-146z"
              fill="#1f1214"
            />
            <path d="M290 356c-36 28-104 30-134 76-24 38-32 118-34 216h396c-2-98-10-178-34-216-30-46-98-48-134-76z" fill="url(#me-coat)" />
            <path d="M284 372h72l-10 276h-52z" fill="#fffaf6" />
            <path d="M290 290v62c0 10-4 16-9 20 6 60 72 60 78 0-5-4-9-10-9-20v-62z" fill="#e3a27b" />
            <path d="M290 312c14 32 46 32 60 0v26c-16 22-44 22-60 0z" fill="#c07a54" opacity="0.550" />
            <path d="M283 376l33 128h8l33-128" fill="none" stroke="#dc3545" strokeWidth="10" strokeLinejoin="round" />
            <Lapel />
            <g transform="matrix(-1 0 0 1 640 0)">
              <Lapel />
            </g>
            <rect x="312" y="500" width="16" height="16" rx="3" fill="#c9c3cc" />
            <rect x="292" y="514" width="56" height="74" rx="7" fill="#fff" stroke="#e5d9dc" strokeWidth="2" />
            <path d="M292 532v-11a7 7 0 0 1 7-7h42a7 7 0 0 1 7 7v11z" fill="#dc3545" />
            <circle cx="320" cy="551" r="9" fill="#e8d5cb" />
            <path d="M304 570h32M310 578h20" stroke="#a79ba0" strokeWidth="3" strokeLinecap="round" />
            <path d="M470 470c8 40 10 90 10 150" fill="none" stroke="#161d36" strokeWidth="3" strokeLinecap="round" opacity="0.600" />

            <g className="p-head">
              <path d="M242 212c0-62 32-98 78-98s78 36 78 98c0 50-20 86-48 107-12 9-21 13-30 13s-18-4-30-13c-28-21-48-57-48-107z" fill="url(#me-skin)" />
              <circle cx="266" cy="262" r="24" fill="url(#me-blush)" />
              <circle cx="374" cy="262" r="24" fill="url(#me-blush)" />

              <g className="p-face">
                <path d="M260 197c10-14 32-17 49-9 1 3 0 5-3 5-16-4-32-3-46 4z" fill="#2a1716" />
                <path d="M380 197c-10-14-32-17-49-9-1 3 0 5 3 5 16-4 32-3 46 4z" fill="#2a1716" />
                <g className="p-eyes">
                  <Eye />
                </g>
                <g className="p-eyes">
                  <g transform="translate(65 0)">
                    <path d="M267 223c9-16 35-13 41 2-9 11-33 9-41-2z" fill="#fffaf6" />
                    <g className="p-look">
                      <circle cx="287" cy="221" r="9.500" fill="url(#me-iris)" />
                      <circle cx="287" cy="221" r="4.500" fill="#160b08" />
                      <circle cx="290" cy="217.500" r="2.800" fill="#fff" />
                      <circle cx="284" cy="224.500" r="1.300" fill="#fff" opacity="0.700" />
                    </g>
                    <path d="M316 220c-5 1-6 2-8 5-7-15-31-18-41-2 10-10 28-10 38 2 3 1 8-1 11-5z" fill="#1c0f0e" />
                    <path d="M303 207c-9-6-21-6-30 0" fill="none" stroke="#c98a66" strokeWidth="1.800" strokeLinecap="round" />
                  </g>
                </g>
                <path d="M322 226c3 12 6 20 5 28" fill="none" stroke="#ffe9d6" strokeWidth="5" strokeLinecap="round" opacity="0.550" />
                <path d="M309 259c2 5 6 3 11 6 5-3 9-1 11-6" fill="none" stroke="#b8704e" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M289 280c12-1 23-5 31-2 8-3 19 1 31 2-6 19-17 28-31 28s-25-9-31-28z" fill="#d9606e" />
                <path d="M296 282.500c15 3 33 3 48 0-5 11-13 16-24 16s-19-5-24-16z" fill="#fff" />
                <path d="M285 277c1 2 2 3 4 3M355 277c-1 2-2 3-4 3" fill="none" stroke="#b8704e" strokeWidth="2.500" strokeLinecap="round" />
                <path d="M311 320c6 2 12 2 18 0" fill="none" stroke="#d3956f" strokeWidth="2" strokeLinecap="round" />
                <g fill="#fff" fillOpacity="0.120" stroke="#6b4a3e" strokeWidth="3.200">
                  <rect x="256" y="196" width="59" height="55" rx="25" />
                  <rect x="325" y="196" width="59" height="55" rx="25" />
                  <path d="M315 217q5-5 10 0M256 213l-12-4M384 213l12-4" fill="none" strokeLinecap="round" />
                </g>
                <path className="p-glint" d="M267 214l10-10M336 214l10-10" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" />
              </g>

              <FrontHair />
              <g transform="matrix(-1 0 0 1 640 0)">
                <FrontHair />
              </g>
            </g>
          </g>

          <g className="p-wave">
            <path d="M132 404c-2 40 2 90 10 130 10 32 56 30 62-4 0-46-14-96-32-136z" fill="url(#me-coat)" />
            <path d="M172 394c18 40 32 90 32 136" fill="none" stroke="#161d36" strokeWidth="3" strokeLinecap="round" opacity="0.500" />
            <path d="M129 392l45-9 3 14-46 9z" fill="#fffaf6" />
            <g fill="none" stroke="#f3bf9a" strokeLinecap="round">
              <path d="M117 332l-13-46" strokeWidth="18" />
              <path d="M132 326l-5-62" strokeWidth="19" />
              <path d="M149 326l4-60" strokeWidth="19" />
              <path d="M163 332l13-45" strokeWidth="17" />
              <path d="M160 374l33-27" strokeWidth="19" />
            </g>
            <path d="M108 332c4-10 58-12 63-2 3 14 3 28 0 40-2 8-4 14-3 20l-36 6c-3-8-8-14-13-24-6-14-9-26-11-40z" fill="#f3bf9a" />
            <path d="M125 330l-3-12M141 327v-13M156 328l2-12" stroke="#cf8c66" strokeWidth="2" strokeLinecap="round" />
            <path d="M122 346c14 4 28 2 40-6M160 366c-8-2-12-10-12-18" fill="none" stroke="#cf8c66" strokeWidth="2.200" strokeLinecap="round" />
          </g>
        </g>
      </g>

      <g className="p-bubble">
        <path d="M30 150h86c14 0 24 10 24 24v28c0 14-10 24-24 24h-8l4 24-30-24H30c-14 0-24-10-24-24v-28c0-14 10-24 24-24z" fill="var(--accent)" />
        <text x="73" y="201" textAnchor="middle" fontSize="36" fontWeight="600" fill="var(--paper)">
          Hi!
        </text>
      </g>

      <g className="p-float">
        <rect x="502" y="118" width="142" height="106" rx="18" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
        <text x="520" y="148" fontSize="17" fontWeight="500" fill="var(--muted)">
          Loss
        </text>
        <path className="p-curve" pathLength="1" d="M520 156c10 32 20 38 34 38s14 8 28 8 20 4 42 4" fill="none" stroke="var(--accent-2)" strokeWidth="5" strokeLinecap="round" />
      </g>

      <g className="p-focus" fill="none" stroke="var(--mark)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M182 78V42h36M422 42h36v36M458 340v36h-36M218 376h-36v-36" />
      </g>
    </svg>
  );
}
