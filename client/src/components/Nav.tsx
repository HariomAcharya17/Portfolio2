import { useEffect, useState } from "react";

const LINKS = ["About", "Research", "Projects", "Experience", "Recognition", "Skills", "Contact"];

/** The section currently crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { root: document, rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...LINKS.map((l) => l.toLowerCase())].forEach((id) => {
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
        className="border-b-2 border-transparent py-1 text-muted hover:text-ink aria-[current]:border-accent aria-[current]:text-accent"
      >
        {l}
      </a>
    );
  });

  return (
    <header className="sticky top-0 z-30 bg-paper">
      <div className="progress fixed inset-x-0 top-0 h-[3px]" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <nav aria-label="Main" className="flex h-16 items-center gap-1 text-[0.9375rem] font-medium">
          <a href="#top" className="mr-auto font-display text-xl font-bold tracking-tight">
            Charmi Padh
          </a>
          <div className="mr-4 hidden gap-6 lg:flex">{links}</div>
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={moving ? "Let the cat sleep and pause the home drawing" : "Wake the cat and the home drawing"}
            title={moving ? "Let the cat sleep" : "Wake the cat"}
            className="icon-btn"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d="M4 20V5l5 4h6l5-4v15z" />
              <path d={moving ? "M9 14v.01M15 14v.01M11 17h2" : "M8 14h2M14 14h2M11 17h2"} />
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
          </div>
        )}
      </div>
    </header>
  );
}
