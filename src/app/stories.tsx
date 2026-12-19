"use client";
import { useEffect, useState } from "react";
import { work, projects, profile, beyond, posts } from "../data/portfolio";
import { Organization } from "./identity";
import { tracks, Courses, Credentials } from "./coursework";
import "./stories.css";
export const tour = 20,
  timeline = 21;
export const features = ["Recruiter mode", "Career timeline"];
type Open = (id: number, story?: boolean) => void;
const entries = [...work, ...projects];
const studies = [
  {
    metric: "Application portfolio",
    label: "AI for public service planning",
    photo: "code",
    question: "What should happen to an existing application?",
    choices: ["Keep or improve", "Consolidate or retire"],
    examples: [
      "An application may still support an essential service. I look at what it does and where it falls short to help distinguish a system worth keeping from one that needs targeted fixes.",
      "Two applications can look similar and still meet different needs. Matching their records helps flag possible duplication for review before a team considers combining systems or retiring one.",
    ],
    why: "I use AI and data analysis to assess existing applications. I fine-tuned language models for record matching and used synthetic examples to evaluate them. I’m also researching how System 1 models could support this work.",
    result:
      "My assessment pipeline gives teams evidence to weigh which applications to keep, improve, consolidate or retire.",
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
        {id < 3 ? (
          <Organization index={id} />
        ) : (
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
        )}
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
        {id === 0 && (
          <a href="https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/ministries/citizens-services">
            Ministry website ↗
          </a>
        )}
        {id === 1 && (
          <a href="https://www.youtube.com/watch?v=o6oWk0pg4yk">
            Watch DSSG talk ↗
          </a>
        )}
        {id === 1 && <a href={posts[0].url}>DSSG reflection ↗</a>}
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
type Chapter = [string, string, string, string, string, number];
const introduction: Chapter = [
  "Profile",
  "Shaam Purushothaman Jayakumaran",
  "I study Statistics and Management at UBC. My favourite part of an analysis is turning it into something a team can use, whether that’s a tool, a test or a recommendation.",
  "Vancouver · May–Aug 2027",
  "shaam",
  9,
];
const research: Chapter = [
  "Research",
  "80% less manual review",
  "I analyzed 1.3M household records and automated survey matching with sentence embeddings. I built a Shiny app so researchers could check synthetic data themselves.",
  "R Shiny · Statistical validation",
  "fellows",
  1,
];
const leadership: Chapter = [
  "Leadership",
  "Five advisors, 200+ residents",
  "As a senior residence advisor, I coordinated emergency response and helped resolve conflicts. I learned to listen first, then give my team clear directions under pressure.",
  "Team leadership · Conflict resolution",
  "totem",
  timeline,
];
const closing: Chapter = [
  "Collaboration",
  "Leading a club of 150+ members",
  "As UBC Data Science Club president, I bring students and partners together through workshops and conferences. That means aligning speakers, student needs and an $8K opening budget.",
  "Available for a Summer 2027 co-op",
  "org/dsci",
  11,
];
const technical: Chapter[] = [
  introduction,
  research,
  [
    "AI",
    "AI for application portfolio analysis",
    "I use AI to assess existing government applications. I fine-tuned language models to match records, tested them with synthetic data and am researching how System 1 models could help.",
    "BC Public Service · Model evaluation",
    "org/gov",
    0,
  ],
  [
    "Evaluation",
    "What 82% accuracy misses",
    "My image classifier identified 63 of 77 test images correctly. Inspecting the confusion matrix showed eight missed alterations, a clear priority for further testing.",
    "Python · TensorFlow · OpenCV",
    "matrix",
    4,
  ],
  leadership,
  closing,
];
const advisory: Chapter[] = [
  introduction,
  [
    "Product",
    "A weekend offer for casual riders",
    "I compared 800K+ trips. Members tended to take short weekday rides, while casual rides often lasted over an hour. I proposed flexible plans and would test conversion before scaling.",
    "Customer segmentation · Tableau",
    "tableau",
    3,
  ],
  [
    "Strategy",
    "A finalist proposal at BOLT",
    "I compared sales, volume and profit across five age bands and 15 product categories. I proposed a campaign for ages 20–35 and would measure purchases alongside reach.",
    "16,000+ records · Python",
    "analysis",
    5,
  ],
  [
    "Advisory",
    "Which applications should stay?",
    "I analyze the BC government’s application portfolio to help teams decide what to keep, improve, consolidate or retire. One question is whether similar applications actually serve the same need.",
    "BC Public Service · Decision support",
    "org/gov",
    0,
  ],
  leadership,
  closing,
];
export function Recruiter({ open }: { open: Open }) {
  const [track, choose] = useState(0),
    [time, set] = useState(0),
    [playing, play] = useState(false);
  const chapters = track ? advisory : technical;
  const index = Math.min(5, Math.floor(time / 10));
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
      <small>Recruiter mode · 60 seconds</small>
      <div className="storyButtons">
        {["Data & AI", "Product & consulting"].map((label, i) => (
          <button
            key={label}
            aria-pressed={track === i}
            onClick={() => {
              choose(i);
              jump(0);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="chapter" key={track + "-" + index}>
        {photo === "shaam" ? (
          <div className="profileFrame">
            <img
              src="/speaking.webp"
              alt="Shaam holding a microphone at UBC Library"
            />
          </div>
        ) : (
          <img
            src={"/" + photo + (photo.startsWith("org/") ? ".png" : ".webp")}
            alt=""
            className={
              ["org/gov", "matrix", "tableau", "org/dsci"].includes(photo)
                ? "fit"
                : ""
            }
          />
        )}
        <div aria-live="polite">
          <small>
            0{index + 1} / 06　{tag}
          </small>
          <h2>{title}</h2>
          <p>{body}</p>
          <b>{skills}</b>
          <button
            className="chapterLink"
            onClick={() => open(target, target < 7)}
          >
            {index === 0
              ? "About me"
              : index === 4
                ? "Career timeline"
                : index === 5
                  ? "Get in touch"
                  : "Explore case study"}{" "}
            →
          </button>
        </div>
      </div>
      <div className="reel">
        {chapters.map(([label], i) => (
          <button
            key={label}
            aria-label={label}
            aria-current={i === index ? "step" : undefined}
            onClick={() => jump(i)}
          >
            <i
              style={{
                width: Math.min(100, Math.max(0, (time - i * 10) * 10)) + "%",
              }}
            />
            {label}
          </button>
        ))}
      </div>
      <div className="storyButtons">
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
                ? "Resume"
                : "Start tour"}
        </button>
        <button
          aria-label="Previous chapter"
          disabled={!index}
          onClick={() => jump(index - 1)}
        >
          ←
        </button>
        <button
          aria-label="Next chapter"
          disabled={index === 5}
          onClick={() => jump(index + 1)}
        >
          →
        </button>
        <a href="/resume.pdf">Resumé ↗</a>
        <a href={"mailto:" + profile.email}>Email me ↗</a>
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
                    <b>{entries[i].title} ↗</b>
                    {studies[i].metric} · {studies[i].label}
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
