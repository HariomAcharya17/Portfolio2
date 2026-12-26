import { useState } from "react";
import { RESUME } from "../data";

const LINKS = ["Research", "Projects", "Experience", "Recognition", "Contact"];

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
    <button
      type="button"
      onClick={toggle}
      aria-label={night ? "Switch to day" : "Switch to night"}
      className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-tint"
    >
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

export default function Nav() {
  const [open, setOpen] = useState(false);
  const links = LINKS.map((l) => (
    <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2 hover:text-accent">
      {l}
    </a>
  ));

  return (
    <header className="sticky top-0 z-20 bg-paper">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 text-base">
        <a href="#top" className="mr-auto font-display text-xl font-bold">
          Charmi Padh
        </a>
        <div className="hidden gap-6 lg:flex">{links}</div>
        <a href={RESUME} target="_blank" rel="noopener noreferrer" className="link hidden sm:block">
          Resume
        </a>
        <ThemeToggle />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 cursor-pointer font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <div id="menu" className="flex flex-col border-y border-line px-5 py-3 lg:hidden">
          {links}
          <a href={RESUME} target="_blank" rel="noopener noreferrer" className="link py-2 sm:hidden">
            Resume
          </a>
        </div>
      )}
    </header>
  );
}
