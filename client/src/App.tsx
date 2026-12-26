import { useState } from "react";
import type { ReactNode } from "react";
import Awards from "./components/Awards";
import Mosaic from "./components/Mosaic";
import Nav from "./components/Nav";
import Portrait from "./components/Portrait";
import { Papers, Projects } from "./components/Work";
import { EMAIL, experience, profiles, tools } from "./data";

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-3.500rem)] flex-col px-5 pt-[14svh] pb-6 md:px-20">
      <div data-quiet className="leave w-fit">
        <p className="text-xl text-muted md:text-2xl">Hi, I’m Charmi!</p>
        <h1 className="mt-3 text-[clamp(2.500rem,5.200vw,5rem)] leading-[1.080] font-medium tracking-[-0.03em]">
          Building AI that <span className="serif">sees</span>,
          <br />
          learns and{" "}
          <span className="serif relative inline-block">
            protects
            <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-1 left-0 h-3 w-full">
              <path className="underline-draw" pathLength="1" d="M2 8C50 2 90 4 130 7s55 1 68-4" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
          .
        </h1>
        <p className="mt-7 text-lg text-muted">Prev. at Institute for Plasma Research and Reliance Industries</p>
      </div>
      <a href="#research" className="mt-auto self-center text-center text-muted hover:text-ink">
        Scroll to see my work
        <svg viewBox="0 0 24 24" className="nudge mx-auto mt-1 size-5" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v16M6 14l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}

/** Stays beside the work on wide screens. */
function Sidebar() {
  return (
    <aside className="focus-in self-start lg:sticky lg:top-24">
      <p className="text-2xl text-muted">Charmi Padh</p>
      <p className="mt-1 text-xl leading-tight font-medium">
        Machine learning
        <br />
        researcher
      </p>
      <p className="mt-4 text-muted">Gandhinagar, India</p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1">
        <li>
          <a href={`mailto:${EMAIL}`} className="hover:underline">
            Email
          </a>
        </li>
        {profiles.map((p) => (
          <li key={p.label}>
            <a href={p.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id}>
      <h2 className="mb-8 text-3xl font-medium tracking-tight md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function Experience() {
  return (
    <ol className="space-y-10">
      {experience.map((e) => (
        <li key={e.org} className="focus-in grid gap-x-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold">{e.org}</h3>
            <p>{e.role}</p>
            <p className="text-sm text-muted">{e.period}</p>
          </div>
          <p className="mt-1 text-muted md:mt-0">{e.detail}</p>
        </li>
      ))}
    </ol>
  );
}

function About({ moving }: { moving: boolean }) {
  return (
    <div className="grid items-center gap-x-10 gap-y-12 md:grid-cols-2">
      <Portrait moving={moving} />
      <div className="space-y-5 text-lg">
        <p className="text-2xl leading-snug font-medium">
          A model is only useful if it works <span className="serif text-[1.150em]">outside</span> the lab.
        </p>
        <p className="text-muted">
          I’m a Computer Engineering student at LDRP-ITR. I care less about a high score on familiar data and more about
          what happens on new data. That question runs through my work on traffic, fraud calls and deepfakes.
        </p>
        <dl className="space-y-3 text-base">
          {tools.map((t) => (
            <div key={t.group}>
              <dt className="font-semibold">{t.group}</dt>
              <dd className="text-muted">{t.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("Copied");
    } catch {
      setCopied("Select the address to copy it");
    }
    setTimeout(() => setCopied("Copy"), 2500);
  }

  return (
    <footer id="contact" className="mt-32 border-t border-line px-5 py-16 md:px-10">
      <h2 className="text-3xl font-medium tracking-tight md:text-5xl">
        Have an idea? Let’s make it <span className="serif text-[1.1em]">real</span>.
      </h2>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-lg">
        <a href={`mailto:${EMAIL}`} className="break-all underline underline-offset-4">
          {EMAIL}
        </a>
        <button type="button" onClick={copy} aria-live="polite" className="min-h-11 cursor-pointer font-medium text-accent">
          {copied}
        </button>
      </p>
    </footer>
  );
}

/** Movement follows the system setting until the visitor uses the pause button. */
function startsMoving() {
  try {
    const saved = localStorage.getItem("motion");
    if (saved) return saved === "on";
  } catch {
    // Storage can be blocked; fall back to the system setting.
  }
  return !matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function App() {
  const [moving, setMoving] = useState(startsMoving);

  function toggleMotion() {
    try {
      localStorage.setItem("motion", moving ? "off" : "on");
    } catch {
      // The switch still works for this visit.
    }
    setMoving(!moving);
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-paper focus:p-4">
        Skip to content
      </a>
      <Mosaic moving={moving} />
      <Nav moving={moving} onToggleMotion={toggleMotion} />
      <main id="main">
        <Hero />
        <div className="grid gap-x-10 gap-y-16 px-5 pt-24 md:px-10 lg:grid-cols-[13rem_1fr]">
          <Sidebar />
          <div className="min-w-0 space-y-32">
            <Section id="research" title="Research">
              <Papers moving={moving} />
            </Section>
            <Section id="projects" title="Projects">
              <Projects moving={moving} />
            </Section>
            <Section id="experience" title="Experience">
              <Experience />
            </Section>
            <Section id="recognition" title="Recognition">
              <Awards />
            </Section>
            <Section id="about" title="About">
              <About moving={moving} />
            </Section>
          </div>
        </div>
      </main>
      <Contact />
    </>
  );
}
