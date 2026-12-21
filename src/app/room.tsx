"use client";
import "./room-detail.css";
import { Organization, ThemeSwitch } from "./identity";
import { timeline } from "./stories";
import { Credentials, Courses, tracks } from "./coursework";
import { Scorecards } from "./cricket";
import { destinations, nextStop } from "./stops";
import { Feed } from "./feed";
import { useContext } from "react";
import { Theatre, Exercise } from "./exhibits";

import { useState, useRef, useEffect } from "react";
import { projectUrl, profile, beyond, work } from "../data/portfolio";
type Piece = {
  name: string;
  image?: string;
  caption: string;
  href?: string;
  action?: number;
  symbol?: string;
};
const employers = [
  "BC Government",
  "UBC Data Science Institute",
  "Extern + Outamation",
  "UBC Housing",
  "UBC Data Science Club",
];
const video = "https://www.youtube.com/watch?v=o6oWk0pg4yk";
const rooms: Piece[][] = [
  [
    ...work.map((entry, i) => ({
      name: entry.title,
      caption: entry.intro,

      href: i === 1 ? video : undefined,
    })),
    {
      name: beyond[0][0],
      caption: beyond[0][1] + " · " + beyond[0][2],
    },
    {
      name: "President · UBC Data Science Club",

      caption: beyond[1][2],
      href: "https://www.ubcdsci.com/",
    },
  ],
  [
    {
      name: "Cyclistic",
      image: "cyclistic",
      caption: "Explore my bike-share dashboard and trip analysis.",
      action: 13,
    },
    {
      name: "Project theatre",
      caption: "",
      action: 8,
    },
    {
      name: "Deepfake detection",
      image: "matrix",
      caption: "Inspect the results of my image classifier.",
      action: 14,
    },
  ],
  [
    {
      name: "Document reader",
      symbol: "▥",
      caption:
        "I used retrieval-augmented generation to locate information in mortgage applications over 200 pages long.",
      href: profile.github + "/pdf-layout-aware-extraction",
    },
    {
      name: "OCR comparison",
      symbol: "Aa",
      caption:
        "I compared PaddleOCR, EasyOCR and Tesseract. PaddleOCR gave the most complete extraction in this comparison.",
      href: profile.github + "/ocr-engine-comparison",
    },
    {
      name: "Field extraction",
      symbol: "⌗",
      caption:
        "Explore how page coordinates and text patterns help identify structured fields.",
      href: profile.github + "/mortgage-pdf-field-extraction",
    },
  ],
  [
    {
      name: "Trip volume",
      image: "rides",
      caption: "The busiest member days fall midweek.",
      action: 13,
    },
    {
      name: "Tableau dashboard",
      image: "tableau",
      caption:
        "Explore casual and member travel across more than 800,000 trips.",
      action: 13,
    },
    {
      name: "Ride duration",
      image: "duration",
      caption:
        "Longer casual rides informed my recommendation for flexible weekend plans.",
      action: 13,
    },
  ],
  [
    {
      name: "Training run",
      image: "training",
      caption: "Compare training and validation accuracy across epochs.",
      action: 14,
    },
    {
      name: "Test results",
      image: "matrix",
      caption: "Inspect where the CNN confused real and altered images.",
      action: 14,
    },
    {
      name: "Model notebook",
      symbol: "⟨/⟩",
      caption:
        "Open the Python notebook to inspect preprocessing, training and evaluation.",
      href: profile.github + "/deepfake-detection-cnn-model",
    },
  ],
  [
    {
      name: "Customer analysis",
      symbol: "16K+",
      caption:
        "I compared sales, profit and units across five age bands and 15 categories.",
    },
    {
      name: "Target segment",
      symbol: "20–35",
      caption:
        "I proposed focusing digital outreach on customers aged 20 to 35.",
    },
    {
      name: "Campaign forecast",
      symbol: "2×",
      caption:
        "Influencer outreach and Instagram Shopping were projected to increase impressions from 60K to 120K. This was a forecast.",
    },
  ],
  [
    ...tracks,
    {
      name: "Honours & credentials",
      caption: "",
    },
  ],
  [
    {
      name: "Career scorecard",
      caption: "BCMCL and CricHeroes · December 2026",
    },
  ],
];
// Illustrative examples only. No workplace records or model outputs are used.
const examples = [
  [
    "Two apps offer intake forms. Should they merge?",
    "Same workflow",
    "Different obligations",
    "Compare migration cost and service continuity with both owners before proposing consolidation.",
    "Keep distinct requirements visible. A shared form does not imply interchangeable services.",
  ],
  [
    "Do two survey variables measure the same thing?",
    "Same period",
    "Week vs. year",
    "Check units and wording, then compare estimates and confidence intervals.",
    "Flag the mismatch for review. Similar wording alone can mask a different reporting period.",
  ],
  [
    "How would you extract a field from a PDF?",
    "Selectable text",
    "Scanned page",
    "Retrieve the relevant passage and check the extracted field against its source.",
    "Preprocess the scan and use OCR before retrieval. Review the result against the page image.",
  ],
];
function WorkMonitor({ station }: { station: number }) {
  const [choice, pick] = useState<number | null>(null);
  const [question, ...steps] = examples[station];
  return (
    <section className="labDemo">
      <small>Illustrative scenario</small>
      <h4>{question}</h4>
      <div>
        {steps.slice(0, 2).map((text, i) => (
          <button
            key={text}
            aria-pressed={choice === i}
            onClick={() => pick(i)}
          >
            {text}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {choice === null
          ? "Select a scenario to see my approach."
          : steps[choice + 2]}
      </p>
    </section>
  );
}
function Lecture({ topic }: { topic: number }) {
  const [index, pick] = useState(0);
  const slides = tracks[topic].courses;
  const [code, title, example] = slides[index];
  return (
    <>
      <section className="labDemo">
        <div aria-live="polite">
          <small>
            Slide {index + 1} / {slides.length} · {code}
          </small>
          <h4>{title}</h4>
          <p>{example}</p>
        </div>
        <div>
          {slides.map(([label], i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => pick(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <Exercise key={code} course={topic * 3 + index} />
      </section>
      <details>
        <summary>Course descriptions and links</summary>
        <Courses index={topic} />
      </details>
    </>
  );
}
export default function Room({
  id,
  name,
  color,
  open,
  read,
  exit,
  initialFocus = null,
  onFocusChange,
}: {
  initialFocus?: number | null;
  onFocusChange?: (n: number | null) => void;
  id: number;
  name: string;
  color: string;
  open: (i: number, story?: boolean) => void;
  read: () => void;
  exit: () => void;
}) {
  const [focus, update] = useState<number | null>(() =>
    initialFocus !== null && rooms[id][initialFocus] ? initialFocus : null,
  );
  const cards = useContext(Feed);
  const change = useRef(onFocusChange);
  change.current = onFocusChange;
  const [expanded, expand] = useState(false);
  function set(n: number | null) {
    expand(false);
    update(n);
    change.current?.(n);
  }

  const pieces = rooms[id],
    item = focus === null ? null : pieces[focus];
  const host = useRef<HTMLDivElement>(null),
    keys = useRef(new Set<string>());
  const [fallback, setFallback] = useState(false);
  const leave = useRef(exit);
  useEffect(() => {
    const old = document.activeElement as HTMLElement | null;
    if (focus !== null)
      host.current
        ?.querySelector<HTMLButtonElement>(".inspect .close")
        ?.focus();
    const shortcut = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLSelectElement && focus === null) return;
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "Tab" && focus !== null) {
        const choices = host.current?.querySelectorAll<HTMLElement>(
          ".inspect button, .inspect a, .inspect summary, .inspect select, .inspect input, .inspect video",
        );
        if (choices?.length) {
          const first = choices[0],
            last = choices[choices.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
      if (event.key === "Escape" && expanded) {
        event.preventDefault();
        expand(false);
        return;
      }
      if (event.key === "Escape" && focus !== null) {
        event.preventDefault();
        set(null);
        return;
      }
      const i = Number(event.key) - 1;
      if (pieces[i] && focus === null) set(i);
    };
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("keydown", shortcut);
      if (focus !== null && old?.isConnected) old.focus();
    };
  }, [focus, pieces, expanded]);
  useEffect(() => {
    let stopped = false,
      clean: (() => void) | undefined;
    import("./walk")
      .then(({ interior }) => {
        if (!stopped)
          clean = interior(
            host.current!,
            id,
            pieces,
            keys.current,
            set,
            leave.current,
          );
      })
      .catch(() => setFallback(true));
    return () => {
      stopped = true;
      clean?.();
    };
  }, [id, pieces]);

  return (
    <div
      className={
        "walkroom" + (id === 7 ? " ground" : "") + (fallback ? " flat" : "")
      }
      ref={host}
    >
      <div className="roomTitle">
        <small>
          0{destinations.indexOf(id) + 1} / {name}
        </small>

        <button onClick={read}>
          {id === 1
            ? "Explore projects"
            : id < 6
              ? "Work experience"
              : id === 6
                ? "All courses"
                : "My story"}{" "}
          ↗
        </button>
      </div>
      {id !== 7 && !fallback && (
        <button
          className="mapSize"
          aria-expanded={expanded}
          onClick={() => expand(!expanded)}
        >
          {expanded ? "Close map" : "Map +"}
        </button>
      )}
      <svg
        className={expanded ? "floorplan enlarged" : "floorplan"}
        viewBox="0 0 100 100"
        role="group"
      >
        <rect
          x="2"
          y="2"
          width="96"
          height="96"
          rx="4"
          fill="#192420"
          stroke="#ddd4bf"
        />
        {(id === 7
          ? [20]
          : id === 0
            ? [20, 50, 80, 70, 45]
            : id === 6
              ? [20, 50, 80, 70]
              : [20, 50, 80]
        ).map((x, i) => (
          <g
            key={x}
            role="button"
            tabIndex={0}
            aria-label={pieces[i].name}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                set(i);
              }
            }}
            onClick={() => set(i)}
            style={{ cursor: "pointer" }}
          >
            <title>{pieces[i].name}</title>
            <rect
              x={x - 11}
              y={i === 1 ? 8 : 24}
              width="22"
              height="13"
              fill="#c7a97e"
            />
            <text x={x} y={i === 1 ? 18 : 34} fontSize="10" textAnchor="middle">
              {i + 1}
            </text>
          </g>
        ))}
        <path d="M42 97H58" stroke="#ef8953" strokeWidth="5" />
        <path className="locator" d="M0 -7 L5 5 L0 3 L-5 5Z" fill="white" />
      </svg>
      {pieces.map((p, i) => (
        <button
          className={id === 6 ? "object lecturePin" : "object"}
          key={p.name}
          onClick={() => set(i)}
        >
          {i + 1} · {id === 0 ? employers[i] : p.name}
        </button>
      ))}
      <div className="walkbar">
        <button onClick={exit}>City</button>
        {["ArrowLeft", "KeyW", "KeyS", "ArrowRight"].map((k, i) => (
          <button
            key={k}
            aria-label={["Turn left", "Forward", "Backward", "Turn right"][i]}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              keys.current.add(k);
            }}
            onLostPointerCapture={() => keys.current.delete(k)}
          >
            {["↶", "↑", "↓", "↷"][i]}
          </button>
        ))}
        <button onClick={() => open(nextStop(id))} className="nextRoom">
          {["Projects", "UBC", "Cricket", "Work"][destinations.indexOf(id)]} →
        </button>
      </div>
      {id === 7 ? (
        <button className="visitStation" onClick={() => set(0)}>
          Career scorecard · Series highlights ↗
        </button>
      ) : id === 6 ? (
        <nav className="lectureMenu" aria-label="Choose a classroom exhibit">
          {[
            "AI engineering",
            "Data science",
            "Product & consulting",
            "Honours",
          ].map((label, i) => (
            <button key={label} onClick={() => set(i)}>
              <span>{i + 1}</span>
              {label}
            </button>
          ))}
        </nav>
      ) : (
        <div className="stationDock">
          <select
            aria-label="Inspect a station"
            value=""
            onChange={(e) => {
              if (e.target.value) set(Number(e.target.value));
            }}
          >
            <option value="" disabled>
              {id === 1 ? "Choose an exhibit" : "Choose an employer"}
            </option>
            {pieces.map((piece, i) => (
              <option key={piece.name} value={i}>
                {i + 1} · {id === 0 ? employers[i] : piece.name}
              </option>
            ))}
          </select>
          {!fallback && <span>WASD to walk · Drag to look · E to inspect</span>}
        </div>
      )}
      {item && (
        <div
          key={focus}
          className="inspect"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          <div>
            <div className="panelTools">
              <ThemeSwitch />
              <button
                className="close"
                aria-label="Close exhibit"
                onClick={() => set(null)}
              >
                ×
              </button>
            </div>
            <small>{name}</small>
            <h3>{item.name}</h3>
            {id === 0 && focus !== null ? (
              <Organization index={focus} />
            ) : (
              item.image && (
                <img src={"/" + item.image + ".webp"} alt={item.name} />
              )
            )}
            {item.caption && <p>{item.caption}</p>}
            {id === 0 && focus !== null && focus < 3 && (
              <details className="caseNotes">
                <summary>Try an example</summary>
                <WorkMonitor station={focus} />
              </details>
            )}
            {id === 1 && focus === 1 && (
              <>
                <Theatre open={open} />
                <details className="projectBoard">
                  <summary>All repositories ({cards.length})</summary>
                  <div>
                    {cards.map(({ slug, title, tech }) => (
                      <a
                        key={slug}
                        href={projectUrl(slug)}
                        target="_blank"
                        rel="noreferrer"
                        title="Opens in a new tab"
                      >
                        {title} ↗<small>{tech}</small>
                      </a>
                    ))}
                  </div>
                </details>
              </>
            )}
            {id === 7 && (
              <>
                <Scorecards />
                <p className="pitchNote">
                  Cricket taught me to adjust my role to the team. Sometimes
                  that means attacking the next ball. Other times it means
                  taking a single and giving my partner the strike.
                </p>
              </>
            )}
            {id === 6 &&
              focus !== null &&
              (focus === 3 ? <Credentials /> : <Lecture topic={focus} />)}
            {id === 0 && focus === 0 && (
              <a
                href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/"
                target="_blank"
                rel="noreferrer"
                title="Opens in a new tab"
              >
                On the desk · NVIDIA DGX Spark ↗
              </a>
            )}
            {item.href && (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                title="Opens in a new tab"
              >
                {id === 7
                  ? "BCMCL player profile ↗"
                  : item.href === video
                    ? "▶ Watch on YouTube"
                    : item.href.includes("linkedin.com")
                      ? "Read on LinkedIn ↗"
                      : "Visit page ↗"}
              </a>
            )}
            {id === 0 && (
              <button
                className="link"
                onClick={() => open(focus! < 3 ? focus! : timeline, true)}
              >
                {" "}
                {focus! < 3 ? "Explore case study" : "Career timeline"} →
              </button>
            )}
            {id === 1 && focus !== 1 && (
              <button
                className="link"
                onClick={() => open(focus === 0 ? 3 : 4, true)}
              >
                Explore case study →
              </button>
            )}
            {item.action !== undefined && item.action !== 8 && (
              <button onClick={() => open(item.action!)}>
                {focus === 0 ? "View dashboard" : "View plots"} →
              </button>
            )}
            <button className="link" onClick={() => set(null)}>
              {id === 7 ? "Back to the pitch" : "Back to exhibits"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
