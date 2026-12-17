"use client";
import { useState } from "react";
import { profile, repos } from "../data/portfolio";
export default function Repositories() {
  const [query, set] = useState("");
  const results = Object.entries(repos).filter(([slug, fields]) =>
    [slug, ...fields]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section>
      <h3>Public repositories</h3>
      <input
        type="search"
        style={{ padding: 12, width: "100%", fontSize: 16, borderRadius: 8 }}
        aria-label="Search repositories"
        placeholder="Search names, topics or tools"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <p aria-live="polite">
        {results.length} of {Object.keys(repos).length} repositories
      </p>
      <div className="repo-grid">
        {results.map(([slug, [title, tech, description]]) => (
          <a
            className="row"
            key={slug}
            href={profile.github + "/" + slug}
            target="_blank"
            rel="noreferrer"
          >
            <b>{title}</b>
            <span>{slug} ↗</span>
            <span>
              {tech} · {description}
            </span>
          </a>
        ))}
      </div>
      <a href={profile.github + "?tab=repositories"} className="link">
        View on GitHub ↗
      </a>
    </section>
  );
}
