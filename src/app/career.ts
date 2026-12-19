export const records = [
  {
    name: "CricHeroes · 31*",
    summary: { Runs: 31, Wickets: 0 },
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
    summary: { Runs: 375, Wickets: 14 },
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

const [a, b] = records;

const runs = a.summary.Runs + b.summary.Runs;
const wickets = a.summary.Wickets + b.summary.Wickets;
const [bat, other] = records.map((r) => r.stats.Batting);
const [bowl, second] = records.map((r) => r.stats.Bowling);
const innings = bat.Innings + other.Innings;
const unbeaten = bat["Not out"] + other["Not out"];
// Each rounded profile strike rate uniquely determines the integer balls faced.
const faced = records.reduce(
  (sum, r) =>
    sum +
    Math.round((r.summary.Runs * 100) / Number(r.stats.Batting["Strike rate"])),
  0,
);
const balls = records.reduce((sum, r) => {
  const [overs, extra] = r.stats.Bowling.Overs.split(".").map(Number);
  return sum + 6 * overs + extra;
}, 0);
const conceded = bowl["Runs conceded"] + second["Runs conceded"];
export const career = {
  name: "CricHeroes career",
  summary: { Runs: runs, Wickets: wickets },
  stats: {
    Batting: {
      "High score": other["High score"],
      Average: (runs / (innings - unbeaten)).toFixed(2),
      "Strike rate": ((100 * runs) / faced).toFixed(2),
      Innings: innings,
      "Not out": unbeaten,
      "Balls faced": faced,
      Fours: bat.Fours + other.Fours,
      Sixes: bat.Sixes + other.Sixes,
      "30s": bat["30s"] + other["30s"],
      "50s": bat["50s"] + other["50s"],
      "100s": bat["100s"] + other["100s"],
      Ducks: bat.Ducks + other.Ducks,
      Wins: other.Wins,
      Losses: bat.Losses + other.Losses,
    },
    Bowling: {
      Best: second.Best,
      Average: (conceded / wickets).toFixed(2),
      "Strike rate": (balls / wickets).toFixed(2),
      Economy: ((6 * conceded) / balls).toFixed(2),
      Overs: Math.floor(balls / 6) + "." + (balls % 6),
      "Runs conceded": conceded,
      Innings: bowl.Innings + second.Innings,
      "Dot balls": bowl["Dot balls"] + second["Dot balls"],
      Maidens: bowl.Maidens + second.Maidens,
      Wides: bowl.Wides + second.Wides,
      "No balls": bowl["No balls"] + second["No balls"],
      "Fours conceded": bowl["Fours conceded"] + second["Fours conceded"],
      "Sixes conceded": bowl["Sixes conceded"] + second["Sixes conceded"],
      "3 wickets": bowl["3 wickets"] + second["3 wickets"],
      "5 wickets": bowl["5 wickets"] + second["5 wickets"],
    },
    Fielding: b.stats.Fielding!,
  },
};

// BCMCL format totals include the individual series. Never add those twice.
export const league = {
  Runs: 300 + 273,
  Wickets: 10,
};
export const combined = {
  Runs: runs + league.Runs,
  Wickets: wickets + league.Wickets,
};
export const boundaries = {
  Fours: career.stats.Batting.Fours + 39 + 19,
  Sixes: career.stats.Batting.Sixes + 7 + 15,
};
export const battingRates = {
  Average: (combined.Runs / (innings - unbeaten + 28 + 22 - 2)).toFixed(2),
  "Strike rate": ((100 * combined.Runs) / (faced + 386 + 254)).toFixed(2),
  "Not out": unbeaten + 2,
};
