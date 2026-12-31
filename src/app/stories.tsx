"use client";
import { useResultMotion } from "./use-result-motion";
import { imageGroups } from "../data/classification";
import { useEffect, useState, useRef } from "react";
import {
  bcMinistryUrl,
  dssg,
  dssgVideo,
  featuredProjects,
  work,
  projects,
  beyond,
  posts,
} from "../data/portfolio";
import { Organization } from "./identity";
import { GoogleCertificate } from "./coursework";
import "./stories.css";
import { RideChart, EvidenceGraphic, PortfolioDecision, SurveyPreview } from "./evidence";

export const tour = 20;
export const features = ["Recruiter mode", "Residence leadership"];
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
      "I ranked similar questions so researchers could review the closest matches first.",
      "Two samples can have identical averages even when their values vary widely.",
    ],
  },
  {
    choices: ["RAG extraction", "OCR benchmark"],
    examples: [
      "Built a LlamaIndex and PyMuPDF RAG pipeline extracting structured fields from 200+ page mortgage applications.",
      "Compared PaddleOCR, EasyOCR, and Tesseract on scanned mortgage pages; PaddleOCR produced the most complete text.",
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
      `${imageGroups[0].correct} of ${imageGroups[0].total} real images were correctly classified. The model flagged 6 as altered (false positives).`,
      `The model detected ${imageGroups[1].correct} of ${imageGroups[1].total} altered images and missed 8 (false negatives).`,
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

const decisions = [
  "Before merging applications with similar functions, service owners need to weigh migration costs against the risk of interrupting a service.",
  "Researchers can compare estimates and confidence intervals to decide when synthetic survey data is suitable for analysis.",
  "I compared how much text each tool captured before choosing an OCR step for field extraction.",
  "A weekend pass would let occasional riders try membership when they ride most often.",
  "Missed edits and false alarms carry different costs. I reported both so reviewers could judge when to check an image manually.",
  "A control group would show whether the proposed campaign increased purchases. More impressions alone would not answer that question.",
];

const demos = [
  "Try a sample decision",
  "Compare survey samples",
  "How I checked the scans",
  "Compare ride lengths",
  "Inspect classification errors",
  "Audience and forecast",
];

export function Study({ id, open }: { id: number; open: Open }) {
  const [choice, pick] = useState(0);
  const entry = entries[id];
  const featured = id < featuredProjects.length ? featuredProjects[id] : null;
  const s = studyDemos[id];

  const resultRef = useResultMotion(choice);
  return (
    <section className="storyLab caseStudy">
      <small>{featured ? entry.org : `${entry.org} · ${entry.date}`}</small>
      <h2>
        {featured
          ? [
              "Application review",
              "Survey matching",
              "Mortgage document extraction",
            ][id]
          : entry.title}
      </h2>

      <p className="outcome">{entry.result}</p>
      <p>{entry.built}</p>
      <h3 className="decisionHeading">Business decision</h3>
      <p>{decisions[id]}</p>
      <details className="caseNotes">
        <summary>Context and tools</summary>
        <p>{entry.problem}</p>
        {id === 0 && (
          <p>
            On 192 held-out synthetic record pairs, matching accuracy rose from
            71.9% to 100% after fine-tuning. All 1,000 synthetic records I
            generated passed five validation checks.
          </p>
        )}
        <p>{entry.tools}</p>
        {entry.access === "restricted" && (
          <small>Government code and data are private.</small>
        )}
      </details>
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
            <div ref={resultRef} aria-live="polite" className="insight">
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
            Ministry website
          </a>
        )}
        {id === 1 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={dssgVideo}
            title="Opens in a new tab"
          >
            Watch DSSG talk
          </a>
        )}
        {id === 1 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={dssg}
            title="Opens in a new tab"
          >
            UBC DSSG 2026
          </a>
        )}
        {id === 1 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={posts[0].url}
            title="Opens in a new tab"
          >
            DSSG reflection
          </a>
        )}
        {(id === 3 || id === 4) && (
          <button onClick={() => open(id + 10)}>
            Explore original {id === 3 ? "charts" : "plots"}
          </button>
        )}
      </div>
    </section>
  );
}

type Chapter = [string, string, string, string, string, number];

const leadership: Chapter = [
  "Leadership",
  "Five advisors, 200+ residents",
  "I led a residence team through emergencies and helped students resolve conflicts.",
  "UBC Student Housing",
  "totem",
  21,
];
const club: Chapter = [
  "Collaboration",
  "Leading a club of 150+ students",
  "I manage an $8,000 budget and bring industry speakers to UBC for hands-on workshops.",
  "UBC Data Science Club · Available May 2027",
  "org/dsci",
  11,
];
const technical: Chapter[] = [
  [
    "Applied AI",
    "Matching inconsistent records",
    "I improved matching accuracy from 71.9% to 100% on 192 held-out synthetic record pairs.",
    "BC Ministry of Citizens’ Services and Technology · Python · LoRA",
    "org/gov",
    0,
  ],
  [
    "Research",
    "Matching survey questions",
    "I matched survey questions by meaning and modeled spending and life satisfaction across 1.3 million household records.",
    "UBC Data Science Institute · R · LightGBM",
    "org/institute",
    1,
  ],
  [
    "Evaluation",
    "63 of 77 images classified correctly",
    "I reviewed 8 missed edits (false negatives) and 6 false alarms (false positives) to see where human review could help.",
    "TensorFlow · OpenCV",
    "matrix",
    4,
  ],
  [
    "Extraction",
    "Reading 200-page mortgage files",
    "I compared three tools for reading scans. PaddleOCR captured the most complete text.",
    "Outamation · OCR · Retrieval",
    "org/out",
    2,
  ],
  leadership,
  club,
];
const advisory: Chapter[] = [
  [
    "Portfolio strategy",
    "Which applications should stay?",
    "I helped BC teams review 2,112 applications, weighing migration costs against the risk of interrupting services.",
    "BC Ministry of Citizens’ Services and Technology",
    "org/gov",
    0,
  ],
  [
    "Research product",
    "Do the findings hold up?",
    "I built a Shiny app that lets researchers see whether synthetic survey data changes their conclusions.",
    "UBC Data Science Institute",
    "org/institute",
    1,
  ],
  [
    "Product analytics",
    "A weekend pass for casual riders",
    "Across 800,000+ trips, casual riders took longer rides. I proposed a pass tailored to their weekend use.",
    "Cyclistic · R · Tableau",
    "cyclistic",
    3,
  ],
  [
    "Strategy",
    "Choosing a retail audience",
    "I recommended shoppers aged 20–35 after comparing profit across 15 categories. I proposed a control group to measure conversion.",
    "BOLT Datathon · Finalist",
    "analysis",
    5,
  ],
  leadership,
  club,
];
const software: Chapter[] = [
  [
    "Data engineering",
    "Linking 2,112 applications",
    "I built a containerized pipeline that connects application records and makes possible duplicates easier to check.",
    "BC Government · PostgreSQL · Neo4j · Docker",
    "org/gov",
    0,
  ],
  [
    "Validation",
    "Repeatable survey checks",
    "I built one interface where researchers compare estimates and confidence intervals for original and synthetic data.",
    "UBC Data Science Institute · R Shiny",
    "org/institute",
    1,
  ],
  [
    "Document processing",
    "From a scan to a field",
    "I separated text recognition from search so I could trace a missing field back to the step that failed.",
    "Outamation · LlamaIndex · PyMuPDF",
    "org/out",
    2,
  ],
  [
    "Web application",
    "Career Connections",
    "Students can shortlist guests. Organizers can review, edit and publish submissions without a developer.",
    "React · TypeScript · Netlify",
    "totem",
    22,
  ],
  [
    "Persistence",
    "Keeping bookings across shifts",
    "My Java app saves bookings between shifts and records changes to guest records.",
    "Java · JSON",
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
      <small>{playing ? "Guided · 60 seconds" : "Self-paced"}</small>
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
        {target === 3 ? (
          <div className="tourChart"><RideChart index={0} /></div>
        ) : target === 22 ? (
          <img className="fit" src="/networking-preview.png" alt="Event website and organizer dashboard" />
        ) : target === 0 && track === 1 ? (
          <div className="proof"><span>Application review</span><strong>2,112</strong><span>Keep · Combine · Retire</span></div>
        ) : target === 1 && track === 0 ? (
          <div className="proof"><strong>80% less</strong><span>manual review time</span></div>
        ) : target === 4 || target === 5 ? (
          <EvidenceGraphic id={target} />
        ) : (
          <img
            src={photo === "hotel" ? "/booking.svg" : "/" + photo + (photo.startsWith("org/") ? ".png" : ".webp")}
            alt={
              photo === "hotel" ? "A saved hotel booking passes from day shift to night shift" : photo === "org/institute"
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
              ["matrix", "cyclistic", "hotel"].includes(photo)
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
            {target === 11
                ? "Get in touch"
                : "View details"}{" "}

          </button>
        </div>
      </div>
      <progress className="tourProgress" aria-label="Tour progress" max={chapters.length} value={index + 1} />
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
          title={playing ? "Pause and continue at your own pace" : "Play the guided tour, 10 seconds per slide"}
          onClick={() => {
            if (time === 60) set(0);
            play(!playing);
          }}
        >
          {playing ? "Pause" : time === 60 ? "Replay" : "Play tour"}
        </button>
        <a href="/resume.pdf" download title="Download Shaam’s résumé PDF">
          Résumé PDF
        </a>
      </div>
    </section>
  );
}
