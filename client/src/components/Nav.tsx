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

function ThemeToggle() {
  const [night, setNight] = useState(() => document.documentElement.dataset.time === "night");

  function toggle() {
    const next = night ? "day" : "night";
    document.documentElement.dataset.time = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
    setNight(!night);
  }

  return (
    <button type="button" onClick={toggle} aria-label={night ? "Switch to light" : "Switch to dark"} className="icon-btn">
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
        {night ? (
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM3.500 4.900l1.400-1.400 2.900 2.900-1.400 1.400zM16.200 17.600l1.400-1.400 2.900 2.900-1.400 1.400zM3.500 19.100l2.900-2.900 1.400 1.400-2.900 2.900zM16.200 6.400l2.900-2.900 1.400 1.400-2.900 2.900z" />
        ) : (
          <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />
        )}
      </svg>
    </button>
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
          <ThemeToggle />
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
