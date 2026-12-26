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
      <ul className="mb-12 border-t border-line">
        {awards
          .filter((a) => !a.photos)
          .map((a) => (
            <li key={a.title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-2 md:items-baseline">
              <h3 className="text-2xl md:text-3xl">{a.title}</h3>
              <p className="text-muted">{a.detail}</p>
            </li>
          ))}
      </ul>

      {/* Photo wall: wide, narrow, then narrow, wide. */}
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-12">
        {awards
          .filter((a) => a.photos)
          .map((a, i) => (
            <li key={a.title} className={i % 4 === 0 || i % 4 === 3 ? "rise md:col-span-7" : "rise md:col-span-5"}>
              <button type="button" onClick={() => show(a)} className="group block w-full cursor-pointer text-left">
                <span className="block overflow-hidden rounded-3xl border border-line">
                  <img
                    src={a.photos?.[0].src}
                    alt=""
                    loading="lazy"
                    className="h-64 w-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none md:h-80"
                  />
                </span>
                <span className="mt-4 block text-xl font-semibold">{a.title}</span>
                <span className="mt-1 block text-muted">{a.detail}</span>
                <span className="link mt-2 inline-block">
                  {a.photos && a.photos.length > 1 ? `See ${a.photos.length} photos` : "See certificate"}
                </span>
              </button>
            </li>
          ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={active?.title}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90svh] w-[min(56rem,92vw)] overflow-y-auto rounded-3xl bg-paper text-ink"
      >
        {active && (
          <div className="p-5 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <h3 className="text-2xl md:text-3xl">{active.title}</h3>
              <button type="button" onClick={() => dialog.current?.close()} className="btn">
                Close
              </button>
            </div>
            <div className="grid gap-6">
              {active.photos?.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} className="mx-auto max-h-[75svh] rounded-2xl" />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
