import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import Awards from "./components/Awards";
import Cat from "./components/Cat";
import Contact from "./components/Contact";
import Nav from "./components/Nav";
import Portrait from "./components/Portrait";
import Research from "./components/Research";
import { RESUME, experience, projects, tools } from "./data";

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 pt-24 md:px-10 md:pt-32">
      <h2 className="slide text-4xl md:text-6xl">{title}</h2>
      {intro && <p className="mt-4 max-w-xl text-lg text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

const HEADLINE = "I build vision systems and test them on data they have never seen".split(" ");

function Hero({ moving }: { moving: boolean }) {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-12 md:px-10 lg:grid-cols-2 lg:gap-16 lg:pb-16"
    >
      <div>
        <h1 className="text-[clamp(2.500rem,4.500vw,4.500rem)]">
          {HEADLINE.map((word, i) => (
            <Fragment key={word}>
              <span className="arrive" style={{ animationDelay: `${i * 60}ms` }}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted md:text-xl">
          I’m Charmi Padh, a Computer Engineering student and machine learning researcher in Gandhinagar, India.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#research" className="btn btn-solid">
            Read my research
          </a>
          <a href={RESUME} target="_blank" rel="noopener noreferrer" className="btn">
            View resume
          </a>
        </div>
      </div>
      <Portrait moving={moving} />
    </section>
  );
}

function Pills({ items }: { items: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.split(", ").map((t) => (
        <li key={t} className="pop pill">
          {t}
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-16 md:grid-cols-[1fr_20rem] md:px-10 lg:gap-24">
      <div>
        <h2 className="slide text-4xl md:text-6xl">A model is only useful if it works outside the lab</h2>
        <div className="mt-8 max-w-2xl space-y-5 text-lg text-muted">
          <p className="text-ink">
            I care less about a high score on familiar data and more about what happens on new data. That question runs
            through my work on traffic, fraud calls and deepfakes.
          </p>
          <p>
            I’ve co-authored four published papers, with two more under review, and interned at Reliance Industries and
            the Institute for Plasma Research.
          </p>
        </div>
      </div>
      <img
        src="/achievements/aimv2025/conference1.jpg"
        alt="Charmi Padh at the IEEE AIMV 2025 conference"
        width={715}
        height={959}
        loading="lazy"
        className="rise w-full max-w-80 rounded-3xl border border-line"
      />
    </section>
  );
}

function Projects() {
  return (
    <ul className="border-t border-line">
      {projects.map((p) => (
        <li key={p.title} className="rise group grid gap-x-10 gap-y-4 border-b border-line py-9 lg:grid-cols-[1fr_1.200fr_8rem]">
          <h3 className="text-2xl transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent motion-reduce:transition-none md:text-3xl">
            {p.title}
          </h3>
          <div>
            <p className="mb-4 text-lg text-muted">{p.summary}</p>
            <Pills items={p.tech} />
          </div>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="link self-start lg:justify-self-end">
              {p.link.label}
              <span className="sr-only">: {p.title}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

const YEARS = [2023, 2024, 2025, 2026, 2027];
const pct = (year: number) => `${((year - YEARS[0]) / YEARS.length) * 100}%`;

/** Each bar is drawn to scale against the years above it. */
function Experience() {
  return (
    <>
      <div aria-hidden="true" className="hidden gap-x-12 lg:grid lg:grid-cols-[1fr_1.200fr]">
        <div className="col-start-2 grid grid-cols-5 font-display text-xl font-bold">
          {YEARS.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
      </div>
      <ol>
        {experience.map((e) => (
          <li key={e.org} className="grid gap-x-12 gap-y-4 py-6 lg:grid-cols-[1fr_1.200fr]">
            <div>
              <h3 className="text-2xl">{e.org}</h3>
              <p className="mt-1 font-semibold">{e.role}</p>
              <p className="mt-1 text-muted">{e.detail}</p>
            </div>
            <div
              className="relative min-h-16 lg:min-h-full"
              style={{ background: "repeating-linear-gradient(90deg, var(--line) 0 2px, transparent 2px 20%)" }}
            >
              <span
                className="bar-grow absolute top-1 h-6 min-w-2 rounded-md bg-accent"
                style={{ left: pct(e.from), width: `calc(${pct(e.to)} - ${pct(e.from)})` }}
              />
              <span
                className="absolute top-8 bg-paper text-base font-semibold whitespace-nowrap"
                style={e.from > 2025 ? { right: `calc(100% - ${pct(Math.max(e.to, 2026.2))})` } : { left: pct(e.from) }}
              >
                {e.period}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

/** The cat follows the system motion setting until the visitor uses the cat button. */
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
      <Nav moving={moving} onToggleMotion={toggleMotion} />
      <main id="main">
        <Hero moving={moving} />
        <About />
        <Section id="research" title="Research" intro="Six papers on fraud, parking, traffic, deepfakes, drug safety and quantum tools.">
          <Research />
        </Section>
        <Section id="projects" title="Projects" intro="Working systems, from the trained model to the screen people use.">
          <Projects />
        </Section>
        <Section id="experience" title="Experience">
          <Experience />
        </Section>
        <Section id="recognition" title="Recognition">
          <Awards />
        </Section>
        <Section id="skills" title="Skills">
          <dl className="border-t border-line">
            {tools.map((t) => (
              <div key={t.group} className="grid gap-x-10 gap-y-3 border-b border-line py-6 md:grid-cols-[14rem_1fr] md:items-center">
                <dt className="font-medium">{t.group}</dt>
                <dd>
                  <Pills items={t.items} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>
      <Contact />
      <Cat awake={moving} />
    </>
  );
}
