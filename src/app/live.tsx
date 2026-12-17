"use client";
import { useEffect, useRef, useState } from "react";
import { metrics } from "../data/portfolio";
export function Header() {
  const [open, set] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a href="#top" className="brand" onClick={() => set(false)}>
          <i />
          Shaam<span> PJ</span>
        </a>
        <button
          ref={button}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => set(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {["Work", "Projects", "About", "Beyond Work", "Contact"].map((x) => (
            <a
              key={x}
              onClick={() => set(false)}
              href={"#" + x.toLowerCase().replace(" ", "-")}
            >
              {x}
            </a>
          ))}
        </nav>
        <a className="btn" href="/resume.pdf">
          Resume ↗
        </a>
      </div>
    </header>
  );
}
export function Metrics() {
  const [t, set] = useState(1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      const v = Math.min(1, (now - start) / 800);
      set(1 - (1 - v) ** 4);
      if (v < 1) id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="metrics">
      {metrics.map(([n, label]) => (
        <div key={n}>
          <strong aria-label={n}>
            <span aria-hidden>
              {t === 1
                ? n
                : n.replace(/[\d,.]+/, (s) =>
                    (Number(s.replace(",", "")) * t).toLocaleString("en-US", {
                      maximumFractionDigits: s.includes(".") ? 1 : 0,
                    }),
                  )}
            </span>
          </strong>
          {label}
        </div>
      ))}
    </div>
  );
}
