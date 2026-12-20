"use client";
import { useState } from "react";
import { beyond, projectUrl, repos } from "../data/portfolio";
import { HotelDemo } from "./repositories";

export function EvidenceGraphic({ id }: { id: number }) {
  return id === 4 ? (
    <div className="proof matrixProof">
      <span>Held-out test</span>
      <strong>63 / 77</strong>
      <div aria-hidden="true">
        {Array.from({ length: 77 }, (_, i) => (
          <i key={i} className={i < 63 ? "hit" : ""} />
        ))}
      </div>
      <span>Correct predictions</span>
    </div>
  ) : (
    <div className="proof boltProof">
      <span>BOLT · Datathon</span>
      <strong>Finalist</strong>
      <svg viewBox="0 0 180 60" aria-hidden="true">
        {Array.from({ length: 75 }, (_, i) => (
          <rect
            key={i}
            x={(i % 15) * 12}
            y={Math.floor(i / 15) * 12}
            width="9"
            height="9"
            rx="2"
            fill="currentColor"
            opacity={i % 2 ? 0.85 : 0.45}
          />
        ))}
      </svg>
      <span>5 age bands × 15 categories</span>
    </div>
  );
}

export function PortfolioDecision() {
  const [risk, setRisk] = useState(false),
    [essential, setEssential] = useState(true);
  const advice = essential
    ? risk
      ? "Remediate the risk while keeping intake available. Test a replacement with staff before migrating."
      : "Keep the tool. Confirm the service owner and review the dependency at the next renewal."
    : risk
      ? "Review for retirement. Confirm records retention and migration costs before switching off access."
      : "Explore consolidation. Compare workflow exceptions with the alternative and test the handoff.";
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
      <p aria-live="polite">
        <b>My recommendation</b> · {advice}
      </p>
      <small>
        Illustrative reasoning only. No government records or scoring rules.
      </small>
    </section>
  );
}

export function SurveyPreview() {
  const [different, set] = useState(false);
  return (
    <section className="experiment">
      <small>Illustrative data · Same mean, different spread</small>
      <h3>Would the synthetic sample pass?</h3>
      <div className="storyButtons">
        {["Matched spread", "Compressed spread"].map((l, i) => (
          <button
            key={l}
            aria-pressed={different === !!i}
            onClick={() => set(!!i)}
          >
            {l}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {[
          [10, 20, 30, 40, 50],
          different ? [26, 28, 30, 32, 34] : [11, 19, 30, 41, 49],
        ].map((values, i) => (
          <div className="miniSeries" key={i}>
            <b>{i ? "Synthetic" : "Reference"}</b>
            {values.map((n) => (
              <span key={n} style={{ height: 20 + n }}>
                {n}
              </span>
            ))}
          </div>
        ))}
        <p>
          Both means are 30.{" "}
          {different
            ? "The narrower sample hides variation, so I’d check uncertainty before trusting the result."
            : "The ranges are close. I’d next compare regression effects and confidence intervals."}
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
    <section className="experiment">
      <small>Interactive preview · Fictional profiles</small>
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
export function SoftwareCase({
  id,
  open,
}: {
  id: number;
  open: (i: number) => void;
}) {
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
          Visit the club ↗
        </a>
        <div className="storyButtons">
          <button onClick={() => open(21)}>Career timeline →</button>
        </div>
      </section>
    );
  const event = id === 22,
    slug = event ? "totem-networking-night" : "hotel-guest-management-system";
  const [name, tools] = repos[slug];
  return (
    <section className="storyLab">
      <h2>{name}</h2>
      <small>The challenge</small>
      <p>
        {event
          ? "Attendees need to find people quickly while organizers need control over profile changes."
          : "Reception staff need to pick up where the previous shift left off."}
      </p>
      <small>My contribution</small>
      <p>
        {event
          ? "I built registration, searchable profiles, bookmarks and an organizer dashboard."
          : "I built a Java desktop app for guest records, room availability and billing."}
      </p>
      <small>The decision</small>
      <p>
        {event
          ? "I separated attendee browsing from editing and protected organizer actions with signed sessions."
          : "I saved bookings between sessions and logged changes so staff could trace updates."}
      </p>
      <small>The outcome</small>
      <p>
        {event
          ? "Attendees can shortlist contacts. Four automated tests check authentication and access controls."
          : "The app covers ten front desk user stories and restores bookings when it reopens."}
      </p>
      <details className="caseNotes">
        <summary>Technical details</summary>
        <p>
          {tools} ·{" "}
          {event
            ? "Serverless APIs, persistent storage and HttpOnly session cookies"
            : "JSON serialization and event logging"}
        </p>
      </details>
      {event ? <Directory /> : <HotelDemo />}
      <div className="storyButtons">
        {event && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://ubcnetworking.netlify.app/"
            title="Opens in a new tab"
          >
            Visit Career Connections ↗
          </a>
        )}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={projectUrl(slug)}
          title="Opens in a new tab"
        >
          View source ↗
        </a>
      </div>
    </section>
  );
}
