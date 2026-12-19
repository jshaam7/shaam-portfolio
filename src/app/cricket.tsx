"use client";
import { useState } from "react";
import { profile } from "../data/portfolio";
import {
  combined,
  league,
  boundaries,
  battingRates,
  records,
  career as record,
} from "./career";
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
    },
  };
  const [metric, change] = useState("High score");
  const comparison = records
    .slice()
    .reverse()
    .map((r) => ({
      label: r.stats.Batting["High score"] + " profile",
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
      <Figures data={{ ...record.summary, Boundaries: b.Fours + b.Sixes }} />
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
          ? "Fielding covers the 104* profile only."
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

function League({ overall }: { overall: boolean }) {
  const [format, set] = useState(0);
  const splits = [
    {
      Runs: 124,
      "High score": 54,
      "Strike rate": "165.33",
      Fours: 8,
      Sixes: 11,
      Average: "31.00",
    },
    {
      Runs: 273,
      "High score": 54,
      "Strike rate": "107.48",
      Boundaries: 34,
      Sixes: 15,
      Fours: 19,
    },
    {
      Runs: 300,
      "High score": 37,
      "Strike rate": "77.72",
      Boundaries: 46,
      Sixes: 7,
      Fours: 39,
    },
  ];
  return (
    <section
      className="innings"
      aria-label={overall ? "Combined profile totals" : "BCMCL"}
    >
      <Figures
        data={
          overall
            ? { ...combined, Boundaries: boundaries.Fours + boundaries.Sixes }
            : { ...league, Boundaries: 80 }
        }
      />
      {overall ? (
        <>
          <p className="bestLine">104* · Unbeaten century on CricHeroes</p>
          <div>
            <Figures
              data={{
                "High score": "104*",
                ...boundaries,
                Hundreds: 1,
                Fifties: 2,
                "Boundary runs": boundaries.Fours * 4 + boundaries.Sixes * 6,
              }}
            />
          </div>
          <details>
            <summary>Combined batting rates</summary>
            <Figures data={battingRates} />
          </details>
          <small>
            Profile totals · Records may overlap. CricHeroes balls faced are
            inferred from strike rates.
          </small>
        </>
      ) : (
        <p className="bestLine">Meraloma · Top-order batter and all-rounder</p>
      )}
      <p className="bestLine">
        BCMCL ·{" "}
        {format === 0
          ? "Early Morning T20, 2026"
          : format === 1
            ? "All T20 matches"
            : "One-day matches"}
      </p>
      <div className="disciplines">
        {["Series highlight", "T20", "One-day"].map((label, i) => (
          <button
            key={label}
            aria-pressed={format === i}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Figures data={splits[format]} />
      </div>
      {format === 0 && (
        <small>124 runs from 75 balls · Included in T20 totals</small>
      )}
    </section>
  );
}
export function Scorecards() {
  const [source, choose] = useState(0);

  return (
    <div className="scorecards">
      <div className="disciplines" role="group" aria-label="Scorecard source">
        {["Combined", "BCMCL", "CricHeroes"].map((label, i) => (
          <button
            key={label}
            aria-pressed={source === i}
            onClick={() => choose(i)}
          >
            {label}
          </button>
        ))}
      </div>
      {source === 2 ? (
        <Scorecard />
      ) : (
        <League key={source} overall={source === 0} />
      )}
      <a href={profile.cricket} target="_blank" rel="noreferrer">
        BCMCL · League profile ↗
      </a>
      {records.map((r) => (
        <a key={r.href} href={r.href} target="_blank" rel="noreferrer">
          CricHeroes · {r.stats.Batting["High score"] + " profile"} ↗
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
