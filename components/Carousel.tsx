"use client";

import { useEffect, useRef, useState } from "react";

type Slide = { ticket: string; title: string; locality: string; days: number; before?: string; after?: string };

// Before-and-after fixes. Keeps running on its own; pauses while the pointer is over it.
export default function Carousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const hover = useRef(false);
  const x0 = useRef<number | null>(null);
  const n = slides.length;

  useEffect(() => {
    if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!hover.current) setI((v) => (v + 1) % n); }, 4500);
    return () => clearInterval(t);
  }, [n]);

  const go = (k: number) => setI((k + n) % n);

  return (
    <>
      <div
        className="cr" role="region" aria-roledescription="carousel" aria-label="Before and after fixes"
        onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}
        onFocus={() => (hover.current = true)} onBlur={() => (hover.current = false)}
        onPointerDown={(e) => (x0.current = e.clientX)}
        onPointerUp={(e) => {
          if (x0.current === null) return;
          const d = e.clientX - x0.current; x0.current = null;
          if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
        }}
      >
        <div className="cr-trk" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((s, k) => (
            <div className="cr-sl" key={s.ticket} role="group" aria-label={`Slide ${k + 1} of ${n}`}>
              <span className="chip">{s.ticket}</span>
              <h3 style={{ margin: "8px 0 2px" }} data-no-translate>{s.title}</h3>
              <div className="m" data-no-translate>{s.locality}</div>
              <div className="cr-ba">
                <div className="cr-ph">{s.before && <img src={s.before} alt="Before: the citizen’s photo" />}<span>Before</span></div>
                <div className="cr-ph">{s.after && <img src={s.after} alt="After: the authority’s proof" />}<span>After</span></div>
              </div>
              <div><span className="chip st">Fixed in {s.days} day{s.days > 1 ? "s" : ""}</span><span className="chip">Confirmed by the citizen</span></div>
            </div>
          ))}
        </div>
        {n > 1 && (
          <>
            <button className="cr-ar l" aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
            <button className="cr-ar r" aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="cr-dots">
          {slides.map((s, k) => (
            <button key={s.ticket} className={k === i ? "on" : ""} aria-label={`Go to slide ${k + 1}`} onClick={() => go(k)} />
          ))}
        </div>
      )}
    </>
  );
}
