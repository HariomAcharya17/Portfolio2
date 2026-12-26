import { useRef, useState } from "react";
import { awards } from "../data";
import type { Award } from "../data";

export default function Awards() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Award | null>(null);

  function show(award: Award) {
    setActive(award);
    dialog.current?.showModal();
  }

  return (
    <>
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {awards
          .filter((a) => a.photos)
          .map((a) => (
            <li key={a.title} className="focus-in">
              <button type="button" onClick={() => show(a)} className="group block w-full cursor-pointer text-left">
                <span className="block aspect-[5/3] overflow-hidden rounded-md transition-shadow duration-300 group-hover:shadow-[0_18px_50px_-18px_rgb(23_17_15/0.450)]">
                  <img src={a.photos?.[0].src} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_30%]" />
                </span>
                <span className="mt-3 block text-lg font-semibold">{a.title}</span>
                <span className="mt-0.5 block text-muted">{a.detail}</span>
                <span className="mt-2 block font-medium text-accent underline-offset-4 group-hover:underline">
                  {a.photos && a.photos.length > 1 ? `See ${a.photos.length} photos` : "See certificate"}
                </span>
              </button>
            </li>
          ))}
      </ul>

      <ul className="mt-14 space-y-6">
        {awards
          .filter((a) => !a.photos)
          .map((a) => (
            <li key={a.title} className="grid gap-x-6 md:grid-cols-2">
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="text-muted">{a.detail}</p>
            </li>
          ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={active?.title}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90svh] w-[min(56rem,92vw)] overflow-y-auto rounded-xl bg-paper text-ink"
      >
        {active && (
          <div className="p-5 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <h3 className="text-2xl font-semibold">{active.title}</h3>
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 cursor-pointer font-medium text-accent">
                Close
              </button>
            </div>
            <div className="grid gap-6">
              {active.photos?.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} className="mx-auto max-h-[75svh] rounded-md" />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
