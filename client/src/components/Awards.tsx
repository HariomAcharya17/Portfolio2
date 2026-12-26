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
      <ul className="mb-14">
        {awards
          .filter((a) => !a.photos)
          .map((a) => (
            <li key={a.title} className="grid gap-x-10 gap-y-1 py-4 md:grid-cols-[1.300fr_1fr] md:items-baseline">
              <h3 className="text-3xl md:text-4xl">{a.title}</h3>
              <p className="text-muted">{a.detail}</p>
            </li>
          ))}
      </ul>

      {/* Photo wall: wide, narrow, then narrow, wide. */}
      <ul className="grid gap-5 md:grid-cols-12">
        {awards
          .filter((a) => a.photos)
          .map((a, i) => (
            <li key={a.title} className={i % 4 === 0 || i % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}>
              <button type="button" onClick={() => show(a)} className="group block w-full cursor-pointer text-left">
                <span className="relative block">
                  <img
                    src={a.photos?.[0].src}
                    alt=""
                    loading="lazy"
                    className="h-64 w-full object-cover object-[50%_30%] outline-mark group-hover:outline-4 md:h-80"
                  />
                  <span className="absolute bottom-0 left-0 bg-mark px-3 py-1 font-semibold text-[#1b1733]">{a.title}</span>
                </span>
                <span className="mt-2 block text-base text-muted">
                  {a.detail}{" "}
                  <span className="link">
                    {a.photos && a.photos.length > 1 ? `See ${a.photos.length} photos` : "See certificate"}
                  </span>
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
        className="m-auto max-h-[90svh] w-[min(56rem,92vw)] overflow-y-auto bg-paper text-ink"
      >
        {active && (
          <div className="p-5 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <h3 className="text-3xl">{active.title}</h3>
              <button type="button" onClick={() => dialog.current?.close()} className="btn">
                Close
              </button>
            </div>
            <div className="grid gap-6">
              {active.photos?.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} className="mx-auto max-h-[75svh]" />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
