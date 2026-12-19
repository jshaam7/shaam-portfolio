"use client";
import { useState } from "react";
import { records, career as record } from "./career";
function Figures({ data }: { data: Record<string, number | string> }) {
  return (
    <dl>
      {Object.entries(data).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function Scorecard() {
  const [section, select] = useState("Batting");
  const { Batting: b, Bowling: w, Fielding: f } = record.stats;
  const categories = {
    Batting: {
      "High score": b["High score"],
      Average: b.Average,
      "Strike rate": b["Strike rate"],
      Fours: b.Fours,
      Sixes: b.Sixes,
      "Not out": b["Not out"],
      Innings: b.Innings,
      "Balls faced": b["Balls faced"],
      Hundreds: b["100s"],
    },
    Bowling: {
      Best: w.Best,
      Average: w.Average,
      "Strike rate": w["Strike rate"],
      Economy: w.Economy,
      Overs: w.Overs,
      "Dot balls": w["Dot balls"],
    },
    Fielding: {
      Catches: f.Catches,
      "Run outs": f["Run outs"],
      Stumpings: f.Stumpings,
      "Caught behind": f["Caught behind"],
      "Assisted run outs": f["Assisted run outs"],
      "Matches covered": 37,
    },
  };
  const [metric, change] = useState("High score");
  const comparison = records
    .slice()
    .reverse()
    .map((r) => ({
      label: r.summary.Matches === 1 ? "1 match" : "37 matches",
      value:
        metric === "High score"
          ? r.stats.Batting["High score"]
          : metric === "Strike rate"
            ? r.stats.Batting["Strike rate"]
            : r.stats.Batting.Fours + r.stats.Batting.Sixes,
    }));
  const max = Math.max(...comparison.map((c) => parseFloat(String(c.value))));
  return (
    <section className="innings" aria-label={record.name}>
      <Figures data={record.summary} />
      <div className="disciplines">
        {Object.keys(categories).map((key) => (
          <button
            key={key}
            aria-pressed={section === key}
            onClick={() => select(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="bestLine">
          {section === "Batting"
            ? "104* · Unbeaten century"
            : section === "Bowling"
              ? "2/7 · Best bowling figures"
              : "6 catches · 2 stumpings"}
        </p>
        {Object.entries(categories).map(
          ([key, data]) => section === key && <Figures key={key} data={data} />,
        )}
      </div>
      <small>
        {section === "Fielding"
          ? "Fielding covers the 37-match profile only."
          : section === "Batting"
            ? "* Not out · Balls faced inferred from profile strike rates."
            : "Six legal balls per over."}{" "}
        · Dec 2026
      </small>
      {section === "Batting" && (
        <div className="compare">
          <label>
            Compare profiles{" "}
            <select value={metric} onChange={(e) => change(e.target.value)}>
              {["High score", "Strike rate", "Boundaries"].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <div aria-live="polite">
            {comparison.map((c) => (
              <div key={c.label}>
                {c.label}
                <span>
                  <i
                    style={{
                      width: (100 * parseFloat(String(c.value))) / max + "%",
                    }}
                  />
                </span>
                <b>{c.value}</b>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export function Scorecards() {
  return (
    <div className="scorecards">
      <Scorecard />
      {records.map((r) => (
        <a key={r.href} href={r.href} target="_blank" rel="noreferrer">
          CricHeroes · {r.summary.Matches === 1 ? "1 match" : "37 matches"} ↗
        </a>
      ))}
      <a
        href="https://linktr.ee/Ubccricketclub"
        target="_blank"
        rel="noreferrer"
      >
        AMS Cricket Club ↗
      </a>
    </div>
  );
}
