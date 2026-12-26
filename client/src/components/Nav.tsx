import { useEffect, useState } from "react";
import { RESUME } from "../data";

const LINKS = ["Research", "Projects", "Experience", "Recognition", "About"];

/** The section currently crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { root: document, rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", "contact", ...LINKS.map((l) => l.toLowerCase())].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

/** Names match the `data-palette` rules in index.css. */
const PALETTES = [
  { id: "rose", name: "Rose", dots: ["#dd7898", "#eda06c"] },
  { id: "ocean", name: "Ocean", dots: ["#4b96d6", "#45bdb2"] },
  { id: "forest", name: "Forest", dots: ["#62a66d", "#d0b04c"] },
  { id: "violet", name: "Violet", dots: ["#9279e3", "#e284bd"] },
  { id: "mono", name: "Mono", dots: ["#5c5c5c", "#b9b9b9"] },
];
const TIMES = [
  { id: "day", name: "Light" },
  { id: "night", name: "Dark" },
];

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the choice still works for this visit.
  }
}

function Dots({ colors }: { colors: string[] }) {
  return (
    <span aria-hidden="true" className="flex">
      <span className="size-4 rounded-full" style={{ background: colors[0] }} />
      <span className="-ml-1.5 size-4 rounded-full" style={{ background: colors[1] }} />
    </span>
  );
}

function ThemePicker() {
  const root = document.documentElement;
  const [palette, setPalette] = useState(root.dataset.palette ?? "rose");
  const [time, setTime] = useState(root.dataset.time ?? "day");

  function pickPalette(id: string) {
    root.dataset.palette = id;
    save("palette", id);
    setPalette(id);
  }
  function pickTime(id: string) {
    root.dataset.time = id;
    save("theme", id);
    setTime(id);
  }

  return (
    <>
      <button type="button" popoverTarget="themes" className="ml-2 flex min-h-11 cursor-pointer items-center gap-2">
        <Dots colors={["var(--tone-1)", "var(--tone-2)"]} />
        Theme
      </button>
      <div
        id="themes"
        popover="auto"
        className="fixed top-16 right-5 left-auto m-0 w-56 rounded-xl border border-line bg-paper p-4 text-ink shadow-xl md:right-10"
      >
        <fieldset>
          <legend className="mb-1 text-sm text-muted">Colour</legend>
          {PALETTES.map((p) => (
            <label key={p.id} className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-2 has-checked:bg-line has-focus-visible:outline-2 has-focus-visible:outline-accent">
              <input type="radio" name="palette" value={p.id} checked={palette === p.id} onChange={() => pickPalette(p.id)} className="sr-only" />
              <Dots colors={p.dots} />
              {p.name}
            </label>
          ))}
        </fieldset>
        <fieldset className="mt-3 border-t border-line pt-3">
          <legend className="sr-only">Brightness</legend>
          <div className="grid grid-cols-2 gap-1">
            {TIMES.map((t) => (
              <label key={t.id} className="flex min-h-10 cursor-pointer items-center justify-center rounded-md has-checked:bg-line has-focus-visible:outline-2 has-focus-visible:outline-accent">
                <input type="radio" name="time" value={t.id} checked={time === t.id} onChange={() => pickTime(t.id)} className="sr-only" />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </>
  );
}

export default function Nav({ moving, onToggleMotion }: { moving: boolean; onToggleMotion: () => void }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const links = LINKS.map((l) => {
    const id = l.toLowerCase();
    return (
      <a
        key={l}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "location" : undefined}
        className="border-b border-transparent hover:border-ink aria-[current]:border-ink"
      >
        {l}
      </a>
    );
  });

  const resume = (
    <a href={RESUME} target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:border-ink">
      Resume
    </a>
  );

  return (
    <header className="sticky top-0 z-30">
      <div className="bg-paper/85 px-5 backdrop-blur-sm md:px-10">
        <nav aria-label="Main" className="flex h-14 items-center gap-1 text-[0.9375rem]">
          <a href="#top" className="mr-auto text-base font-semibold">
            Charmi Padh
          </a>
          <div className="mr-4 hidden gap-6 lg:flex">
            {links}
            {resume}
          </div>
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={moving ? "Pause movement" : "Play movement"}
            title={moving ? "Pause movement" : "Play movement"}
            className="icon-btn"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d={moving ? "M9 6v12M15 6v12" : "M8 5.500v13l10-6.500z"} />
            </svg>
          </button>
          <ThemePicker />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="ml-2 min-h-11 cursor-pointer lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
        {open && (
          <div id="menu" className="flex flex-col items-start gap-2 border-y border-line py-4 text-lg lg:hidden">
            {links}
            {resume}
          </div>
        )}
      </div>
    </header>
  );
}
