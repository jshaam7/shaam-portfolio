"use client";
import { useResultMotion } from "./use-result-motion";
import { imageTest, imageGroups } from "../data/classification";
import { useState } from "react";
import { beyond, projectUrl, repos } from "../data/portfolio";
import { HotelDemo } from "./repositories";

export function EvidenceGraphic({ id }: { id: number }) {
  return id === 4 ? (
    <div className="proof matrixProof">
      <span>Test images</span>
      <strong>
        {imageTest.correct} / {imageTest.total}
      </strong>
      <div aria-hidden="true">
        {Array.from({ length: imageTest.total }, (_, i) => (
          <i key={i} className={i < imageTest.correct ? "hit" : ""} />
        ))}
      </div>
      <span>Correct predictions</span>
    </div>
  ) : (
    <div className="proof boltProof">
      <span>BOLT Datathon</span>
      <strong>Finalist</strong>
      <span>15 product categories</span>
    </div>
  );
}

// Relative bar heights measured from the two published R plots, Sunday first.
// Each series pair shares a baseline and scale. These are not raw trip counts.
const ridePlots = [
  { casual: [43, 13, 17, 18, 17, 19, 31], member: [138, 252, 292, 279, 286, 263, 136] },
  { casual: [175, 164, 158, 155, 292, 211, 171], member: [34, 29, 27, 25, 25, 28, 34] },
];

export function RideChart({ index }: { index: number }) {
  const { casual, member } = ridePlots[index];
  const peak = Math.max(...casual, ...member);
  return (
    <a className="rideChart" href={index ? "/duration.webp" : "/rides.webp"}
       target="_blank" rel="noopener noreferrer"
       title="Relative heights from the original R plot. Open the labelled chart in a new tab.">
      <span className="rideKey">Casual <span>Member</span> · Relative {index ? "duration" : "trips"}</span>
      <span className="rideDays" aria-hidden="true">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
          <span key={day}>
            <i style={{ height: casual[i] / peak * 100 + "%" }} />
            <i style={{ height: member[i] / peak * 100 + "%" }} />
            <small>{day}</small>
          </span>
        ))}
      </span>
    </a>
  );
}

const comparisons = {
  bikes: ["Trip count", "Duration"],
  images: ["Real", "Edited"],
  bolt: ["Baseline", "Forecast"],
};
export function ProjectPreview({ id }: { id: string }) {
  const [index, select] = useState(0);
  const key = id === "bikes" || id === "images" ? id : "bolt";
  const { correct, total } = imageGroups[index];
  const baseline = 60000,
    target = 120000;
  const impressions = index ? target : baseline;
  const resultRef = useResultMotion(index);
  return (
    <div className="studyPreview">
      <div
        role="group"
        aria-label={
          key === "bikes"
            ? "Bike trips"
            : key === "images"
              ? "Test images"
              : "Campaign impressions"
        }
      >
        {comparisons[key].map((label, i) => (
          <button
            key={label}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={resultRef} aria-live="polite" className="previewReadout">
        {key === "bikes" ? (
          <>
            <RideChart index={index} />
            <span>
              {index
                ? "Casual rides lasted longer every day."
                : "Casual trips peaked on Sundays."}
            </span>
          </>
        ) : key === "images" ? (
          <>
            <strong>
              {imageTest.correct}/{imageTest.total} correct overall
            </strong>
            <div className="testCells" aria-hidden="true">
              {Array.from({ length: total }, (_, i) => (
                <i key={i} className={i < correct ? "" : "mistake"} />
              ))}
            </div>
            <span>
              {correct}/{total} {index ? "edits detected" : "real photos recognized"}
            </span>
          </>
        ) : (
          <>
            <strong>Datathon finalist</strong>
            <div className="reachTrack" aria-hidden="true">
              <div style={{ width: (impressions / target) * 100 + "%" }} />
            </div>
            <span>
              {index ? "Forecast" : "Baseline"} · {impressions.toLocaleString("en-CA")} impressions
            </span>
          </>
        )}
      </div>
    </div>
  );
}
export function PortfolioDecision() {
  const [risk, setRisk] = useState(false),
    [essential, setEssential] = useState(true);
  const advice = essential
    ? risk
      ? "Keep permits available while you fix the risk. Test a replacement with staff."
      : "Keep the tool and check again at renewal."
    : risk
      ? "Check migration costs and record retention rules before retiring the tool."
      : "Try moving both forms into one system. Test unusual cases first.";
  const resultRef = useResultMotion<HTMLParagraphElement>(advice);
  return (
    <section className="experiment">
      <small>Fictional scenario · Permit intake</small>
      <h3>Would you keep this application?</h3>
      <p>
        A small office handles permits. Another platform can collect the same
        fields.
      </p>
      <div className="decisions">
        {(
          [
            [risk, setRisk, "Technical risk", "Supported", "End of support"],
            [
              essential,
              setEssential,
              "Service dependency",
              "Alternative verified",
              "Only accessible option",
            ],
          ] as const
        ).map(([value, action, label, off, on]) => (
          <fieldset key={String(label)}>
            <legend>{String(label)}</legend>
            {[off, on].map((name, i) => (
              <button
                key={String(name)}
                aria-pressed={value === !!i}
                onClick={() => action(!!i)}
              >
                {String(name)}
              </button>
            ))}
          </fieldset>
        ))}
      </div>
      <p ref={resultRef} aria-live="polite">
        <b>My recommendation</b> · {advice}
      </p>
      <small>
        Illustrative reasoning only. No government records or scoring rules.
      </small>
    </section>
  );
}

const reference = [10, 20, 30, 40, 50];
const samples = [
  [11, 19, 30, 41, 49],
  [26, 28, 30, 32, 34],
];
const scaleMax = Math.max(...reference, ...samples.flat());
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const range = (xs: number[]) => Math.max(...xs) - Math.min(...xs);

export function SurveyPreview() {
  const [index, select] = useState(1);
  const sample = samples[index];
  const resultRef = useResultMotion(index);
  return (
    <section className="experiment samplePlot">
      <small>Illustrative data</small>
      <h3>What can an average hide?</h3>
      <div className="storyButtons" role="group" aria-label="Synthetic sample">
        {["Similar spread", "Narrow spread"].map((label, i) => (
          <button
            key={label}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={resultRef} aria-live="polite" aria-atomic="true">
        {[reference, sample].map((values, i) => (
          <div className="sampleRow" key={i}>
            <div>
              {i ? "Synthetic" : "Original"} <span>Mean {mean(values)}</span>
            </div>
            <div className="sampleBars">
              {values.map((value, j) => (
                <div key={j} style={{ height: (100 * value) / scaleMax + "%" }}>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p>
          Both averages are {mean(reference)}. The synthetic values span{" "}
          {range(sample)} points, compared with {range(reference)} in the
          original.
        </p>
      </div>
    </section>
  );
}

const people = [
  ["Avery", "Analytics", "SQL"],
  ["Sam", "Product", "Research"],
  ["Kai", "Engineering", "React"],
];
export function Directory() {
  const [query, set] = useState(""),
    [saved, save] = useState<string[]>([]),
    [only, toggle] = useState(false);
  const results = people.filter(
    (p) =>
      (!only || saved.includes(p[0])) &&
      p.join(" ").toLowerCase().includes(query.toLowerCase().trim()),
  );
  return (
    <section className="experiment directoryDemo">
      <small>Try the directory · Sample profiles</small>
      <input
        type="search"
        placeholder="Search by name, role or skill"
        aria-label="Search sample profiles"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <button aria-pressed={only} onClick={() => toggle(!only)}>
        Saved only ({saved.length})
      </button>
      {results.map(([name, role, skill]) => (
        <div className="personRow" key={name}>
          <span>
            <b>{name}</b> · {role} · {skill}
          </span>
          <button
            aria-label={
              saved.includes(name)
                ? `Remove ${name} from saved profiles`
                : `Save ${name}`
            }
            aria-pressed={saved.includes(name)}
            onClick={() =>
              save(
                saved.includes(name)
                  ? saved.filter((n) => n !== name)
                  : [...saved, name],
              )
            }
          >
            {saved.includes(name) ? "Saved ✓" : "Save"}
          </button>
        </div>
      ))}
      {!results.length && (
        <p>No profiles here yet. Change your search or saved filter.</p>
      )}
    </section>
  );
}
export function SoftwareCase({ id }: { id: number }) {
  if (id === 21)
    return (
      <section className="storyLab">
        <small>UBC Student Housing</small>
        <h2>Senior Residence Advisor</h2>
        <p>I led five advisors supporting more than 200 residents. During emergencies and conflicts, I helped the team coordinate a response and keep residents informed.</p>
        <a href="https://shcs.ubc.ca/about/" target="_blank" rel="noreferrer">UBC Student Housing</a>
      </section>
    );
  if (id === 24)
    return (
      <section className="storyLab">
        <small>Leadership · UBC Data Science Club</small>
        <h2>Leading a club of 150+ members</h2>
        <img width="110" src="/org/dsci.png" alt="UBC Data Science Club" />
        <p>{beyond[1][2]}</p>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.ubcdsci.com/"
          title="Opens in a new tab"
        >
          Visit the club
        </a>
      </section>
    );
  const event = id === 22,
    slug = event ? "totem-networking-night" : "hotel-guest-management-system";
  const [name, tools] = repos[slug];
  return (
    <section className="storyLab caseStudy">
      <small>{tools}</small>
      <h2>{name}</h2>
      <p className="outcome">
        {event
          ? "Totem Park attendees can search the guest list and save people to meet."
          : "Front desk staff can reopen bookings and see what changed between shifts."}
      </p>
      <p>
        {event
          ? "I built a dashboard where organizers can edit, approve or hide submitted profiles without writing code. Four tests check access permissions."
          : "I built ten front desk workflows in Java, including room availability and billing."}
      </p>
      <details className="caseNotes">
        <summary>{event ? "Try the directory" : "Watch the demo"}</summary>
        {event ? <Directory /> : <HotelDemo />}
      </details>
      <details className="caseNotes">
        <summary>Technical details</summary>
        <p>
          {event
            ? "Serverless APIs, persistent storage and HttpOnly session cookies"
            : "JSON serialization and event logging"}
        </p>
      </details>
      <div className="storyButtons">
        {event && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://ubcnetworking.netlify.app/"
            title="Opens in a new tab"
          >
            Visit Career Connections
          </a>
        )}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={projectUrl(slug)}
          title="Opens in a new tab"
        >
          View source
        </a>
      </div>
    </section>
  );
}
