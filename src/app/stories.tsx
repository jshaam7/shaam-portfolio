"use client";
import { imageGroups } from "../data/classification";
import { useEffect, useState, useRef } from "react";
import {
  bcMinistryUrl,
  dssg,
  work,
  projects,
  beyond,
  posts,
} from "../data/portfolio";
import { Organization } from "./identity";
import { GoogleCertificate, tracks, Courses, Credentials } from "./coursework";
import "./stories.css";
import { EvidenceGraphic, PortfolioDecision, SurveyPreview } from "./evidence";

export const tour = 20,
  timeline = 21;
export const features = ["Recruiter mode", "Career timeline"];
type Open = (id: number, story?: boolean) => void;
const entries = [...work, ...projects];

const studyDemos: {
  choices?: string[];
  examples?: string[];
}[] = [
  {},
  {
    choices: ["Survey matching", "Synthetic validation"],
    examples: [
      "Sentence-transformer embeddings plus reranking match survey questions across dictionaries, cutting manual review time by 80%.",
      "An R Shiny validation app compares statistical estimates and relationships across synthetic vs original data on 1.3M household records.",
    ],
  },
  {
    choices: ["RAG extraction", "OCR benchmark"],
    examples: [
      "Built a LlamaIndex and PyMuPDF RAG pipeline extracting structured fields from 200+ page mortgage applications.",
      "Compared PaddleOCR, EasyOCR, and Tesseract on scanned mortgage pages — PaddleOCR produced the most complete text.",
    ],
  },
  {
    choices: ["Casual rider", "Member"],
    examples: [
      "Casual rides often lasted over an hour and peaked on weekends.",
      "Annual members rode mainly on weekdays and averaged under 20 minutes per trip.",
    ],
  },
  {
    choices: ["Real images", "Altered images"],
    examples: [
      `${imageGroups[0].correct} of ${imageGroups[0].total} real images were correctly classified; 6 real images were flagged as altered.`,
      `The model detected ${imageGroups[1].correct} of ${imageGroups[1].total} altered images and missed 8 alterations.`,
    ],
  },
  {
    choices: ["Audience", "Forecast"],
    examples: [
      "Compared sales, units sold, and profit across five age groups and 15 product categories to target ages 20–35.",
      "Projected a rise from 60,000 to 120,000 impressions with a holdout control group plan to test conversions.",
    ],
  },
];

const demos = [
  "Try a sample decision",
  "Inspect matching & validation",
  "Compare RAG & OCR steps",
  "Compare ride lengths",
  "Inspect classification errors",
  "Audience and forecast",
];

export function Study({ id, open }: { id: number; open: Open }) {
  const [choice, pick] = useState(0);
  const entry = entries[id];
  const s = studyDemos[id];

  return (
    <section className="storyLab caseStudy">
      <small>
        {entry.org} · {entry.date}
      </small>
      <h2>{entry.title}</h2>

      <dl className="caseSummary modalSummary">
        <div>
          <dt>Problem</dt>
          <dd>{entry.problem}</dd>
        </div>
        <div>
          <dt>What I built</dt>
          <dd>{entry.built}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{entry.result}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{entry.tools}</dd>
        </div>
      </dl>

      {entry.access === "restricted" && (
        <p className="accessNote">
          <strong>Access restricted</strong> — internal government code and data
          cannot be published publicly.
        </p>
      )}
      {entry.access === "partial" && (
        <p className="accessNote">
          <strong>Partial access</strong> — NLP variable-matching code is public
          on GitHub; the DSSG lab validation repository requires access.
        </p>
      )}

      <details className="caseNotes">
        <summary>{demos[id]}</summary>
        {id === 0 ? (
          <PortfolioDecision />
        ) : (
          <>
            <div className="storyButtons" role="group" aria-label={demos[id]}>
              {s.choices?.map((c, i) => (
                <button
                  key={c}
                  aria-pressed={choice === i}
                  onClick={() => pick(i)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="insight">
              {id === 4 && (
                <progress
                  aria-label="Correct classifications"
                  value={imageGroups[choice].correct}
                  max={imageGroups[choice].total}
                />
              )}
              {s.examples?.[choice]}
            </div>
          </>
        )}
        {id === 1 && <SurveyPreview />}
      </details>

      <div className="storyButtons">
        {id === 3 && <GoogleCertificate />}
        {id === 0 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={bcMinistryUrl}
            title="Opens in a new tab"
          >
            Ministry website ↗
          </a>
        )}
        {id === 1 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.youtube.com/watch?v=o6oWk0pg4yk"
            title="Opens in a new tab"
          >
            Watch DSSG talk ↗
          </a>
        )}
        {id === 1 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={dssg}
            title="Opens in a new tab"
          >
            UBC DSSG 2026 ↗
          </a>
        )}
        {id === 1 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={posts[0].url}
            title="Opens in a new tab"
          >
            DSSG reflection ↗
          </a>
        )}
        {(id === 3 || id === 4) && (
          <button onClick={() => open(id + 10)}>
            Explore original {id === 3 ? "charts" : "plots"} ↗
          </button>
        )}
      </div>
    </section>
  );
}

type Chapter = [string, string, string, string, string, number];

const research: Chapter = [
  "Research",
  "80% less manual review across 1.3M records",
  "Modeled 1.3M household records in R (LightGBM + statistics), automated survey variable matching with sentence transformers and reranking, and shipped an R Shiny validation app.",
  "R · LightGBM · R Shiny · Sentence Transformers",
  "org/institute",
  1,
];

const leadership: Chapter = [
  "Leadership",
  "Team of 5 supporting 200+ residents",
  "As Senior Residence Advisor, I led five residence advisors through emergencies and student conflicts.",
  "Team leadership · Crisis response",
  "totem",
  timeline,
];

const club: Chapter = [
  "Collaboration",
  "150+ members & $8K club budget",
  "As President of the UBC Data Science Club, I organize technical workshops and connect students with industry speakers.",
  "Available for a May–Aug 2027 co-op",
  "org/dsci",
  11,
];

const technical: Chapter[] = [
  [
    "Applied AI",
    "71.9% → 100% entity resolution & 2,112 apps",
    "Built a Python/PostgreSQL/Neo4j/Docker assessment pipeline for 2,112 BC government apps and LoRA fine-tuned Qwen3.5-2B (71.9% → 100%) and a 27B model (99.48%) on NVIDIA DGX Spark.",
    "Python · LoRA · PostgreSQL · Neo4j · Docker",
    "org/gov",
    0,
  ],
  research,
  [
    "Extraction",
    "RAG & OCR over 200+ page mortgage files",
    "Built a LlamaIndex + PyMuPDF RAG pipeline at Extern / Outamation and compared PaddleOCR, EasyOCR, and Tesseract (PaddleOCR most complete).",
    "LlamaIndex · PyMuPDF · PaddleOCR · RAG",
    "org/out",
    2,
  ],
  [
    "Evaluation",
    "Auditing CNN errors (63 of 77 test images)",
    "Trained a TensorFlow/OpenCV CNN baseline and analyzed false negatives (8 missed edits) vs false positives (6 real photos flagged).",
    "Python · TensorFlow · OpenCV",
    "matrix",
    4,
  ],
  leadership,
  club,
];

const advisory: Chapter[] = [
  [
    "Portfolio strategy",
    "Evaluating 2,112 government applications",
    "Built a data and graph assessment pipeline helping BC Ministry of Citizens’ Services teams make modernization, consolidation, and retirement decisions.",
    "BC Ministry of Citizens’ Services · Strategy",
    "org/gov",
    0,
  ],
  [
    "Research product",
    "Can researchers trust synthetic survey data?",
    "Shipped an R Shiny validation app over 1.3M household records so researchers can check whether synthetic data preserves statistical findings.",
    "UBC Data Science Institute · R Shiny",
    "org/institute",
    1,
  ],
  [
    "Product analytics",
    "A weekend offer for casual riders",
    "Analyzed 800,000+ bike-share trips in R and Tableau to propose a flexible weekend plan for casual riders.",
    "R · Tableau · Google Data Analytics Certificate",
    "cyclistic",
    3,
  ],
  [
    "Strategy",
    "BOLT Datathon finalist proposal",
    "Compared profit across 15 product categories and 16,000+ customer records to recommend a targeted campaign for ages 20–35.",
    "16,000+ records · Python",
    "analysis",
    5,
  ],
  leadership,
  club,
];

const software: Chapter[] = [
  [
    "Pipelines & LLMs",
    "2,112 apps & 1,000 synthetic records",
    "Built a containerized Python, PostgreSQL, and Neo4j pipeline plus a synthetic generation pipeline (170 sources → 1,000 records, 5/5 validation checks).",
    "Python · PostgreSQL · Neo4j · Docker · LoRA",
    "org/gov",
    0,
  ],
  [
    "Validation",
    "R Shiny synthetic data evaluation app",
    "Built statistical validation workflows in R comparing synthetic vs original survey estimates across 1.3M records.",
    "R · LightGBM · R Shiny",
    "org/institute",
    1,
  ],
  technical[2],
  [
    "Web platform",
    "Career Connections event directory",
    "Built a searchable React and TypeScript directory with organizer controls and permission tests for Totem Park Networking Night.",
    "React · TypeScript · Netlify",
    "totem",
    22,
  ],
  [
    "Persistence",
    "Hotel guest management in Java",
    "Built a Java desktop app with JSON persistence and event logging across front-desk shifts.",
    "Java · Object-oriented design · JSON",
    "hotel",
    23,
  ],
  club,
];

export function Recruiter({
  open,
  initial,
  onChapter,
}: {
  open: Open;
  initial: { track: number; step: number };
  onChapter: (track: number, index: number) => void;
}) {
  const [track, choose] = useState(initial.track),
    [time, set] = useState(initial.step * 10),
    [playing, play] = useState(false);
  const swipe = useRef<[number, number] | null>(null);
  const chapters = [technical, advisory, software][track];
  const index = Math.min(5, Math.floor(time / 10));
  useEffect(() => {
    onChapter(track, index);
  }, [track, index]);
  const [tag, title, body, skills, photo, target] = chapters[index];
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
    <section className="storyLab brief">
      <small>60-second overview</small>
      <div
        className="tourTracks"
        role="group"
        aria-label="Choose a career path"
      >
        {[
          "Data & AI",
          "Product & consulting",
          "Software & data engineering",
        ].map((label, i) => (
          <button
            key={label}
            aria-label={label}
            aria-pressed={track === i}
            onClick={() => {
              choose(i);
              jump(0);
            }}
          >
            <span className="trackLong">{label}</span>
            <span className="trackShort">
              {["Data & AI", "Product & consulting", "Software"][i]}
            </span>
          </button>
        ))}
      </div>
      <div
        className="chapter"
        key={track + "-" + index}
        onTouchStart={(e) => {
          const t = e.touches[0];
          swipe.current =
            e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }}
        onTouchCancel={() => {
          swipe.current = null;
        }}
        onTouchEnd={(e) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const t = e.changedTouches[0],
            dx = t.clientX - start[0];
          if (
            Math.abs(dx) < 50 ||
            Math.abs(dx) < Math.abs(t.clientY - start[1]) * 1.5
          )
            return;
          const next = index - Math.sign(dx);
          if (next >= 0 && next < chapters.length) jump(next);
        }}
      >
        {target === 4 || target === 5 ? (
          <EvidenceGraphic id={target} />
        ) : (
          <img
            src={"/" + photo + (photo.startsWith("org/") ? ".png" : ".webp")}
            alt={
              photo === "org/institute"
                ? "UBC Data Science Institute"
                : photo === "org/out"
                  ? "Outamation"
                  : photo === "org/gov"
                    ? "Government of British Columbia"
                    : photo === "cyclistic"
                      ? "Cyclistic Bike-Share"
                      : ""
            }
            className={
              photo.startsWith("org/") ||
              ["matrix", "cyclistic"].includes(photo)
                ? "fit"
                : ""
            }
          />
        )}
        <div aria-live="polite">
          <small>
            {index + 1} of {chapters.length} · {tag}
          </small>
          <h2>{title}</h2>
          <p>{body}</p>
          <b>{skills}</b>
          <button
            className="chapterLink"
            onClick={() => open(target, target < 7)}
          >
            {target === timeline
              ? "Career timeline"
              : target === 11
                ? "Get in touch"
                : "View details"}{" "}
            →
          </button>
        </div>
      </div>
      <div className="tourControls">
        <button
          aria-label="Previous chapter"
          disabled={!index}
          onClick={() => jump(index - 1)}
        >
          ← Back
        </button>
        <button
          className="advance"
          aria-label="Next chapter"
          disabled={index === chapters.length - 1}
          onClick={() => jump(index + 1)}
        >
          Next →
        </button>
        <button
          className="playTour"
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
                ? "Play"
                : "Autoplay"}
        </button>
        <a
          href={
            [
              "/shaam-data-ai.pdf",
              "/shaam-consulting.pdf",
              "/shaam-software.pdf",
            ][track]
          }
          download
          title="Download this track’s résumé"
        >
          Track PDF ↓
        </a>
      </div>
    </section>
  );
}

const order = [5, 4, 3, 2, 1, 0];
const milestones = [
  [
    "Applied AI & ML engineering",
    "Evaluated 2,112 government applications and LoRA fine-tuned Qwen3.5-2B (71.9% → 100%) and a 27B model (99.48%) on NVIDIA DGX Spark.",
  ],
  [
    "Data science & statistical validation",
    "Modeled 1.3M household records in R, cut manual variable review time by 80%, and built an R Shiny synthetic data validation app.",
  ],
  [
    "Document AI & RAG engineering",
    "Built a LlamaIndex + PyMuPDF RAG pipeline over 200+ page mortgage files and benchmarked three OCR engines.",
  ],
  [
    "Product analytics",
    "Analyzed 800,000+ bike-share trips in R and Tableau to propose a flexible weekend membership plan.",
  ],
  [
    "Computer vision evaluation",
    "Audited false negatives and false positives on a TensorFlow/OpenCV CNN baseline (63 of 77 test images).",
  ],
  [
    "Business analytics",
    "Segmented 16,000+ retail customer records across 15 product categories for a BOLT Datathon finalist proposal.",
  ],
];

export function Timeline({ open }: { open: Open }) {
  const [selected, pick] = useState(0);
  return (
    <section className="storyLab">
      <small>Career timeline</small>
      <h2>From business analytics to applied AI</h2>
      <div className="storyButtons">
        {["Career", "Projects", "Work", "Leadership", "Coursework"].map(
          (l, i) => (
            <button
              aria-pressed={selected === i}
              key={l}
              onClick={() => pick(i)}
            >
              {l}
            </button>
          ),
        )}
      </div>
      {selected === 4 ? (
        <div className="studyTracks">
          <img src="/campus.webp" alt="UBC Vancouver clock tower" />
          <h3>Statistics & Management · UBC</h3>
          {tracks.map(({ name, caption }, i) => (
            <details key={name}>
              <summary>{name}</summary>
              <p>{caption}</p>
              <Courses index={i} />
            </details>
          ))}
          <Credentials />
        </div>
      ) : (
        <div className="milestones">
          {selected === 3
            ? beyond.slice(0, 2).map(([title, org, text], i) => (
                <article key={title}>
                  <Organization index={i + 3} />
                  <small>{org}</small>
                  <b>{title}</b>
                  {text}
                </article>
              ))
            : order
                .filter(
                  (i) => selected === 0 || (selected === 2 ? i < 3 : i >= 3),
                )
                .map((i) => (
                  <button key={i} onClick={() => open(i, true)}>
                    <small>{entries[i].date}</small>
                    <b>{milestones[i][0]} ↗</b>
                    {milestones[i][1]}
                    <small>{entries[i].title}</small>
                  </button>
                ))}
        </div>
      )}
      <div className="storyButtons">
        <button onClick={() => open(tour)}>Recruiter mode</button>
      </div>
    </section>
  );
}
