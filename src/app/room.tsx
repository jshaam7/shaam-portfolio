"use client";
import { arcade, timeline } from "./stories";
import { Credentials, Courses, tracks } from "./coursework";
import { Scorecards } from "./cricket";
import { destinations, nextStop } from "./stops";
import { Feed } from "./feed";
import { useContext } from "react";
import { useState, useRef, useEffect } from "react";
import { posts, profile, beyond, work } from "../data/portfolio";
type Piece = {
  name: string;
  image?: string;
  caption: string;
  href?: string;
  action?: number;
  symbol?: string;
};
const video = "https://www.youtube.com/watch?v=o6oWk0pg4yk";
const rooms: Piece[][] = [
  [
    ...work.map((entry, i) => ({
      name: entry.title,
      caption: entry.org + " · " + [entry.intro, ...entry.detail].join(" "),
      image: ["code", "midterm", "documents"][i],
      href: i === 1 ? video : undefined,
    })),
    {
      name: beyond[0][0],
      caption: beyond[0][1] + " · " + beyond[0][2],
      image: "totem",
    },
    {
      name: "President · UBC Data Science Club",
      image: "team",
      caption: beyond[1][2],
      href: "https://www.ubcdsci.com/",
    },
  ],
  [
    {
      name: "Cyclistic",
      image: "tableau",
      caption: "Explore my bike-share dashboard and trip analysis.",
      action: 13,
    },
    {
      name: "GitHub",
      caption: "Explore selected projects and contributions.",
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
      caption: "Academic recognition and professional qualifications.",
    },
  ],
  [
    {
      name: "Career scorecard",
      caption: "CricHeroes · Both profiles combined",
      href: profile.cricket,
    },
  ],
];
export default function Room({
  id,
  name,
  color,
  open,
  read,
  exit,
}: {
  id: number;
  name: string;
  color: string;
  open: (i: number, story?: boolean) => void;
  read: () => void;
  exit: () => void;
}) {
  const [focus, set] = useState<number | null>(null);
  const pieces = rooms[id],
    item = focus === null ? null : pieces[focus];
  const host = useRef<HTMLDivElement>(null),
    keys = useRef(new Set<string>());
  const [fallback, setFallback] = useState(false);
  const cards = useContext(Feed);
  const names = id === 1 ? cards.map((c) => c.slug).join("|") : "";
  const leave = useRef(exit);
  useEffect(() => {
    const old = document.activeElement as HTMLElement | null;
    if (focus !== null)
      host.current
        ?.querySelector<HTMLButtonElement>(".inspect button")
        ?.focus();
    const shortcut = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "Tab" && focus !== null) {
        const choices = host.current?.querySelectorAll<HTMLElement>(
          ".inspect button, .inspect a",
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
  }, [focus, pieces]);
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
            names.split("|"),
          );
      })
      .catch(() => setFallback(true));
    return () => {
      stopped = true;
      clean?.();
    };
  }, [id, pieces, names]);
  useEffect(() => {
    if (id === 1 && focus === 1) open(8);
  }, [id, focus, open]);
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
        {id === 7 && <button onClick={() => set(0)}>Career scorecard</button>}
        {id === 1 && <button onClick={() => open(arcade)}>Arcade · </button>}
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
      <svg className="floorplan" viewBox="0 0 100 100" role="group">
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
        <button className="object" key={p.name} onClick={() => set(i)}>
          {i + 1} ·{" "}
          {id === 0
            ? [
                "AI Analyst",
                "Data Science",
                "AI Engineering",
                "Senior RA",
                "DSCI President",
              ][i]
            : p.name}
        </button>
      ))}
      <div className="walkbar">
        <button onClick={exit}>Exit</button>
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
        <button onClick={() => open(nextStop(id))}>Next →</button>
      </div>
      <div className="walkhint">
        {id === 0
          ? "Select a station on the map · Turn around for 3 and 4"
          : "WASD to walk · Drag to look · E to inspect nearby objects"}
      </div>
      <div className="itemlist">
        {pieces.map((p, i) => (
          <button key={p.name} onClick={() => set(i)}>
            {i + 1} ·{" "}
            {id === 0
              ? [
                  "AI Analyst",
                  "Data Science",
                  "AI Engineering",
                  "Senior RA",
                  "DSCI President",
                ][i]
              : p.name}
          </button>
        ))}
      </div>
      {item && (
        <div
          className="inspect"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          <div>
            <button
              className="close"
              aria-label="Close exhibit"
              onClick={() => set(null)}
            >
              ×
            </button>
            <small>{name}</small>
            <h3>{item.name}</h3>
            {item.image && (
              <img src={"/" + item.image + ".webp"} alt={item.name} />
            )}
            <p>{item.caption}</p>
            {id === 7 && <Scorecards />}
            {id === 6 &&
              focus !== null &&
              (focus === 3 ? <Credentials /> : <Courses index={focus} />)}
            {id === 0 && focus === 0 && (
              <a
                href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/"
                target="_blank"
                rel="noreferrer"
              >
                On the desk · NVIDIA DGX Spark ↗
              </a>
            )}
            {id === 0 && focus === 3 && (
              <small>Totem Park Residence · Daderot, CC0</small>
            )}
            {item.href && (
              <a href={item.href} target="_blank" rel="noreferrer">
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
            {id === 1 && (
              <button
                className="link"
                onClick={() => open(focus === 0 ? 3 : 4, true)}
              >
                Explore case study →
              </button>
            )}
            {item.action !== undefined && (
              <button onClick={() => open(item.action!)}>Explore more →</button>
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
