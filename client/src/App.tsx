import type { ReactNode } from "react";
import Awards from "./components/Awards";
import Detections from "./components/Detections";
import Figure from "./components/Figure";
import Nav from "./components/Nav";
import { EMAIL, RESUME, experience, papers, profiles, projects, tools } from "./data";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const wrap = "mx-auto max-w-6xl px-5";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={`${wrap} py-16 md:py-24`}>
      <h2 className="mb-10 text-5xl md:mb-14 md:text-6xl">{title}</h2>
      {children}
    </section>
  );
}

/** Text lines up with the page column; the photo runs off the right edge. */
function Hero() {
  return (
    <section
      id="top"
      className="grid items-center gap-10 pt-8 pb-12 lg:grid-cols-[38%_1fr] lg:gap-12 lg:pt-12 lg:pb-20 lg:pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
    >
      <div className="px-5 lg:px-0">
        <h1 className="text-[clamp(2.5rem,4.300vw,4.250rem)]">
          I build vision systems and test them on data they have never seen
        </h1>
        <p className="mt-6 max-w-md text-xl text-muted">
          I’m Charmi Padh, a Computer Engineering student and machine learning researcher in Gandhinagar, India.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#research" className="btn btn-solid">
            Read my research
          </a>
          <a href={RESUME} {...ext} className="btn">
            View resume
          </a>
        </div>
      </div>
      <Detections />
    </section>
  );
}

function Papers() {
  return (
    <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2">
      {papers.map((p) => (
        <li key={p.title}>
          <Figure name={p.title} />
          <h3 className="mt-6 text-3xl">{p.title}</h3>
          <p className="mt-2 leading-snug font-semibold">{p.full}</p>
          <p className="mt-2 text-muted">{p.summary}</p>
          {p.authors && (
            <p className="mt-2 text-base text-muted">
              {p.authors.map((a, i) => (
                <span key={a}>
                  {i > 0 && ", "}
                  {a === "Charmi Padh" ? <strong className="font-semibold text-ink">{a}</strong> : a}
                </span>
              ))}
            </p>
          )}
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base">
            {p.doi ? (
              <>
                <a href={`https://doi.org/${p.doi}`} {...ext} className="link">
                  Read paper<span className="sr-only">: {p.title}</span>
                </a>
                <span>{p.venue}</span>
              </>
            ) : (
              <span className="bg-mark px-2 font-semibold text-[#1b1733]">Under review</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Projects() {
  return (
    <section id="projects" className="band bg-band text-white">
      <div className={`${wrap} py-16 md:py-24`}>
        <h2 className="mb-10 text-5xl md:mb-14 md:text-6xl">Projects</h2>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.title}>
              <Figure name={p.title} />
              <h3 className="mt-5 text-2xl">{p.title}</h3>
              <p className="mt-2 text-band-muted">{p.summary}</p>
              <p className="mt-2 text-base font-semibold">{p.tech}</p>
              {p.link && (
                <a
                  href={p.link.href}
                  {...ext}
                  className="mt-3 inline-block font-semibold text-mark underline decoration-1 underline-offset-4 hover:decoration-3"
                >
                  {p.link.label}
                  <span className="sr-only">: {p.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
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
                className="absolute top-1 h-6 min-w-2 bg-accent"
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

function Contact() {
  return (
    <footer id="contact" className="band overflow-hidden bg-band text-white">
      <div className={`${wrap} grid items-end gap-12 pt-16 md:grid-cols-[1fr_20rem] md:pt-24`}>
        <div className="md:pb-24">
          <h2 className="text-5xl md:text-6xl">Have a hard dataset? Let’s talk.</h2>
          <p className="mt-5 max-w-xl text-xl text-band-muted">
            I’m open to research collaborations, internships and machine learning roles.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block text-xl font-semibold break-all text-mark underline decoration-1 underline-offset-4 hover:decoration-3 md:text-3xl"
          >
            {EMAIL}
          </a>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {profiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} {...ext} className="font-semibold underline decoration-1 underline-offset-4 hover:decoration-3">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative max-w-80">
          <img
            src="/achievements/aimv2025/conference1.jpg"
            alt="Charmi Padh at the IEEE AIMV 2025 conference"
            width={715}
            height={959}
            loading="lazy"
            className="w-full"
          />
          <div aria-hidden="true" className="absolute top-[20%] left-[59%] h-[80%] w-[33%] border-3 border-b-0 border-mark">
            <span className="absolute bottom-full -left-[3px] bg-mark px-2 py-0.5 text-base font-semibold whitespace-nowrap text-[#1b1733]">
              Say hello
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-30 focus:bg-paper focus:p-4">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Section id="research" title="Research">
          <Papers />
        </Section>
        <Projects />
        <Section id="experience" title="Experience">
          <Experience />
        </Section>
        <div className="bg-tint">
          <Section id="recognition" title="Recognition">
            <Awards />
          </Section>
        </div>
        <Section id="tools" title="Tools">
          <dl className="grid gap-8">
            {tools.map((t) => (
              <div key={t.group} className="grid gap-x-10 gap-y-2 md:grid-cols-[12rem_1fr]">
                <dt className="pt-1 text-muted">{t.group}</dt>
                <dd className="font-display text-2xl leading-snug font-bold md:text-3xl">{t.items}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>
      <Contact />
    </>
  );
}
