import { useResultMotion } from "./use-result-motion";
import { imageGroups } from "../data/classification";
import { useState } from "react";
import { Directory } from "./evidence";
import { HotelDemo } from "./repositories";

import { films, selectedFilm } from "./programme";
function Comparison({ id }: { id: number }) {
  const [second, choose] = useState(false);
  const options =
    id === 4
      ? ["Real images", "Altered images"]
      : id === 3
        ? ["Casual riders", "Members"]
        : ["Baseline", "Proposal"];
  const { correct, total } = imageGroups[Number(second)];
  const resultRef = useResultMotion(second);
  return (
    <>
      <h4>
        {id === 4
          ? "Which images fooled the classifier?"
          : id === 3
            ? "Who would use a weekend pass?"
            : "What would doubling impressions look like?"}
      </h4>
      <div className="switchDemo">
        {options.map((o, i) => (
          <button
            key={o}
            aria-pressed={second === !!i}
            onClick={() => choose(!!i)}
          >
            {o}
          </button>
        ))}
      </div>
      <div ref={resultRef} aria-live="polite" className="demoResult">
        {id === 4 ? (
          <>
            <strong>
              {correct} of {total} correct
            </strong>
            <div className="predictions" aria-hidden="true">
              {Array.from({ length: total }, (_, i) => (
                <i key={i} className={i < correct ? "correct" : ""} />
              ))}
            </div>
            {second
              ? "The model missed 8 altered images (false negatives). I’d review these first."
              : "The model flagged 6 real images as altered (false positives). Switch to altered images to compare the error rates."}
          </>
        ) : id === 3 ? (
          <>
            <strong>
              {second ? "Short weekday trips" : "Longer casual trips"}
            </strong>
            {second
              ? "Members averaged under 20 minutes per trip. A weekday plan fits their routine."
              : "Casual trips often lasted over an hour. I’d test a flexible weekend pass and track membership conversions."}
          </>
        ) : (
          <>
            <strong>
              {second
                ? "120K projected impressions"
                : "60K baseline impressions"}
            </strong>
            <meter
              aria-label="Impressions against proposed target"
              value={second ? 120 : 60}
              max="120"
            />
            {second
              ? "My proposal targeted ages 20–35 through creators and Instagram Shopping. I’d track purchases to test whether extra reach translates into sales."
              : "I compared sales, volume and profit across five age groups and 15 categories to pick an audience."}
          </>
        )}
      </div>
    </>
  );
}
export function Theatre({
  open,
}: {
  open: (id: number, story?: boolean) => void;
}) {
  const [index, pick] = useState(selectedFilm);
  const [, id] = films[index];
  return (
    <section className="showcase">
      <label>
        Choose a demo
        <select
          value={index}
          onChange={(e) => {
            pick(Number(e.target.value));
            try {
              sessionStorage.setItem("project-demo", e.target.value);
            } catch {
              /* Storage is optional. */
            }
          }}
        >
          {films.map(([title], i) => (
            <option key={title} value={i}>
              {title}
            </option>
          ))}
        </select>
      </label>
      {id === 23 ? (
        <HotelDemo />
      ) : id === 22 ? (
        <Directory />
      ) : (
        <Comparison key={id} id={id} />
      )}
      <button className="link" onClick={() => open(id, true)}>
        Explore case study →
      </button>
    </section>
  );
}

const trials = [
  [
    "Which vector points along (1, 0)?",
    "(0, 1)",
    "(2, 0)",
    "The dot product is zero. These vectors are perpendicular.",
    "Both point right. Cosine similarity is 1 even though their lengths differ.",
  ],
  [
    "Test a parser with a missing date.",
    "Use today",
    "Flag the row",
    "A fabricated date changes the record. A test should catch that.",
    "The row stays traceable and the caller can decide how to handle it.",
  ],
  [
    "Allocate six hours. Task A earns 3 points per hour for up to two hours. B earns 2.",
    "All B",
    "2 A + 4 B",
    "12 points. Two hours of A would earn two more.",
    "14 points. Use the higher return first until it reaches its limit.",
  ],
  [
    "Which model generalizes better? Compare training and validation errors.",
    "A · 1% / 12%",
    "B · 5% / 7%",
    "A fits training data tightly but makes more mistakes on unseen examples.",
    "B has lower validation error. I’d confirm the choice on a separate test set.",
  ],
  [
    "Ice cream sales rise with beach visits. What else should we check?",
    "Temperature",
    "Receipt ID",
    "Hot days could drive both outcomes. Compare days with similar temperatures.",
    "An identifier alone does little to explain why both outcomes rise.",
  ],
  [
    "How does sample size affect uncertainty?",
    "25 responses",
    "400 responses",
    "At a 50% response proportion, the standard error is 10 percentage points for independent observations.",
    "The standard error falls to 2.5 percentage points. Sixteen times the sample size cuts it by a factor of four at the same 50% proportion.",
  ],
  [
    "Test a weekend membership offer. What would you measure?",
    "Clicks",
    "Paid sign-ups",
    "Clicks indicate interest, but visitors may leave before purchasing.",
    "Compare conversion rates against a randomized group that sees the usual offer.",
  ],
  [
    "Who should evaluate a new campus service?",
    "Current users",
    "Campus sample",
    "Current users can describe friction, but you miss people who never signed up.",
    "Include users and non-users to capture barriers to adoption.",
  ],
  [
    "Choose the opening for a decision memo.",
    "We ran a survey.",
    "Pilot the service.",
    "The method is useful context. Lead with the action you want approved.",
    "Follow the recommendation with evidence, costs and a clear success measure.",
  ],
];
export function Exercise({ course }: { course: number }) {
  const [choice, pick] = useState<number | null>(null);
  const trial = trials[course];
  const resultRef = useResultMotion(choice);
  return (
    <section className="exercise">
      <small>Try it · Illustrative example</small>
      <p>{trial[0]}</p>
      <div className="switchDemo">
        {trial.slice(1, 3).map((label, i) => (
          <button
            key={label}
            aria-pressed={choice === i}
            onClick={() => pick(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={resultRef} aria-live="polite">
        {choice !== null && <p>{trial[choice + 3]}</p>}
      </div>
    </section>
  );
}
