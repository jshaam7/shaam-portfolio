"use client";
import { imageGroups, imageTest } from "../data/classification";
import { useEffect, useState, useRef } from "react";
import { dssg, work, projects, beyond, posts } from "../data/portfolio";
import { Organization } from "./identity";
import { GoogleCertificate, tracks, Courses, Credentials } from "./coursework";
import "./stories.css";
import { EvidenceGraphic, PortfolioDecision, SurveyPreview } from "./evidence";
export const tour = 20,
  timeline = 21;
export const features = ["Recruiter mode", "Career timeline"];
type Open = (id: number, story?: boolean) => void;
const entries = [...work, ...projects];
const studies = [
  {
    why: "I cleaned application records, compared keywords and grouped descriptions by meaning. Owners could check each match against the original records.",
    result:
      "I helped BC teams weigh the cost of replacing software against the risk of disrupting public services.",
  },
  {
    choices: ["Survey questions", "Synthetic data"],
    examples: [
      "I used sentence embeddings to find survey questions that asked the same thing in different words.",
      "Two datasets can have the same average spending but tell different stories about spending and life satisfaction.",
    ],
    why: "I compared regression estimates, confidence intervals and weighted results to see whether the findings held up.",
    result: "My matching tool cut manual survey review time by 80%.",
  },
  {
    choices: ["Scanned text", "Field context"],
    examples: [
      "I cleaned up scans before testing PaddleOCR, EasyOCR and Tesseract.",
      "A mortgage file can contain dozens of dates. My tool finds the relevant passage before choosing a date.",
    ],
    why: "I checked the scanned text first, then the search results. That helped me trace missing fields to the right step.",
    result:
      "I built a tool that pulls key fields from mortgage files over 200 pages long.",
  },
  {
    choices: ["Casual rider", "Member"],
    examples: [
      "Casual rides often lasted over an hour.",
      "Members rode mostly on weekdays and averaged under 20 minutes per trip.",
    ],
    why: "I cleaned the trip records in R and used Tableau to compare ride length by day and membership type.",
    result:
      "I proposed a weekend plan for casual riders, who took longer trips than members.",
  },
  {
    choices: ["Real images", "Altered images"],
    examples: [
      `${imageGroups[0].correct} of ${imageGroups[0].total} real images were correctly classified. The model flagged the rest as altered.`,
      `The model detected ${imageGroups[1].correct} of ${imageGroups[1].total} altered images.`,
    ],
    why: "I prepared images in OpenCV and trained a convolutional neural network with max pooling and dropout.",
    result: `My model correctly classified ${imageTest.correct} of ${imageTest.total} test images.`,
  },
  {
    choices: ["Audience", "Forecast"],
    examples: [
      "I compared sales, units sold and profit across five age groups to choose an audience.",
      "I projected a rise from 60,000 to 120,000 impressions. I’d test purchases against a control group.",
    ],
    why: "I used Python to compare 15 product categories and proposed Instagram Shopping and influencer partnerships.",
    result:
      "My campaign proposal for shoppers aged 20–35 reached the BOLT finals.",
  },
];
const contributions = [
  "I built a workbook that lets teams check whether two apps do the same job.",
  "I analyzed 1.3 million household records and built an app to check whether synthetic data changed the findings.",
  "Of the three tools I tested, PaddleOCR gave the most complete results from scans.",
  "I compared ride times across more than 800,000 trips.",
  "It missed eight altered images and flagged six real ones.",
  "I analyzed 16,000+ customer records to choose the audience.",
];
const demos = [
  "Try a sample decision",
  "Compare survey samples",
  "How I handled scans and dates",
  "Compare ride lengths",
  "Inspect classification errors",
  "Audience and forecast",
];
export function Study({ id, open }: { id: number; open: Open }) {
  const [choice, pick] = useState(0);
  const s = studies[id];
  return (
    <section className="storyLab caseStudy">
      <small>
        {id === 0 ? "BC Public Service" : entries[id].org} · {entries[id].date}
      </small>
      <h2>{entries[id].title}</h2>
      <p className="outcome">{s.result}</p>
      <p>{contributions[id]}</p>
      <details className="caseNotes">
        <summary>{demos[id]}</summary>
        {id === 0 ? (
          <PortfolioDecision />
        ) : (
          <>
            {" "}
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
        )}{" "}
        {id === 1 && <SurveyPreview />}
      </details>
      <details className="caseNotes">
        <summary>Technical details</summary>
        <p>{s.why}</p>
        <b>{entries[id].tools}</b>
      </details>
      <div className="storyButtons">
        {id === 3 && <GoogleCertificate />}
        {id === 0 && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/ministries/citizens-services"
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
  "80% less manual review",
  "I automated survey matching with embeddings and built a Shiny app to validate synthetic data.",
  "R Shiny · Statistical validation",
  "org/institute",
  1,
];
const leadership: Chapter = [
  "Leadership",
  "Five advisors, 200+ residents",
  "I led the residence team through emergencies and helped students resolve conflicts.",
  "Team leadership · Conflict resolution",
  "totem",
  timeline,
];
const club: Chapter = [
  "Collaboration",
  "Leading a club of 150+ members",
  "As UBC Data Science Club president, I bring students and industry speakers together for technical workshops.",
  "Available for a Summer 2027 co-op",
  "org/dsci",
  11,
];
const technical: Chapter[] = [
  [
    "AI",
    "Finding apps with similar roles",
    "I used Python to find apps with similar descriptions and asked owners to check the matches.",
    "BC government · Python · Text analysis",
    "org/gov",
    0,
  ],
  research,
  [
    "Evaluation",
    "What 82% accuracy misses",
    "The model missed eight altered images and flagged six real ones.",
    "Python · TensorFlow · OpenCV",
    "matrix",
    4,
  ],
  [
    "Extraction",
    "Finding fields in long documents",
    "I tested three OCR tools to extract fields from 200-page mortgage files at Outamation.",
    "OCR · Retrieval-augmented generation",
    "org/out",
    2,
  ],
  leadership,
  club,
];
const advisory: Chapter[] = [
  [
    "Advisory",
    "Which applications should stay?",
    "I helped BC teams compare migration costs with the impact of losing a service.",
    "BC government · Portfolio strategy",
    "org/gov",
    0,
  ],
  [
    "Research",
    "Can researchers trust the data?",
    "My Shiny app lets UBC researchers check whether synthetic data changes their findings.",
    "UBC Data Science Institute · Product design",
    "org/institute",
    1,
  ],

  [
    "Product",
    "A weekend offer for casual riders",
    "Casual riders took longer trips. I used 800,000+ rides to make the case for a flexible plan.",
    "Google Data Analytics Certificate · Tableau",
    "cyclistic",
    3,
  ],
  [
    "Strategy",
    "A finalist proposal at BOLT",
    "I compared profits across 15 product categories and recommended a campaign for shoppers aged 20–35.",
    "16,000+ records · Python",
    "analysis",
    5,
  ],
  leadership,
  club,
];
const software: Chapter[] = [
  [
    "Portfolio",
    "Tracing application data",
    "I linked each potential match to its source so BC teams could check the evidence.",
    "Python · Data quality · Traceability",
    "org/gov",
    0,
  ],
  [
    "Validation",
    "Comparing survey results",
    "I built a Shiny app to compare regression estimates from original and synthetic surveys.",
    "R Shiny · Statistical validation",
    "org/institute",
    1,
  ],
  technical[3],
  [
    "Platform",
    "Who can update a profile?",
    "I protected organizer edits with signed sessions and wrote four access tests for Career Connections.",
    "React · TypeScript · Netlify",
    "totem",
    22,
  ],
  [
    "Persistence",
    "Keeping bookings across shifts",
    "My Java app restores bookings after a restart and logs changes for the next shift.",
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
          Résumé ↓
        </a>
      </div>
    </section>
  );
}
const order = [5, 4, 3, 2, 1, 0];
const milestones = [
  [
    "Technology strategy",
    "I moved from comparing data to weighing the risks of changing services people depend on.",
  ],
  [
    "Research tools",
    "I turned statistical checks into an interface researchers could use on their own.",
  ],
  [
    "Document engineering",
    "I learned to trace extraction errors back to document layout and preprocessing.",
  ],
  [
    "Product analytics",
    "I connected riding habits to a membership offer and a way to test it.",
  ],
  [
    "Machine learning",
    "I learned how an accuracy score can hide the types of mistakes a model makes.",
  ],
  [
    "Business analysis",
    "A finalist pitch taught me to turn customer segments into a recommendation.",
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
