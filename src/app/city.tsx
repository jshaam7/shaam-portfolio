"use client";
import dynamic from "next/dynamic";
import { track } from "@vercel/analytics";
import { useRef, useState, useEffect } from "react";
import { destinations } from "./stops";
import { Scorecards } from "./cricket";
import { Feed, useFeed } from "./feed";
import { Credentials, Courses, tracks } from "./coursework";
import { parsePath, tabs, roomPath, pathFor, tourPath } from "./paths";
import { SoftwareCase } from "./evidence";

import PortfolioView from "./portfolio-view";
import {
  Study,
  Recruiter,
  Timeline,
  features,
  tour,
  timeline,
} from "./stories";
import { ThemeSwitch } from "./identity";
import {
  projectUrl,
  exhibits,
  work,
  projects,
  profile,
  beyond,
} from "../data/portfolio";

const Room = dynamic(() => import("./room"), { ssr: false });
const Gallery = dynamic(() => import("./gallery"), { ssr: false });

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
  "Projects",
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
  const [tab, setTab] = useState(0);
  const [resume, setResume] = useState({
    track: 0,
    step: 0,
    station: null as number | null,
    version: 0,
  });
  const [guide, guideTo] = useState(-1);
  const [info, showInfo] = useState<{
    id: number;
    near: boolean;
    distance: number;
    direction: string;
  } | null>(null);
  const [picker, showPicker] = useState(false);
  const activeRoute = useRef(-1);
  const scrollLock = useRef(0);
  function enterCity() {
    navigate("/city");
  }
  function directions(id: number) {
    activeRoute.current = id;
    guideTo(id);
    showPicker(false);
    mode.current = true;
    setFollow(true);
    stage.current?.dispatchEvent(new CustomEvent("navigate", { detail: id }));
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
  function sync() {
    const route = parsePath(),
      state = history.state?.folio || {};
    const inCity = route.city || !!state.city;
    setTab(
      state.tab ??
        (route.id === null
          ? route.tab
          : (route.id >= 3 && route.id < 6) ||
              route.id === 22 ||
              route.id === 23
            ? 2
            : 0),
    );
    setCity(inCity);
    if (!inCity) {
      mode.current = false;
      foot.current = false;
      setFollow(false);
      setWalking(false);
      activeRoute.current = -1;
      guideTo(-1);
      showInfo(null);
    }
    showPicker(false);
    keys.current.clear();
    read(route.room === undefined);
    select(route.id);
    setResume((prev) => ({ ...route, version: prev.version + 1 }));
    if (route.room !== undefined)
      visit((v) => (v.includes(route.room!) ? v : [...v, route.room!]));
    if (route.id === null) dialog.current?.close();
    else dialog.current?.showModal();
    requestAnimationFrame(() => {
      const panel = dialog.current;
      if (panel?.open) {
        panel.scrollTop = state.top || 0;
        if (route.room === undefined)
          panel
            .querySelector<HTMLElement>(".close")
            ?.focus({ preventScroll: true });
      }
      const list = document.querySelector<HTMLElement>(".landing .folio-body");
      if (list && !panel?.open) {
        const section = list.querySelector<HTMLElement>(
          `[data-section="${route.tab}"]`,
        );
        list.scrollTop = state.scroll ?? section?.offsetTop ?? 0;
      }
      if (state.focus != null) {
        const root = panel?.open ? panel : document.querySelector("main");
        root
          ?.querySelectorAll<HTMLElement>("button,a,summary")
          [state.focus]?.focus({ preventScroll: true });
      }
    });
  }
  function navigate(url: string, replace = false) {
    const panel = dialog.current;
    const root = panel?.open ? panel : document.querySelector("main");
    const focus = Array.from(
      root?.querySelectorAll("button,a,summary") || [],
    ).indexOf(document.activeElement!);
    const scroll = document.querySelector(".landing .folio-body")?.scrollTop;
    const existing = history.state?.folio || {};
    if (!replace)
      history.replaceState(
        {
          folio: {
            ...existing,
            scroll,
            top: panel?.scrollTop,
            focus,
            tab: existing.tab ?? parsePath().tab,
          },
        },
        "",
        location.href,
      );
    const page = tabs.includes(url) || url === "/city";
    const context = page
      ? {}
      : {
          back: !replace,
          fromTour: parsePath().id === tour,
          city: !!document.querySelector("main.city"),
          tab: existing.tab ?? parsePath().tab,
          scroll,
        };
    history[replace ? "replaceState" : "pushState"](
      { folio: context },
      "",
      url,
    );
    sync();
  }
  function open(i: number, story = false) {
    const targetPath = i === 12 ? tabs[0] : pathFor(i, story);
    try {
      track("portfolio_open", { path: targetPath });
    } catch {}
    navigate(targetPath);
  }
  function dismiss() {
    if (history.state?.folio?.back) history.back();
    else navigate(city ? "/city" : tabs[tab], true);
  }
  function chapter(track: number, step: number) {
    if (parsePath().id !== tour) return;
    history.replaceState(
      { folio: history.state?.folio },
      "",
      tourPath(track, step),
    );
  }
  function inspect(n: number | null) {
    const route = parsePath();
    if (route.room === undefined || route.station === n) return;
    if (n === null && history.state?.folio?.stationBack) {
      history.back();
      return;
    }
    const push = n !== null && route.station === null;
    history[push ? "pushState" : "replaceState"](
      {
        folio: {
          ...history.state?.folio,
          stationBack: push || history.state?.folio?.stationBack,
        },
      },
      "",
      roomPath(route.room, n),
    );
  }
  useEffect(() => {
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    let disposed = false,
      cleanup: (() => void) | undefined;
    if (!city) return;
    const host = stage.current!;
    const routeInfo = (e: Event) => showInfo((e as CustomEvent).detail);
    host.addEventListener("routeinfo", routeInfo);
    function blur() {
      keys.current.clear();
    }
    const steer = (e: KeyboardEvent) => {
      if (
        document.querySelector(".splash[open]") ||
        dialog.current?.open ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      )
        return;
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
        if (activeRoute.current !== -1)
          host.dispatchEvent(
            new CustomEvent("navigate", { detail: activeRoute.current }),
          );
      })
      .catch(() => {
        if (!disposed) setStatus("Select a destination to explore");
      });
    return () => {
      disposed = true;
      host.removeEventListener("routeinfo", routeInfo);
      cleanup?.();
      window.removeEventListener("keydown", steer);
      window.removeEventListener("keyup", steer);
      window.removeEventListener("blur", blur);
    };
  }, [city]);
  function scrollToSection(i: number) {
    const list = document.querySelector<HTMLElement>(".landing .folio-body");
    const section = list?.querySelector<HTMLElement>(`[data-section="${i}"]`);
    if (list && section) {
      setTab(i);
      history.pushState({ folio: { tab: i } }, "", tabs[i]);
      const targetTop =
        section.offsetParent === list
          ? section.offsetTop
          : Math.max(0, section.offsetTop - list.offsetTop);
      if (motion) {
        scrollLock.current = performance.now() + 700;
        list.addEventListener(
          "scrollend",
          () => {
            scrollLock.current = 0;
          },
          { once: true },
        );
      }
      list.scrollTo({
        top: targetTop,
        behavior: motion ? "smooth" : "auto",
      });
      return;
    }
    navigate(tabs[i]);
  }
  return (
    <Feed.Provider value={cards}>
      {!city && (
        <main className="landing">
          <PortfolioView
            tab={tab}
            about={panels[1]}
            contact={panels[3]}
            setTab={scrollToSection}
            onSection={(i) => {
              if (
                selected !== null ||
                i === tab ||
                performance.now() < scrollLock.current
              )
                return;
              setTab(i);
              history.replaceState({ folio: { tab: i } }, "", tabs[i]);
            }}
            open={open}
            close={enterCity}
          />
        </main>
      )}
      {city && (
        <main className="city" data-motion={motion ? "on" : "off"}>
        <header className="hud">
          <button
            aria-label="About Shaam"
            className="identity"
            onClick={() => open(9)}
          >
            <img className="portrait" src="/shaam.webp" alt="" />
            <span className="compactName">Shaam</span>
            <span className="fullName">
              {profile.name}
              <small>UBC · Statistics + Management</small>
            </span>
          </button>
          <div className="quick">
            <button onClick={() => open(12)}>Portfolio</button>
            <button onClick={() => open(8)}>Projects</button>
            <button onClick={() => open(tour)}>60-second tour</button>
            <ThemeSwitch />
            <details className="cityMenu">
              <summary>Menu</summary>
              <div>
                {[
                  ["60-second tour", tour],
                  ["Timeline", timeline],
                  ["About", 9],
                  ["Projects", 8],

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
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="/resume.pdf"
                  title="Opens in a new tab"
                >
                  Résumé ↗
                </a>
              </div>
            </details>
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
          aria-label="City. 1 Work, 2 Projects, 3 Coursework, 4 Cricket. M switches map and street, F toggles walking. Move with WASD or arrows. Escape returns."
        >
          {follow && !status && (
            <div className="roadSteps">
              {["Left", "Up", "Down", "Right"].map((direction, i) => (
                <button
                  key={direction}
                  aria-label={
                    [
                      walking ? "Step left" : "Steer left",
                      "Advance along street",
                      "Move back",
                      walking ? "Step right" : "Steer right",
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
                              "Projects",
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
        <nav
          className={"wayfinder " + (follow ? "street" : "map")}
          aria-label="Destinations"
        >
          {follow && (
            <div className="routeActions">
              <button
                aria-expanded={picker}
                onClick={() => showPicker(!picker)}
              >
                Destinations {picker ? "−" : "+"}
              </button>
              {info && (info.near || guide !== -1) && (
                <button onClick={() => open(info.id)}>
                  {info.near
                    ? "Enter "
                    : info.direction + " · " + info.distance + " units · "}
                  {labels[info.id]} ↗
                </button>
              )}
            </div>
          )}
          {!follow && (
            <button
              className="mapMenu"
              aria-expanded={picker}
              onClick={() => showPicker(!picker)}
            >
              Destinations {picker ? "−" : "+"}
            </button>
          )}
          {(!follow || picker) && (
            <div className={"destinations" + (picker ? " expanded" : "")}>
              {destinations.map((id, i) => (
                <div key={id}>
                  <button onClick={() => open(id)}>
                    <span>{visited.includes(id) ? "✓" : "0" + (i + 1)}</span>{" "}
                    {["Work", "Projects", "Coursework", "Cricket"][i]}
                  </button>
                  <button
                    aria-label={"Navigate to " + labels[id]}
                    title="Show route"
                    onClick={() => directions(id)}
                  >
                    ↝
                  </button>
                </div>
              ))}
              {follow && guide !== -1 && (
                <button onClick={() => directions(-1)}>Clear route</button>
              )}
            </div>
          )}
          {!follow && <small>Tap a destination to visit · ↝ Show route</small>}
        </nav>
        <div className="dock">
          {!follow && (
            <details>
              <summary>Keyboard shortcuts</summary>
              <span>
                1 Work · 2 Projects · 3 UBC · 4 Cricket · M Street view
              </span>
            </details>
          )}
          {follow && (
            <span>
              {walking
                ? "Walk to a door · Drag to look"
                : "Tap to move · Hold to drive · WASD"}
            </span>
          )}
        </div>
      </main>
      )}
      <dialog
          className={
            selected !== null && selected < 8 && !reading
              ? "suite"
              : selected === 8 || selected === 12
                ? "portfolio-dialog"
                : selected !== null && selected >= 13 && selected <= tour
                  ? "showcase"
                  : ""
          }
          aria-label={
            selected !== null
              ? ["Career Connections", "Hotel reception", "Leadership"][
                  selected - 22
                ] ||
                features[selected - tour] ||
                exhibits[selected - 13]?.name ||
                labels[selected] ||
                ["Projects", "About", "", "Contact", "Portfolio"][selected - 8]
              : "City"
          }
          ref={dialog}
          onCancel={(e) => {
            e.preventDefault();
            dismiss();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) dismiss();
          }}
        >
          {selected !== null && (
            <div>
              <div className="panelTools">
                <ThemeSwitch />
                <button className="close" aria-label="Close" onClick={dismiss}>
                  ×
                </button>
              </div>
              {selected < 8 && !reading ? (
                <Room
                  exit={() => navigate("/city", true)}
                  initialFocus={resume.station}
                  onFocusChange={inspect}
                  key={selected + "-" + resume.version}
                  id={selected}
                  name={labels[selected]}
                  color={colors[selected]}
                  open={open}
                  read={() => (selected === 1 ? open(8) : open(selected, true))}
                />
              ) : selected === tour ? (
                <Recruiter
                  key={resume.version}
                  open={open}
                  initial={resume}
                  onChapter={chapter}
                />
              ) : selected === timeline ? (
                <Timeline open={open} />
              ) : selected >= 22 ? (
                <SoftwareCase id={selected} open={open} />
              ) : selected >= 13 ? (
                <Gallery
                  key={selected}
                  index={selected - 13}
                  open={(i) => {
                    open(i, i < 6);
                  }}
                />
              ) : selected >= 8 ? (
                panels[selected - 8]
              ) : entry ? (
                <>
                  <Study key={selected} id={selected} open={open} />
                  {entry.links.map((k) => (
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                      key={k}
                      href={projectUrl(k)}
                      title="Opens in a new tab"
                    >
                      {k} ↗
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
                </>
              )}
              {history.state?.folio?.fromTour ? (
                <button className="link backAction" onClick={dismiss}>
                  ← Back to tour
                </button>
              ) : !city && selected !== tour ? (
                <button className="link backAction" onClick={dismiss}>
                  ← Back
                </button>
              ) : (
                city &&
                selected < 8 &&
                reading && (
                  <button
                    className="link"
                    onClick={() =>
                      open(selected < 3 ? 0 : selected < 6 ? 1 : selected)
                    }
                  >
                    ← Return to exhibits
                  </button>
                )
              )}
            </div>
          )}
        </dialog>
    </Feed.Provider>
  );
}
