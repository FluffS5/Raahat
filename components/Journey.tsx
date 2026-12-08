"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  ["Report", "Describe the problem, add photos and a nearby landmark."],
  ["Match", "Similar complaints nearby are grouped, so one issue is not scattered across many tickets."],
  ["Go public", "Your complaint appears in the community feed with the right department tagged."],
  ["Official action", "The department posts updates and uploads photo proof of the fix."],
  ["You confirm", "Only you can close it, or reopen it if the problem is still there."],
];

// The five-step journey builds up as the visitor scrolls.
export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = ref.current!;
    const items = Array.from(t.querySelectorAll<HTMLElement>(".lp-ti"));
    function update() {
      const r = t.getBoundingClientRect();
      const line = window.innerHeight * 0.65;
      let k = -1;
      items.forEach((el, i) => {
        const b = el.getBoundingClientRect();
        if (b.top + b.height / 2 < line) k = i;
      });
      items.forEach((el, i) => {
        el.classList.toggle("in", i <= k);
        el.classList.toggle("now", i === k);
      });
      const last = items[items.length - 1];
      const max = last.offsetTop + last.offsetHeight / 2;
      t.style.setProperty("--p", (k < 0 ? 0 : Math.max(0, Math.min(max, line - r.top))) + "px");
    }
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div className="lp-tl" ref={ref}>
      {STEPS.map(([title, body], i) => (
        <div className="lp-ti" key={title}>
          <div className="lp-cd"><b>{title}</b><p>{body}</p></div>
          <span className="lp-n">{i + 1}</span>
        </div>
      ))}
    </div>
  );
}
