"use client";
import { useRef, useState, useEffect } from "react";
import { destinations, nextStop } from "./stops";
import { Scorecards } from "./cricket";
import { Feed, useFeed } from "./feed";
import { Credentials, Courses, tracks } from "./coursework";
import PortfolioView from "./portfolio-view";
import {
  Study,
  Recruiter,
  Timeline,
  Arcade,
  features,
  tour,
  timeline,
  arcade,
} from "./stories";
import Room from "./room";
import Gallery from "./gallery";
import {
  projectUrl,
  exhibits,
  work,
  projects,
  profile,
  beyond,
} from "../data/portfolio";

const stops = [
  work[0],
  work[1],
  work[2],
  projects[0],
  projects[1],
  projects[2],
];
const labels = [
  "Work",
  "GitHub",
  "Document AI",
  "Bike Share",
  "Deepfakes",
  "Datathon",
  "UBC Coursework",
  "Cricket Ground",
];
const colors = [
  "#b7ccca",
  "#e7c58d",
  "#e2b69d",
  "#abcbad",
  "#dfc990",
  "#b4c4dc",
  "#dfc4a2",
  "#cfdaa4",
];
const dirs = ["Left", "Up", "Down", "Right"];

export default function City({ panels }: { panels: React.ReactNode[] }) {
  const cards = useFeed();
  const [city, setCity] = useState(false);
  useEffect(() => {
    function sync() {
      if (location.hash !== "#city") {
        mode.current = false;
        foot.current = false;
        setFollow(false);
        setWalking(false);
      }
      setCity(location.hash === "#city");
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function enterCity() {
    location.hash = "city";
    setCity(true);
  }
  const [follow, setFollow] = useState(false);
  const [reading, read] = useState(false);
  const [walking, setWalking] = useState(false);
  const foot = useRef(false);
  function toggleWalk() {
    foot.current = !foot.current;
    setWalking(foot.current);
    keys.current.clear();
    mode.current = true;
    setFollow(true);
  }
  const mode = useRef(false);
  const stage = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const pressStart = useRef(0);
  const keys = useRef(new Set<string>());
  const [selected, select] = useState<number | null>(null);
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const [visited, visit] = useState<number[]>([]);
  const [status, setStatus] = useState("Loading city…");
  const entry = selected === null ? null : stops[selected];
  function open(i: number, story = false) {
    if (i === 12) {
      dialog.current?.close();
      location.hash = "portfolio";
      setCity(false);
      return;
    }
    if (!story && destinations.includes(i)) enterCity();
    keys.current.clear();
    read(story);
    select(i);
    if (!story && destinations.includes(i))
      visit((v) => (v.includes(i) ? v : [...v, i]));
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  useEffect(() => {
    let disposed = false,
      cleanup: (() => void) | undefined;
    if (!city) return;
    const host = stage.current!;
    host.focus({ preventScroll: true });
    function blur() {
      keys.current.clear();
    }
    const steer = (e: KeyboardEvent) => {
      if (dialog.current?.open || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.type === "keydown" && !e.repeat) {
        const index = Number(e.key) - 1;
        if (destinations[index] !== undefined) {
          e.preventDefault();
          open(destinations[index]);
          return;
        }
        if (e.code === "KeyM") {
          e.preventDefault();
          mode.current = !mode.current;
          setFollow(mode.current);
          return;
        }
        if (e.key === "Escape") {
          if (mode.current) {
            mode.current = false;
            setFollow(false);
          } else open(12);
          return;
        }
      }
      if (e.code === "KeyF" && e.type === "keydown" && !e.repeat) {
        toggleWalk();
        return;
      }
      const d =
        (
          { a: "Left", s: "Down", w: "Up", d: "Right" } as Record<
            string,
            string
          >
        )[e.key.toLowerCase()] || e.key.replace("Arrow", "");
      if (!dirs.includes(d)) return;
      e.preventDefault();
      if (e.type === "keydown") keys.current.add(d);
      else keys.current.delete(d);
    };
    window.addEventListener("keydown", steer);
    window.addEventListener("keyup", steer);
    window.addEventListener("blur", blur);
    import("./drive")
      .then(({ drive }) => {
        if (disposed) return;
        cleanup = drive(host, keys.current, colors, open, mode, foot);
        setStatus("");
      })
      .catch(() => {
        if (!disposed) setStatus("Select a destination to explore");
      });
    return () => {
      disposed = true;
      cleanup?.();
      window.removeEventListener("keydown", steer);
      window.removeEventListener("keyup", steer);
      window.removeEventListener("blur", blur);
    };
  }, [city]);
  return (
    <Feed.Provider value={cards}>
      {!city && (
        <main className="landing">
          <PortfolioView github={false} open={open} close={enterCity} />
        </main>
      )}
      <main
        role={city ? "main" : "presentation"}
        className={city ? "city" : "city behind"}
        data-motion={motion ? "on" : "off"}
      >
        <header className="hud">
          <button className="identity" onClick={() => open(9)}>
            <img className="portrait" src="/shaam.webp" alt="" />
            <span>
              {profile.name}
              <small>UBC · Statistics + Management</small>
            </span>
          </button>
          <div className="quick">
            {["Portfolio", "Projects", "About", "Community", "Contact"].map(
              (l, i) => (
                <button key={l} onClick={() => open(i ? i + 7 : 12)}>
                  {l}
                </button>
              ),
            )}
            <button onClick={() => open(tour)}>Recruiter mode</button>
            <button onClick={() => open(timeline)}>Timeline</button>
            <button onClick={() => open(arcade)}>Arcade</button>
            <details className="cityMenu">
              <summary>Menu</summary>
              <div>
                {[
                  ["Recruiter mode", tour],
                  ["Timeline", timeline],
                  ["Arcade", arcade],
                  ["Projects", 8],
                  ["Community", 10],
                  ["Contact", 11],
                ].map(([text, i]) => (
                  <button
                    key={text}
                    onClick={(e) => {
                      e.currentTarget.closest("details")!.open = false;
                      open(Number(i));
                    }}
                  >
                    {text}
                  </button>
                ))}
                <a href="/resume.pdf">Resumé ↗</a>
              </div>
            </details>
            <a href="/resume.pdf">Resumé ↗</a>
          </div>
        </header>
        <div className="dash">
          {follow && (
            <button onClick={toggleWalk} title="F">
              {walking ? "Return to car" : "Get out · F"}
            </button>
          )}
          <button
            onClick={() => {
              mode.current = !mode.current;
              setFollow(mode.current);
              stage.current?.focus();
            }}
          >
            {follow ? "⊞ City map" : "◎ Street view"}
          </button>
          {follow && (
            <button onClick={() => setMotion(!motion)}>
              {motion ? "Pause" : "Play"}
            </button>
          )}
          <span>{visited.length} / 4 explored</span>
        </div>
        <div
          ref={stage}
          className={"stage " + (status ? "offline" : "")}
          tabIndex={0}
          role="group"
          aria-label="City. 1 Work, 2 GitHub, 3 Coursework, 4 Cricket. M switches map and street, F toggles walking. Move with WASD or arrows. Escape returns."
        >
          {follow && !status && (
            <div className="roadSteps">
              {["Left", "Up", "Down", "Right"].map((direction, i) => (
                <button
                  key={direction}
                  aria-label={
                    [
                      "Step left",
                      "Advance along street",
                      "Move back",
                      "Step right",
                    ][i]
                  }
                  onPointerDown={(e) => {
                    pressStart.current = performance.now();
                    e.currentTarget.setPointerCapture(e.pointerId);
                    keys.current.add(direction);
                  }}
                  onLostPointerCapture={() => keys.current.delete(direction)}
                  onClick={(e) => {
                    keys.current.delete(direction);
                    if (
                      !e.detail ||
                      performance.now() - pressStart.current < 220
                    )
                      stage.current?.dispatchEvent(
                        new CustomEvent("streetstep", { detail: direction }),
                      );
                  }}
                >
                  {["‹", "⌃", "⌄", "›"][i]}
                </button>
              ))}
            </div>
          )}
          {status && <p>{status}</p>}
          {!status && follow && (
            <button
              className="radar"
              aria-label="Expand city map"
              onClick={() => {
                mode.current = false;
                setFollow(false);
              }}
            >
              <svg viewBox="0 0 200 88">
                <path d="M0 44H200" stroke="#a9a396" strokeDasharray="6 4" />
                {labels.map(
                  (l, i) =>
                    destinations.includes(i) && (
                      <g
                        key={l}
                        transform={`translate(${(i % 4) * 50 + 3} ${i < 4 ? 5 : 59})`}
                      >
                        <rect width="44" height="24" rx="3" fill={colors[i]} />
                        <text
                          x="22"
                          y="16"
                          textAnchor="middle"
                          fill="#222"
                          fontSize="10"
                        >
                          {
                            [
                              "Work",
                              "GitHub",
                              "OCR",
                              "Bike",
                              "CNN",
                              "BOLT",
                              "UBC",
                              "Cricket",
                            ][i]
                          }
                        </text>
                      </g>
                    ),
                )}
                <rect
                  className="park"
                  x="-5"
                  y="-3"
                  width="10"
                  height="6"
                  fill="#d46837"
                />
                <circle
                  className="you"
                  r="5"
                  stroke="#fff"
                  strokeWidth="2"
                  fill="#156956"
                />
              </svg>
            </button>
          )}
          {labels.map(
            (l, i) =>
              destinations.includes(i) && (
                <button
                  className="marker"
                  key={l}
                  style={{ color: colors[i] }}
                  onClick={() => open(i)}
                >
                  {visited.includes(i) ? "✓" : "◆"} {l}
                </button>
              ),
          )}
        </div>
        <div className="dock">
          {!follow && (
            <span>1 Work · 2 GitHub · 3 UBC · 4 Cricket · M Street view</span>
          )}
          {follow && (
            <span>
              {walking
                ? "Walk to a door · Drag to look"
                : "Tap to move · Hold to drive · WASD"}
            </span>
          )}
        </div>
        <dialog
          className={
            selected !== null && selected < 8 && !reading
              ? "suite"
              : selected === 8 || selected === 12
                ? "portfolio-dialog"
                : selected !== null && selected >= 13 && selected < tour
                  ? "showcase"
                  : ""
          }
          aria-label={
            selected !== null
              ? features[selected - tour] ||
                exhibits[selected - 13]?.name ||
                labels[selected] ||
                ["Projects", "About", "Community", "Contact", "Portfolio"][
                  selected - 8
                ]
              : "City"
          }
          ref={dialog}
          onClose={(event) => {
            if (!event.currentTarget.open) select(null);
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          {selected !== null && (
            <div>
              <button
                className="close"
                aria-label="Close"
                onClick={() => dialog.current?.close()}
              >
                ×
              </button>
              {selected < 8 && !reading ? (
                <Room
                  exit={() => dialog.current?.close()}
                  key={selected}
                  id={selected}
                  name={labels[selected]}
                  color={colors[selected]}
                  open={open}
                  read={() => (selected === 1 ? open(8) : read(true))}
                />
              ) : selected === tour ? (
                <Recruiter open={open} />
              ) : selected === timeline ? (
                <Timeline open={open} />
              ) : selected === arcade ? (
                <Arcade />
              ) : selected >= 13 ? (
                <Gallery
                  key={selected}
                  index={selected - 13}
                  open={(i) => {
                    open(i, i < 6);
                  }}
                />
              ) : selected === 12 || selected === 8 ? (
                <PortfolioView
                  key={selected}
                  github={selected === 8}
                  open={(id, story) => {
                    open(id, story);
                  }}
                  close={() => {
                    dialog.current?.close();
                    enterCity();
                  }}
                />
              ) : selected >= 8 ? (
                panels[selected - 8]
              ) : entry ? (
                <>
                  <Study key={selected} id={selected} open={open} />
                  {entry.links.map((k) => (
                    <a className="link" key={k} href={projectUrl(k)}>
                      {k}
                      {k === "Synthetic-data-validation"
                        ? " (access required)"
                        : ""}{" "}
                      ↗
                    </a>
                  ))}
                </>
              ) : (
                <>
                  {selected === 6 ? (
                    <>
                      <h3>Honours & credentials</h3>
                      <Credentials />
                      <h2>Selected coursework</h2>
                      {tracks.map((track, i) => (
                        <section key={track.name}>
                          <h3>{track.name}</h3>
                          <Courses index={i} />
                        </section>
                      ))}
                    </>
                  ) : (
                    <>
                      <h3>{labels[selected]}</h3>
                      <p>{beyond[2][2]}</p>
                      <Scorecards />
                    </>
                  )}
                  {selected === 7 && (
                    <a href={profile.cricket}>BCMCL player profile ↗</a>
                  )}
                </>
              )}
              {city && selected < 8 && reading && (
                <button
                  className="link"
                  onClick={() =>
                    open(selected < 3 ? 0 : selected < 6 ? 1 : selected)
                  }
                >
                  ← Return to exhibits
                </button>
              )}
              {city && selected < 8 && reading && (
                <button
                  className="link"
                  onClick={() =>
                    open(
                      nextStop(selected < 3 ? 0 : selected < 6 ? 1 : selected),
                    )
                  }
                >
                  Next stop ·{" "}
                  {
                    labels[
                      nextStop(selected < 3 ? 0 : selected < 6 ? 1 : selected)
                    ]
                  }{" "}
                  →
                </button>
              )}
              {city &&
                selected !== 12 &&
                selected !== 8 &&
                (selected >= 8 || reading) && (
                  <button className="link" onClick={() => open(12)}>
                    Portfolio view →
                  </button>
                )}
              {selected !== 12 &&
                selected !== 8 &&
                (selected >= 8 || reading) && (
                  <button
                    className="btn primary"
                    onClick={() => dialog.current?.close()}
                  >
                    {city ? "Back to city" : "Back to portfolio"}
                  </button>
                )}
            </div>
          )}
        </dialog>
      </main>
    </Feed.Provider>
  );
}
