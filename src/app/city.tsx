"use client";
import { useRef, useState, useEffect } from "react";
import { work, projects, profile } from "../data/portfolio";

const stops = [
  work[0],
  work[1],
  work[2],
  projects[0],
  projects[1],
  projects[2],
];
const labels = [
  "AI Lab",
  "Research",
  "Document AI",
  "Bike Share",
  "Deepfakes",
  "Datathon",
];
const colors = [
  "#47f6ff",
  "#a88aff",
  "#ff6eb7",
  "#6bf6a8",
  "#ffc35c",
  "#56baff",
];
const dirs = ["Left", "Up", "Down", "Right"];

export default function City() {
  const stage = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const keys = useRef(new Set<string>());
  const [selected, select] = useState<number | null>(null);
  const [visited, visit] = useState<number[]>([]);
  const [status, setStatus] = useState("Loading city…");
  const entry = selected === null ? null : stops[selected];
  function open(i: number) {
    keys.current.clear();
    select(i);
    visit((v) => (v.includes(i) ? v : [...v, i]));
    dialog.current?.showModal();
  }
  useEffect(() => {
    let disposed = false,
      cleanup: (() => void) | undefined;
    const host = stage.current!;
    function blur() {
      keys.current.clear();
    }
    window.addEventListener("blur", blur);
    import("./drive")
      .then(({ drive }) => {
        if (disposed) return;
        cleanup = drive(host, keys.current, colors, open);
        setStatus("");
      })
      .catch(() => {
        if (!disposed) setStatus("Select a destination to explore");
      });
    return () => {
      disposed = true;
      cleanup?.();
      window.removeEventListener("blur", blur);
    };
  }, []);
  return (
    <div className="city">
      <div className="dash">
        <b>✦ &nbsp; Portfolio City</b>
        <span>{visited.length} / 6 explored</span>
      </div>
      <div
        ref={stage}
        className={"stage " + (status ? "offline" : "")}
        tabIndex={0}
        role="group"
        aria-label="Portfolio City. Drive with arrow keys or WASD, or choose a landmark."
        onBlur={() => keys.current.clear()}
        onKeyDown={(e) => {
          const d =
            (
              { a: "Left", w: "Up", s: "Down", d: "Right" } as Record<
                string,
                string
              >
            )[e.key.toLowerCase()] || e.key.replace("Arrow", "");
          if (dirs.includes(d) && !e.metaKey && !e.ctrlKey) {
            e.preventDefault();
            keys.current.add(d);
          }
        }}
        onKeyUp={() => keys.current.clear()}
      >
        {status && <p>{status}</p>}
        {labels.map((l, i) => (
          <button
            className="marker"
            key={l}
            style={{ color: colors[i] }}
            onClick={() => open(i)}
          >
            {visited.includes(i) ? "✓" : "◆"} {l}
          </button>
        ))}
      </div>
      {!status && (
        <div className="controls">
          <span>
            Click the city to drive with WASD or arrows · Or select a sign
          </span>
          <div>
            {dirs.map((d, i) => (
              <button
                key={d}
                aria-label={"Drive " + d}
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
      <dialog
        ref={dialog}
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {entry && (
          <div>
            <button
              className="close"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
            <small>{entry.date}</small>
            <h3>{entry.title}</h3>
            <b>{entry.org}</b>
            <p>{entry.intro}</p>
            {entry.detail.map((t) => (
              <p key={t}>{t}</p>
            ))}
            {entry.links.map((k) => (
              <a className="link" key={k} href={profile.github + "/" + k}>
                {k} ↗
              </a>
            ))}
            <button
              className="btn primary"
              onClick={() => dialog.current?.close()}
            >
              Back to city
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
