"use client";
import { Feed } from "./feed";
import { useState, useContext } from "react";
import { profile } from "../data/portfolio";
export default function Repositories() {
  const [query, set] = useState("");
  const cards = useContext(Feed);
  const results = cards.filter(({ slug, title, tech, description }) =>
    [slug, title, tech, description]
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
        {results.length} of {cards.length} repositories
      </p>
      <div className="repo-grid">
        {results.map(({ slug, title, tech, description, image, updated }) => (
          <a
            className="row"
            key={slug}
            href={profile.github + "/" + slug}
            target="_blank"
            rel="noreferrer"
          >
            <Preview slug={slug} image={image} tech={tech} />
            <b>{title}</b>
            <span>{slug} ↗</span>
            <span>{description}</span>
            <small>
              {tech} {updated && " · " + updated.slice(0, 10)}
            </small>
          </a>
        ))}
      </div>
      <a href={profile.github + "?tab=repositories"} className="link">
        View on GitHub ↗
      </a>
    </section>
  );
}

const pictures: Record<string, string> = {
  "shaam-portfolio": "/city-preview.webp",
  "cyclistic-bike-share-analysis": "/tableau.webp",
  "deepfake-detection-cnn-model": "/matrix.webp",
  "hotel-guest-management-system": "/uml.webp",
};
function Preview({
  slug,
  image,
  tech,
}: {
  slug: string;
  image?: string;
  tech: string;
}) {
  const [failed, set] = useState("");
  const url = image && failed !== image ? image : pictures[slug];
  if (url && failed !== url)
    return (
      <img
        className="repo-art"
        src={url}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => set(url)}
      />
    );
  return (
    <div
      className="repo-art graphic"
      aria-hidden="true"
      style={{
        backgroundColor: ["#25423c", "#473b30", "#313d50", "#47373e"][
          slug.length % 4
        ],
      }}
    >
      {tech.split(" · ")[0] || "GitHub"}
    </div>
  );
}
