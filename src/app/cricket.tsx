"use client";
import { useState } from "react";
export const records = [
  {
    name: "CricHeroes · 31*",
    summary: { Matches: 1, Runs: 31, Wickets: 0 },
    stats: {
      Batting: {
        "High score": "31*",
        Average: "31.00",
        "Strike rate": "172.22",
        Innings: 2,
        "Not out": 1,
        Fours: 2,
        Sixes: 2,
        "30s": 1,
        "50s": 0,
        "100s": 0,
        Ducks: 1,
        Losses: 1,
      },
      Bowling: {
        Best: "0/13",
        Economy: "10.80",
        "Dot balls": 13,
        Innings: 2,
        Overs: "5.0",
        Maidens: 0,
        "Runs conceded": 54,
        Wides: 2,
        "No balls": 5,
        "Fours conceded": 4,
        "Sixes conceded": 1,
        "3 wickets": 0,
        "5 wickets": 0,
        Average: "—",
        "Strike rate": "—",
      },
    },
    caption: "Shaam Purushothaman Jayakumaran",
    href: "https://cricheroes.com/player-profile/29277232/shaam-purushothaman-jayakumaran/stats",
  },
  {
    name: "CricHeroes · 104*",
    summary: { Matches: 37, Runs: 375, Wickets: 14 },
    stats: {
      Batting: {
        "High score": "104*",
        Average: "23.44",
        "Strike rate": "136.86",
        Innings: 25,
        "Not out": 9,
        Fours: 31,
        Sixes: 18,
        "30s": 1,
        "50s": 1,
        "100s": 1,
        Ducks: 0,
        Wins: 22,
        Losses: 15,
      },
      Bowling: {
        Best: "2/7",
        Economy: "8.55",
        "Dot balls": 108,
        Innings: 22,
        Overs: "31.2",
        Maidens: 0,
        "Runs conceded": 268,
        Wides: 44,
        "No balls": 11,
        "Fours conceded": 9,
        "Sixes conceded": 17,
        "3 wickets": 0,
        "5 wickets": 0,
        Average: "19.14",
        "Strike rate": "13.43",
      },
      Fielding: {
        Catches: 6,
        "Run outs": 2,
        Stumpings: 2,
        "Caught behind": 2,
        "Assisted run outs": 2,
        "Byes as keeper": 7,
      },
    },
    caption: "Shaam Purushothaman",
    href: "https://cricheroes.com/player-profile/20744017/shaam-purushothaman/stats",
  },
];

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
export function Scorecard({ index }: { index: number }) {
  const record = records[index];
  const [section, select] = useState("Batting");
  const categories = Object.entries(record.stats);
  return (
    <section className="innings" aria-label={record.name}>
      <Figures data={record.summary} />
      <div className="disciplines">
        {categories.map(([key]) => (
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
        {categories.map(
          ([key, data]) => section === key && <Figures key={key} data={data} />,
        )}
      </div>
      <small>
        {section === "Batting"
          ? "* Not out"
          : section === "Bowling" && !record.summary.Wickets
            ? "— No wickets taken"
            : "CricHeroes"}{" "}
        · Dec 2026
      </small>
    </section>
  );
}
export function Scorecards() {
  return (
    <div className="scorecards">
      {records.map((r, index) => (
        <section key={r.name}>
          <h3>{r.name}</h3>
          <Scorecard index={index} />
          <a href={r.href} target="_blank" rel="noreferrer">
            View CricHeroes profile ↗
          </a>
        </section>
      ))}
    </div>
  );
}
