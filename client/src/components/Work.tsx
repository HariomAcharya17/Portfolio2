import type { ReactNode } from "react";
import { papers, projects } from "../data";
import Cover from "./Cover";

interface TileProps {
  picture: ReactNode;
  title: string;
  meta?: string;
  link?: { label: string; href: string };
  children: ReactNode;
}

/** The title link stretches over the whole tile. */
function Tile({ picture, title, meta, link, children }: TileProps) {
  return (
    <li className={`focus-in relative ${link ? "group" : ""}`}>
      <div className="aspect-[5/3] overflow-hidden rounded-md transition-shadow duration-300 group-hover:shadow-[0_18px_50px_-18px_rgb(23_17_15/0.450)]">
        {picture}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-6">
        <h3 className="text-lg font-semibold">
          {link ? (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
              {title}
              <span className="sr-only">, {link.label}</span>
            </a>
          ) : (
            title
          )}
        </h3>
        {meta && <p className="shrink-0 text-right text-sm text-muted">{meta}</p>}
      </div>
      {children}
      {link && (
        <p aria-hidden="true" className="mt-2 font-medium text-accent underline-offset-4 group-hover:underline">
          {link.label}
        </p>
      )}
    </li>
  );
}

const GRID = "grid gap-x-6 gap-y-12 md:grid-cols-2";

export function Papers({ moving }: { moving: boolean }) {
  return (
    <ul className={GRID}>
      {papers.map((p) => (
        <Tile
          key={p.title}
          title={p.title}
          meta={p.short ?? "Under review"}
          link={p.doi ? { label: "Read paper", href: `https://doi.org/${p.doi}` } : undefined}
          picture={
            p.cover ? (
              <Cover name={p.cover} moving={moving} />
            ) : (
              <img src={p.photo?.src} alt={p.photo?.alt} loading="lazy" className="h-full w-full object-cover object-[50%_35%]" />
            )
          }
        >
          <p className="mt-0.5 leading-snug">{p.full}</p>
          <p className="mt-1.5 text-muted">{p.summary}</p>
          {p.authors && (
            <p className="mt-1.5 text-sm text-muted">
              {p.authors.map((a, i) => (
                <span key={a}>
                  {i > 0 && ", "}
                  {a === "Charmi Padh" ? <strong className="font-semibold text-ink">{a}</strong> : a}
                </span>
              ))}
            </p>
          )}
        </Tile>
      ))}
    </ul>
  );
}

export function Projects({ moving }: { moving: boolean }) {
  return (
    <ul className={GRID}>
      {projects.map((p) => (
        <Tile key={p.title} title={p.title} link={p.link} picture={<Cover name={p.cover} moving={moving} />}>
          <p className="mt-0.5 text-muted">{p.summary}</p>
          <p className="mt-1.5 text-sm">{p.tech}</p>
        </Tile>
      ))}
    </ul>
  );
}
