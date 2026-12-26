import { useState } from "react";
import { papers } from "../data";

const FILTERS = {
  All: papers,
  Published: papers.filter((p) => p.doi),
  "Under review": papers.filter((p) => !p.doi),
};
type Filter = keyof typeof FILTERS;

export default function Research() {
  const [filter, setFilter] = useState<Filter>("All");

  return (
    <>
      <div role="group" aria-label="Filter papers" className="mb-8 flex flex-wrap gap-2">
        {(Object.keys(FILTERS) as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="pill min-h-10 cursor-pointer gap-2 px-4 hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {f}
            <span className="font-mono text-sm opacity-70">{FILTERS[f].length}</span>
          </button>
        ))}
      </div>

      <ul className="grid gap-5 md:grid-cols-2">
        {FILTERS[filter].map((p) => (
          <li key={p.title} className={`rise lift flex flex-col overflow-hidden rounded-3xl ${p.doi ? "bg-card" : "bg-glow"}`}>
            {p.photo && (
              <span className="block overflow-hidden">
                <img
                  src={p.photo.src}
                  alt={p.photo.alt}
                  loading="lazy"
                  className="zoom h-56 w-full object-cover object-[50%_35%] md:h-72"
                />
              </span>
            )}
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <p className="flex flex-wrap items-center gap-2 text-[0.9375rem] text-muted">
                <span className={`size-2 rounded-full ${p.doi ? "bg-accent" : "border border-muted"}`} />
                {p.doi ? p.venue : "Under review"}
              </p>
              <h3 className="mt-4 text-2xl md:text-3xl">{p.title}</h3>
              <p className="mt-3 leading-snug font-medium">{p.full}</p>
              <p className="mt-3 text-muted">{p.summary}</p>
              {p.authors && (
                <p className="mt-3 text-[0.9375rem] text-muted">
                  {p.authors.map((a, i) => (
                    <span key={a}>
                      {i > 0 && ", "}
                      {a === "Charmi Padh" ? <strong className="font-semibold text-ink">{a}</strong> : a}
                    </span>
                  ))}
                </p>
              )}
              {p.doi && (
                <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="link mt-auto self-start pt-6">
                  Read paper<span className="sr-only">: {p.title}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
