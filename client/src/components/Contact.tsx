import { useState } from "react";
import { EMAIL, profiles } from "../data";

function CopyEmail() {
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel("Copied");
    } catch {
      setLabel("Select the address to copy it");
    }
    setTimeout(() => setLabel("Copy"), 2500);
  }

  return (
    <button type="button" onClick={copy} aria-live="polite" className="pill min-h-10 cursor-pointer px-4 hover:border-ink">
      {label}
    </button>
  );
}

/** A quiet corner for the cat. The lamp lights up in the dark theme. */
function Corner() {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="mt-10 block h-56 w-full md:h-64">
      <circle className="lamp-glow" cx="826" cy="92" r="150" />
      <g fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round">
        <path d="M826 252V96M796 252h60" />
      </g>
      <path d="M786 104 804 54h44l18 50z" fill="var(--accent)" />
      <g>
        <path d="M352 252c-6-60-40-86-72-92 4 44 26 78 72 92zM356 252c-10-80 6-128 30-156 18 44 14 104-30 156zM360 252c4-52 34-84 72-94 2 46-24 82-72 94z" fill="#5d8a6b" />
        <path d="M320 196h72l-10 56h-52z" fill="var(--accent-2)" />
      </g>
      <g>
        <path d="M930 226h104v26H930zM944 200h88v26h-88zM936 176h84v24h-84z" fill="var(--card)" stroke="var(--ink)" strokeWidth="3" />
        <path d="M948 226v26M962 200v26M950 176v24" stroke="var(--accent)" strokeWidth="7" />
      </g>
      <g id="basket">
        <ellipse cx="600" cy="226" rx="82" ry="17" fill="var(--glow)" stroke="#a9743f" strokeWidth="7" />
        <path d="M518 228c2 18 14 25 30 25h104c16 0 28-7 30-25-34 18-130 18-164 0z" fill="#c08a52" />
      </g>
      <path d="M0 254h1200" stroke="var(--line)" strokeWidth="3" />
    </svg>
  );
}

export default function Contact() {
  return (
    <footer
      id="contact"
      className="mt-24 overflow-hidden border-t border-line"
      style={{ background: "radial-gradient(60rem 32rem at 85% 0%, var(--glow), transparent)" }}
    >
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-10 md:pt-28">
        <h2 className="max-w-4xl text-5xl md:text-7xl">Have a hard dataset? Send it over.</h2>
        <p className="mt-6 max-w-xl text-lg text-muted">
          I’m open to research collaborations, internships and machine learning roles.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={`mailto:${EMAIL}`} className="text-xl font-medium break-all hover:text-accent md:text-3xl">
            {EMAIL}
          </a>
          <CopyEmail />
        </div>
      </div>
      <Corner />
      <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-5 py-7 md:px-10">
        {profiles.map((p) => (
          <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-accent">
            {p.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
