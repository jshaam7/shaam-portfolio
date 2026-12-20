"use client";
import { useEffect, useState } from "react";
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
    metric: "Application portfolio",
    label: "BC Public Service · Business value assessment",
    photo: "code",
    question: "What would you check before recommending a change?",
    choices: ["Similar applications", "Few users", "Aging technology"],
    examples: [
      "Two tools have similar descriptions. I’d ask their owners to compare the tasks people complete in each. If one handles an exception the other can’t, a merger needs a plan for that gap.",
      "A small team may run a critical service. I’d verify the usage period and ask what stops working if the tool disappears. Missing activity data leaves that question open.",
      "An older application can still deliver considerable value. I’d weigh the risk of keeping it against migration costs, dependencies and the disruption a replacement could cause.",
    ],
    why: "I standardized portfolio records and traced fields back to their sources. In reproducible notebooks, I compared keyword and semantic similarity and grouped related capabilities. Gaps in descriptions made some matches hard to interpret, so I turned them into questions for application owners.",
    result:
      "I helped draft a business value assessment framework. It separates technical risk from service value and highlights the evidence teams need before recommending a fix, consolidation or retirement.",
  },
  {
    metric: "80% less",
    label: "Manual survey review time",
    photo: "midterm",
    question: "Two checks for comparability",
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
    photo: "cyclistic",
    question: "Compare riding habits",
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
    question: "Inspect the classification errors",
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
    question: "Test the outreach proposal",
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
const challenges = [
  "Similar descriptions can hide critical differences between public services.",
  "Survey questions change across datasets, making household comparisons difficult.",
  "A single misread scan can hide a key field in a long mortgage application.",
  "Cyclistic needed a reason for casual riders to switch to an annual plan.",
  "One accuracy score can hide how often a model flags genuine photos.",
  "A limited budget meant choosing a customer segment and a channel together.",
];
const contributions = [
  "I built a review workbook that lets application owners check potential overlaps against source records.",
  "I automated survey matching and built a Shiny app to compare original and synthetic data.",
  "I compared three OCR engines and built a pipeline to retrieve relevant passages and extract fields.",
  "I standardized more than 800,000 trips in R and compared member and casual rides in Tableau.",
  "I trained a convolutional network to distinguish authentic and manipulated images.",
  "I compared sales and profit across five age groups and 15 product categories.",
];
const decisions = [
  "Should two similar applications be combined, or do they serve different needs?",
  "Can researchers use synthetic data without changing their conclusions?",
  "Which extraction method handles long documents reliably?",
  "Which riders should Cyclistic target for membership?",
  "Which classification errors deserve a closer look?",
  "Where should the team invest its marketing budget?",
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
        ) : id === 5 ? (
          <EvidenceGraphic id={5} />
        ) : (
          <img
            src={"/" + s.photo + ".webp"}
            alt={
              id === 4
                ? "Confusion matrix for 77 test images"
                : id === 3
                  ? "Cyclistic Bike-Share"
                  : ""
            }
          />
        )}
      </div>
      <small>The challenge</small>
      <p>{challenges[id]}</p>
      <small>My contribution</small>
      <p>{contributions[id]}</p>
      <div className="caseDecision">
        <small>The decision</small>
        <h3>{decisions[id]}</h3>
      </div>
      {id === 0 ? (
        <PortfolioDecision />
      ) : (
        <>
          {" "}
          <h3>{s.question}</h3>
          <div className="storyButtons">
            {s.choices.map((c, i) => (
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
                value={choice ? 26 : 37}
                max={choice ? 34 : 43}
              />
            )}
            {s.examples[choice]}
          </div>
        </>
      )}{" "}
      {id === 1 && <SurveyPreview />}
      <small>The outcome</small>
      <p>{s.result}</p>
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
        <button onClick={() => open((id + 1) % 6, true)}>Next case →</button>
        <button onClick={() => open(timeline)}>Timeline</button>
      </div>
    </section>
  );
}
type Chapter = [string, string, string, string, string, number];
const research: Chapter = [
  "Research",
  "80% less manual review",
  "I analyzed 1.3M household records and automated survey matching with sentence embeddings. I built a Shiny app so researchers could check synthetic data themselves.",
  "R Shiny · Statistical validation",
  "org/institute",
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
const club: Chapter = [
  "Collaboration",
  "Leading a club of 150+ members",
  "As UBC Data Science Club president, I bring students and industry partners together for workshops and conferences. Let’s talk about what your team needs this summer.",
  "Available for a Summer 2027 co-op",
  "org/dsci",
  11,
];
const technical: Chapter[] = [
  [
    "AI",
    "I use AI to flag possible overlap.",
    "At the BC Public Service, I compared keyword and semantic matches across application records. I traced uncertain matches to gaps in the data and built a workbook for owners to check the evidence.",
    "BC government · Python · Text analysis",
    "org/gov",
    0,
  ],
  research,
  [
    "Evaluation",
    "What 82% accuracy misses",
    "My image classifier identified 63 of 77 test images correctly. Inspecting the confusion matrix showed eight missed alterations, a clear priority for further testing.",
    "Python · TensorFlow · OpenCV",
    "matrix",
    4,
  ],
  [
    "Extraction",
    "Finding fields in long documents",
    "At Outamation, I compared three OCR tools on mortgage documents over 200 pages long. I paired image preprocessing with retrieval so the pipeline could find and extract individual fields.",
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
    "I weigh service value against risk.",
    "At the BC Public Service, I helped design a framework for assessing application value. I separated technical risk from service impact so teams could weigh migration costs against what users might lose.",
    "BC government · Portfolio strategy",
    "org/gov",
    0,
  ],
  [
    "Research",
    "Giving researchers a way to check the data",
    "At UBC, I cut manual survey review time by 80%. I also built a Shiny app so researchers could check whether synthetic data preserved the relationships they cared about.",
    "UBC Data Science Institute · Product design",
    "org/institute",
    1,
  ],

  [
    "Product",
    "A weekend offer for casual riders",
    "I compared 800K+ trips. Members tended to take short weekday rides, while casual rides often lasted over an hour. I proposed flexible plans and would test conversion before scaling.",
    "Google Data Analytics Certificate · Tableau",
    "cyclistic",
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
  leadership,
  club,
];
const software: Chapter[] = [
  [
    "Portfolio",
    "I build systems people can audit.",
    "At the BC Public Service, I standardized application records and documented their sources. Reproducible notebooks surface possible overlaps for owners to verify before teams act.",
    "Python · Data quality · Traceability",
    "org/gov",
    0,
  ],
  [
    "Validation",
    "Make comparisons repeatable",
    "At UBC, I built a Shiny interface for comparing original and synthetic surveys. Researchers could check regression estimates, uncertainty and weighted results in one place.",
    "R Shiny · Statistical validation",
    "org/institute",
    1,
  ],
  technical[3],
  [
    "Platform",
    "Who can update a profile?",
    "I built Career Connections for Totem Park. Serverless APIs support registration and search. I added signed sessions for organizers and four automated security tests.",
    "React · TypeScript · Netlify",
    "totem",
    22,
  ],
  [
    "Persistence",
    "Restoring a front desk session",
    "I designed a Java application around ten reception workflows. JSON restores guest and room state after a restart, and event logs trace changes.",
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
      <small>Recruiter mode · 60 seconds</small>
      <div className="storyButtons">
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
      <div className="chapter" key={track + "-" + index}>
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
            0{index + 1} / 06　{tag}
          </small>
          <h2>{title}</h2>
          <p>
            {target === 11
              ? [
                  "As president of UBC’s Data Science Club, I connect 150+ members with industry speakers. I’d love to bring that same focus on clear communication to your next modelling or analytics project.",
                  "Leading UBC’s Data Science Club means balancing the needs of 150+ members and industry partners. I’d love to help your team weigh trade-offs and decide which problems to tackle first.",
                  "I bring students and industry partners together through UBC’s Data Science Club. I’d love to work with your team on reliable software that people can use and maintain.",
                ][track]
              : body}
          </p>
          <b>{skills}</b>
          <button
            className="chapterLink"
            onClick={() => open(target, target < 7)}
          >
            {target === timeline
              ? "Career timeline"
              : target === 11
                ? "Get in touch"
                : "Explore case study"}{" "}
            →
          </button>
        </div>
      </div>
      <label className="chapterPicker">
        <progress max={6} value={index + 1} aria-label="Tour progress" />
        <select
          aria-label="Jump to chapter"
          value={index}
          onChange={(e) => jump(Number(e.target.value))}
        >
          {chapters.map(([label], i) => (
            <option key={label} value={i}>
              {i + 1} / 6 · {label}
            </option>
          ))}
        </select>
      </label>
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
                ? "Play"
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
