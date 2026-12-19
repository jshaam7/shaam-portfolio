"use client";
import { useEffect, useState } from "react";
import { work, projects, profile, beyond } from "../data/portfolio";
import "./stories.css";
export const tour = 20,
  timeline = 21,
  arcade = 22;
export const features = ["Recruiter mode", "Career timeline", "Signal Run"];
type Open = (id: number, story?: boolean) => void;
const entries = [...work, ...projects];
const studies = [
  {
    metric: "Entity matching",
    label: "AI for service planning",
    photo: "code",
    question: "Do two labels refer to the same service?",
    choices: ["Similar wording", "Different wording"],
    examples: [
      "“Permit application” and “Permit renewal” share a keyword but describe different tasks. A false match could hide a separate service.",
      "“Update mailing address” and “Change postal details” could describe the same task. An exact match would miss this pair.",
    ],
    why: "I fine-tuned language models for record matching and generated synthetic examples to test match quality. These pairs illustrate the problem using fictional labels.",
    result:
      "My assessment pipeline helped teams decide which applications to modernize, combine or retire.",
  },
  {
    metric: "80% less",
    label: "Manual survey review time",
    photo: "midterm",
    question: "What makes two surveys comparable?",
    choices: ["Match variables", "Validate synthetic data"],
    examples: [
      "Two surveys can ask about the same household expense in different words. I used sentence embeddings to find candidates and reranked them by meaning.",
      "A similar average can hide a different relationship between spending and life satisfaction. I compared regression coefficients, confidence intervals and weighted analyses in Shiny.",
    ],
    why: "I separated the question of which variables correspond from whether the synthetic data preserved the relationships under study.",
    result:
      "I analyzed 1.3M household records. Automating variable matching cut manual review time by 80%.",
  },
  {
    metric: "200+ pages",
    label: "Mortgage document length",
    photo: "documents",
    question: "Where can extraction fail?",
    choices: ["Scanned text", "Field context"],
    examples: [
      "On a scan, retrieval depends on text quality. I compared PaddleOCR, EasyOCR and Tesseract and preprocessed images to improve recognition.",
      "A long application can contain many dates. I built a retrieval-augmented pipeline to bring relevant passages into context before extracting structured fields.",
    ],
    why: "Separating text recognition from retrieval helps identify whether a missing field came from the scan or the search.",
    result:
      "PaddleOCR gave the most complete extraction in my comparison. The pipeline turned long documents into structured fields.",
  },
  {
    metric: "800K+ trips",
    label: "Standardized in R",
    photo: "tableau",
    question: "Which rider would you design for?",
    choices: ["Casual rider", "Member"],
    examples: [
      "Casual rides often exceeded an hour. A weekend offer could appeal to riders who want longer, occasional trips.",
      "Members rode mainly on weekdays and averaged under 20 minutes. That pattern suggests frequent, shorter trips.",
    ],
    why: "I compared ride duration and day of week in Tableau. A single average across riders would blur those differences.",
    result:
      "I recommended weekend offers and flexible plans. A follow-up test could measure how many casual riders become members.",
  },
  {
    metric: "82%",
    label: "Held-out accuracy · 63 of 77",
    photo: "matrix",
    question: "Which mistakes does accuracy hide?",
    choices: ["Real images", "Altered images"],
    examples: [
      "37 of 43 real images were correctly classified. The model incorrectly flagged 6 as fake.",
      "26 of 34 altered images were detected. The model missed 8, a larger error share than for real images.",
    ],
    why: "I preprocessed images with OpenCV, then trained a CNN with max pooling and dropout. The confusion matrix shows how errors differ by class.",
    result:
      "The model classified 63 of 77 test images correctly. I’d prioritize missed alterations in the next evaluation.",
  },
  {
    metric: "Finalist",
    label: "BOLT Datathon",
    photo: "analysis",
    question: "How would you judge the outreach proposal?",
    choices: ["Audience", "Forecast"],
    examples: [
      "I compared sales, unit volume and profit across five age bands and 15 product categories to identify an audience for digital outreach.",
      "The proposal projected 60K → 120K impressions. To test it, I’d compare reach and purchases against a control audience.",
    ],
    why: "I used Python to analyze 16,000+ customer records and proposed influencer outreach and Instagram Shopping for ages 20–35.",
    result:
      "The proposal reached the datathon finals. The impression figures were projections.",
  },
];
export function Study({ id, open }: { id: number; open: Open }) {
  const [choice, pick] = useState(0);
  const s = studies[id];
  return (
    <section className="storyLab">
      <small>
        {entries[id].date} · {entries[id].org}
      </small>
      <h2>{entries[id].title}</h2>
      <div className="studyHero">
        <div>
          <strong>{s.metric}</strong>
          {s.label}
        </div>
        <img
          src={"/" + s.photo + ".webp"}
          alt={
            id === 4
              ? "Confusion matrix for 77 test images"
              : id === 3
                ? "Cyclistic dashboard"
                : ""
          }
        />
      </div>
      <p>{entries[id].tools}</p>
      <h3>{s.question}</h3>
      <div className="storyButtons">
        {s.choices.map((c, i) => (
          <button key={c} aria-pressed={choice === i} onClick={() => pick(i)}>
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="insight">
        {id === 4 && (
          <progress
            aria-label="Correct classifications"
            value={choice ? 26 : 37}
            max={choice ? 34 : 43}
          />
        )}
        {s.examples[choice]}
      </div>
      <small>My approach</small>
      <p>{s.why}</p>
      <small>Outcome</small>
      <p>{s.result}</p>
      <div className="storyButtons">
        {id === 1 && (
          <a href="https://www.youtube.com/watch?v=o6oWk0pg4yk">
            Watch DSSG talk ↗
          </a>
        )}
        {(id === 3 || id === 4) && (
          <button onClick={() => open(id + 10)}>
            Explore original {id === 3 ? "charts" : "plots"} ↗
          </button>
        )}
        <button onClick={() => open((id + 1) % 6, true)}>Next case →</button>
        <button onClick={() => open(timeline)}>Timeline</button>
      </div>
    </section>
  );
}
const chapters = [
  [
    "Summer 2027",
    "Data science & AI engineering",
    "I study Statistics and Management at UBC and am seeking a May–August co-op. I’m based in Vancouver.",
    "shaam",
    timeline,
  ],
  [
    "Applied AI",
    "Matching records across services",
    "I fine-tuned language models for entity matching and built a synthetic data pipeline to evaluate them.",
    "code",
    0,
  ],
  [
    "Research",
    "80% less manual review",
    "I automated survey matching at UBC and used Shiny to check whether synthetic data preserved statistical relationships.",
    "midterm",
    1,
  ],
  [
    "Product strategy",
    "800K+ bike trips",
    "I found different usage patterns for casual riders and members and recommended weekend offers and flexible plans.",
    "tableau",
    3,
  ],
  [
    "Leadership",
    "150+ club members",
    "I lead the UBC Data Science Club and led five residence advisors supporting over 200 residents.",
    "totem",
    10,
  ],
  [
    "Contact",
    "Let’s talk about your team",
    "I’m available May–August 2027 for data science, machine learning and AI engineering roles.",
    "shaam",
    11,
  ],
] as const;
export function Recruiter({ open }: { open: Open }) {
  const [time, set] = useState(0),
    [playing, play] = useState(false);
  const index = Math.min(5, Math.floor(time / 10)),
    [tag, title, body, photo, target] = chapters[index];
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) set((t) => Math.min(60, t + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    if (time === 60) play(false);
  }, [time]);
  function jump(i: number) {
    play(false);
    set(i * 10);
  }
  return (
    <section className="storyLab">
      <small>Recruiter mode · 60 seconds</small>
      <h2>Shaam Purushothaman Jayakumaran</h2>
      <div className="storyButtons">
        {chapters.map(([name], i) => (
          <button
            key={name}
            onClick={() => jump(i)}
            aria-label={name}
            aria-pressed={index === i}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <progress value={time} max={60} aria-label="Tour progress" />
      <div className="studyHero">
        <div>
          {tag}
          <strong>{title}</strong>
        </div>
        <img key={photo} src={"/" + photo + ".webp"} alt="" />
      </div>
      <p aria-live="polite">{body}</p>
      <div className="storyButtons">
        <button
          aria-pressed="true"
          onClick={() => {
            if (time === 60) set(0);
            play(!playing);
          }}
        >
          {playing
            ? "Pause"
            : time === 60
              ? "Replay"
              : time
                ? "Resume"
                : "Start tour"}
        </button>
        <button disabled={!index} onClick={() => jump(index - 1)}>
          Previous
        </button>
        {index < 5 && <button onClick={() => jump(index + 1)}>Next →</button>}
        <button onClick={() => open(target, target < 6)}>
          {index === 0
            ? "Timeline"
            : index === 4
              ? "Community"
              : index === 5
                ? "Contact"
                : "Explore case"}
        </button>
        <a href="/resume.pdf">Resumé ↗</a>
        <a href={"mailto:" + profile.email}>Email Shaam ↗</a>
      </div>
    </section>
  );
}
const order = [5, 4, 3, 2, 1, 0];
export function Timeline({ open }: { open: Open }) {
  const [selected, pick] = useState(0);
  return (
    <section className="storyLab">
      <small>Career timeline</small>
      <h2>From business analytics to applied AI</h2>
      <div className="storyButtons">
        {["All", "Projects", "Work", "Leadership"].map((l, i) => (
          <button aria-pressed={selected === i} key={l} onClick={() => pick(i)}>
            {l}
          </button>
        ))}
      </div>
      <div className="milestones">
        {selected === 3
          ? beyond.slice(0, 2).map(([title, org, text]) => (
              <button key={title} onClick={() => open(10)}>
                <small>{org}</small>
                <b>{title} ↗</b>
                {text}
              </button>
            ))
          : order
              .filter(
                (i) => selected === 0 || (selected === 2 ? i < 3 : i >= 3),
              )
              .map((i) => (
                <button key={i} onClick={() => open(i, true)}>
                  <small>{entries[i].date}</small>
                  <b>{entries[i].title} ↗</b>
                  {studies[i].metric} · {studies[i].label}
                </button>
              ))}
      </div>
      <div className="storyButtons">
        <button onClick={() => open(6, true)}>UBC coursework</button>
        <button onClick={() => open(tour)}>Recruiter mode</button>
        <button onClick={() => open(arcade)}>Play Signal Run</button>
      </div>
    </section>
  );
}

// Each five-by-five board starts at the top left and ends at the bottom right.
const boards = [
  { blocks: [2, 7, 11, 13, 18], samples: [4, 10, 22] },
  { blocks: [1, 6, 8, 13, 17, 18, 19], samples: [4, 12, 20] },
  { blocks: [5, 6, 8, 11, 18, 22], samples: [9, 15, 21] },
];
export function Arcade() {
  const [level, choose] = useState(0),
    [path, move] = useState([0]);
  const board = boards[level],
    pos = path[path.length - 1],
    count = board.samples.filter((n) => path.includes(n)).length;
  const won = pos === 24 && count === 3;
  const steps = [-5, -1, 5, 1];
  function step(d: number) {
    const n = pos + d;
    if (
      won ||
      n < 0 ||
      n > 24 ||
      board.blocks.includes(n) ||
      Math.abs((n % 5) - (pos % 5)) > 1
    )
      return;
    move([...path, n]);
  }
  return (
    <section className="storyLab">
      <small>Portfolio arcade · Original puzzle</small>
      <h2>Signal Run</h2>
      <p>
        Collect three gold diamonds, then reach the green exit in as few moves
        as possible. Tap a neighbouring tile or use the arrow keys inside the
        board.
      </p>
      <div className="storyButtons">
        {boards.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              choose(i);
              move([0]);
            }}
            aria-pressed={level === i}
          >
            Level {i + 1}
          </button>
        ))}
      </div>
      <div
        className="signal"
        tabIndex={0}
        role="group"
        aria-label="Signal Run board"
        onKeyDown={(e) => {
          const i = ["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].indexOf(
            e.key,
          );
          if (i >= 0) {
            e.preventDefault();
            step(steps[i]);
          }
        }}
      >
        {Array.from({ length: 25 }, (_, i) => {
          const type =
            i === pos
              ? "player"
              : board.blocks.includes(i)
                ? "wall"
                : i === 24
                  ? "exit"
                  : path.includes(i)
                    ? "trail"
                    : board.samples.includes(i)
                      ? "sample"
                      : "empty";
          return (
            <button
              key={i}
              tabIndex={-1}
              aria-label={
                type +
                " row " +
                (1 + Math.floor(i / 5)) +
                " column " +
                (1 + (i % 5))
              }
              data-tile={type}
              onClick={() => {
                if (steps.includes(i - pos)) step(i - pos);
              }}
            >
              {
                {
                  player: "◉",
                  wall: "",
                  exit: "↗",
                  sample: "◆",
                  trail: "·",
                  empty: "",
                }[type]
              }
            </button>
          );
        })}
      </div>
      <p role="status">
        {won
          ? "Route complete!"
          : pos === 24
            ? "Collect the remaining diamonds."
            : ""}{" "}
        {count}/3 diamonds · {path.length - 1} moves
      </p>
      <div className="storyButtons">
        <button onClick={() => move([0])}>Restart</button>
        <button
          disabled={path.length < 2}
          onClick={() => move(path.slice(0, -1))}
        >
          Undo
        </button>
        {won && (
          <button
            onClick={() => {
              choose((level + 1) % boards.length);
              move([0]);
            }}
          >
            {level === 2 ? "Play again" : "Next level →"}
          </button>
        )}
      </div>
    </section>
  );
}
