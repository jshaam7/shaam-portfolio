"use client";
import { useRef, useState, useEffect } from "react";
import { destinations, nextStop } from "./stops";
import { Feed, useFeed } from "./feed";
import PortfolioView from "./portfolio-view";
import Room from "./room";
import Gallery from "./gallery";
import { exhibits, work, projects, profile, beyond } from "../data/portfolio";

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
  "UBC Lecture Hall",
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
  const [follow, setFollow] = useState(true);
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
  const mode = useRef(true);
  const stage = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const keys = useRef(new Set<string>());
  const [selected, select] = useState<number | null>(null);
  const [motion, setMotion] = useState(false);
  useEffect(
    () => setMotion(!matchMedia("(prefers-reduced-motion: reduce)").matches),
    [],
  );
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
    function blur() {
      keys.current.clear();
    }
    const steer = (e: KeyboardEvent) => {
      if (dialog.current?.open || e.metaKey || e.ctrlKey || e.altKey) return;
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
        <div className="landing">
          <PortfolioView github={false} open={open} close={enterCity} />
        </div>
      )}
      <main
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
            {["Portfolio", "GitHub", "About", "Community", "Contact"].map(
              (l, i) => (
                <button key={l} onClick={() => open(i ? i + 7 : 12)}>
                  {l}
                </button>
              ),
            )}
            <a href="/resume.pdf">Resume ↗</a>
          </div>
        </header>
        <div className="dash">
          <button onClick={toggleWalk} title="F">
            {walking ? "Return to car" : "Get out · F"}
          </button>
          <button
            onClick={() => {
              mode.current = !mode.current;
              setFollow(mode.current);
              stage.current?.focus();
            }}
          >
            {follow ? "⊞ City map" : "◎ Street view"}
          </button>
          <button onClick={() => setMotion(!motion)}>
            {motion ? "Pause" : "Play"}
          </button>
          <span>{visited.length} / 4 explored</span>
        </div>
        <div
          ref={stage}
          className={"stage " + (status ? "offline" : "")}
          tabIndex={0}
          role="group"
          aria-label="Portfolio City. Drive with arrow keys or WASD, or choose a landmark."
        >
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
          {!status && (
            <div className="controls">
              <span>
                {walking
                  ? "Walk into a door · Drag to look"
                  : "Arrows to drive · F to walk"}
              </span>
              <div>
                {dirs.map((d, i) => (
                  <button
                    key={d}
                    aria-label={(walking ? "Walk " : "Drive ") + d}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      keys.current.add(d);
                    }}
                    onLostPointerCapture={() => keys.current.delete(d)}
                    onKeyDown={(e) => {
                      if ([" ", "Enter"].includes(e.key)) keys.current.add(d);
                    }}
                    onKeyUp={() => keys.current.delete(d)}
                    onBlur={() => keys.current.delete(d)}
                  >
                    {["←", "↑", "↓", "→"][i]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <dialog
          className={
            selected !== null && selected < 8 && !reading
              ? "suite"
              : selected === 8 || selected === 12
                ? "portfolio-dialog"
                : selected !== null && selected >= 13
                  ? "showcase"
                  : ""
          }
          aria-label={
            selected !== null
              ? exhibits[selected - 13]?.name ||
                labels[selected] ||
                [
                  "GitHub projects",
                  "About",
                  "Community",
                  "Contact",
                  "Portfolio",
                ][selected - 8]
              : "City"
          }
          ref={dialog}
          onClose={() => select(null)}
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
                  {selected < 3 &&
                    stops.slice(0, 3).map((e, i) => (
                      <button
                        className="link"
                        key={e.title}
                        onClick={() => {
                          open(i, true);
                        }}
                      >
                        {e.title} ↗
                      </button>
                    ))}
                  {selected < 3 && (
                    <button className="link" onClick={() => open(6, true)}>
                      {beyond[0][0]} ↗
                    </button>
                  )}
                  <small>{entry.date}</small>
                  <h3>{entry.title}</h3>
                  <b>{entry.org}</b>
                  {(selected === 3 || selected === 4) && (
                    <button
                      className="preview"
                      onClick={() => open(selected + 10)}
                    >
                      <img
                        alt=""
                        src={selected === 3 ? "/tableau.webp" : "/matrix.webp"}
                      />
                      Explore the original{" "}
                      {selected === 3
                        ? "dashboard & R charts"
                        : "model evaluation plots"}{" "}
                      →
                    </button>
                  )}
                  <p>{entry.intro}</p>
                  {entry.detail.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                  {entry.links.map((k) => (
                    <a className="link" key={k} href={profile.github + "/" + k}>
                      {k} ↗
                    </a>
                  ))}
                  <p>{entry.tools}</p>
                </>
              ) : (
                <>
                  <small>
                    {selected === 6
                      ? "Leadership · University of British Columbia"
                      : "Beyond work · Vancouver"}
                  </small>
                  <h3>{labels[selected]}</h3>
                  {beyond
                    .slice(selected === 6 ? 0 : 2, selected === 6 ? 2 : 3)
                    .map(([title, org, body]) => (
                      <div key={title}>
                        <b>
                          {title} · {org}
                        </b>
                        <p>{body}</p>
                      </div>
                    ))}
                  {selected === 7 && (
                    <a href={profile.cricket}>BCMCL player profile ↗</a>
                  )}
                  <button className="link" onClick={() => open(10)}>
                    Explore community photos ↗
                  </button>
                </>
              )}
              {selected < 8 && reading && (
                <button
                  className="link"
                  onClick={() =>
                    open(selected < 3 ? 0 : selected < 6 ? 1 : selected)
                  }
                >
                  ← Return to exhibits
                </button>
              )}
              {selected < 8 && reading && (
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
              {selected !== 12 &&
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
