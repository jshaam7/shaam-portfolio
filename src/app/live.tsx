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
const paths = [
  { name: "Analytics", x: 105, y: 298, stops: ["research", "bikes", "bolt"] },
  { name: "AI & ML", x: 278, y: 213, stops: ["bc", "documents", "images"] },
  { name: "Community", x: 453, y: 74, stops: ["housing", "club", "cricket"] },
];
export function Wave() {
  const [tour, setTour] = useState<{ path: number; step: number } | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const active = tour && paths[tour.path];
  function finish() {
    if (tour) triggers.current[tour.path]?.focus();
    setTour(null);
  }
  useEffect(() => {
    if (!tour) return;
    const item = document.getElementById(paths[tour.path].stops[tour.step]);
    if (!item) return;
    item.classList.add("spotlight");
    item.tabIndex = -1;
    item.focus({ preventScroll: true });
    item.scrollIntoView({ block: "start" });
    function stop(e: KeyboardEvent) {
      if (e.key === "Escape") finish();
    }
    document.addEventListener("keydown", stop);
    return () => {
      item.classList.remove("spotlight");
      item.removeAttribute("tabindex");
      document.removeEventListener("keydown", stop);
    };
  }, [tour]);

  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!.getContext("2d")!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.clearRect(0, 0, 560, 460);
    for (let j = 0; j < 56; j++) {
      const v = j / 55;
      for (let i = 0; i < 102; i++) {
        const u = i / 101,
          x = 5 + u * 490 + 60 * v;
        const y =
          235 +
          142 * v +
          36 * Math.sin(10 * u - 4 * v) -
          165 *
            Math.exp(-(((u - 0.72 - 0.16 * v) / 0.19) ** 2)) *
            (1 - 0.56 * v) -
          65 * Math.exp(-(((u - 0.22 + 0.18 * v) / 0.15) ** 2));
        c.fillStyle =
          "rgba(14,35,53," +
          (0.18 + 0.82 * Math.sin(Math.PI * u) ** 0.42) +
          ")";
        c.beginPath();
        c.arc(x, y, 0.85 + v * 0.78, 0, 7);
        c.fill();
      }
    }
  }, []);
  return (
    <figure aria-label="Guided portfolio tours">
      <canvas width="1120" height="920" ref={ref} />
      <svg
        aria-hidden="true"
        viewBox="0 0 560 460"
        fill="none"
        stroke="#ff581d"
      >
        <path
          strokeDasharray="4 5"
          opacity=".65"
          d="M105 298V414M278 213V414M453 74V414"
        />
        <path
          strokeWidth="3"
          d="M16 353 Q60 310 105 298 C185 277 207 309 278 213 S371 55 453 74 Q506 87 546 28m-24 5 24-5-1 24"
        />
        {[
          [105, 298],
          [278, 213],
          [453, 74],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="14" fill="#ff581d" opacity=".17" />
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="#ff581d"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>
      {paths.map(({ name, x, y }, index) => (
        <button
          className="point"
          key={name}
          style={{ left: (x / 560) * 100 + "%", top: (y / 460) * 100 + "%" }}
          ref={(el) => {
            triggers.current[index] = el;
          }}
          onClick={() => setTour({ path: index, step: 0 })}
          aria-label={"Start " + name + " tour"}
        >
          <span>{name} ↗</span>
        </button>
      ))}
      <small>Choose a point to take a tour</small>
      {tour && active && (
        <div role="group" aria-label="Tour navigation" className="tour">
          <span aria-live="polite">
            {active.name} · {tour.step + 1}/{active.stops.length}
          </span>
          <button
            disabled={!tour.step}
            aria-label="Previous stop"
            onClick={() => setTour({ ...tour, step: tour.step - 1 })}
          >
            ←
          </button>
          {tour.step + 1 < active.stops.length ? (
            <button onClick={() => setTour({ ...tour, step: tour.step + 1 })}>
              Next →
            </button>
          ) : (
            <button onClick={finish}>Finish</button>
          )}
          <button aria-label="Exit tour" onClick={finish}>
            ×
          </button>
        </div>
      )}
    </figure>
  );
}
