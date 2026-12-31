"use client";
import { Feed } from "./feed";
import { useRef, useState, useContext } from "react";
import {
  repos,
  profile,
  projects,
  featuredProjects,
  projectUrl,
} from "../data/portfolio";

function formatMonthYear(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export default function Repositories({ open }: { open: (id: number) => void }) {
  const [query, set] = useState("");
  const excluded = new Set<string>([
    "totem-networking-night",
    "flappy-bird-game",
    "citz-imb-ai",
    ...projects.flatMap((p) => p.links),
    ...featuredProjects.flatMap((p) => p.links),
  ]);

  const cards = useContext(Feed).filter(
    (c) => !excluded.has(c.slug.toLowerCase()),
  );

  const matches = cards.filter(({ slug, title, tech, description }) =>
    [slug, title, tech, description]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <section>
      {cards.length > 4 && (
        <>
          <input
            type="search"
            aria-label="Search other repositories"
            placeholder="Search other repositories by name, topic, or tool"
            value={query}
            onChange={(e) => set(e.target.value)}
          />
          <p aria-live="polite">
            {query &&
              (matches.length
                ? matches.length + (matches.length === 1 ? " match" : " matches")
                : "No matches. Try a repository name or tool.")}
          </p>
        </>
      )}

      {cards.length === 0 && (
        <p className="emptyState">
          No additional public repositories to display right now.
        </p>
      )}

      {matches.length > 0 && (
        <div className="repo-grid">
          {matches.map(
            ({ slug, title, tech, description, image, updated }) =>
              slug === "hotel-guest-management-system" ? (
                <article key={slug} className="row">
                  <HotelDemo />
                  <b>Hotel Guest Management</b>
                  <span>{repos[slug][2]}</span>
                  <button onClick={() => open(23)}>Explore the design</button>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={projectUrl(slug)}
                    title="Opens in a new tab"
                  >
                    View Java source
                  </a>
                  <small>{tech}</small>
                </article>
              ) : (
                <a
                  className="row"
                  key={slug}
                  href={projectUrl(slug)}
                  target="_blank"
                  rel="noreferrer"
                  title="Opens in a new tab"
                >
                  <Preview slug={slug} image={image} tech={tech} />
                  <b>{title}</b>
                  <span>{slug}</span>
                  <span>
                    {repos[slug as keyof typeof repos]?.[2] ?? description}
                  </span>
                  <small>
                    {tech}
                    {formatMonthYear(updated)
                      ? " · " + formatMonthYear(updated)
                      : ""}
                  </small>
                </a>
              ),
          )}
        </div>
      )}

      <a
        target="_blank"
        rel="noopener noreferrer"
        href={profile.github + "?tab=repositories"}
        className="link"
        title="Opens in a new tab"
      >
        View all repositories on GitHub
      </a>
    </section>
  );
}

const pictures: Record<string, string> = {
  "cyclistic-bike-share-analysis": "/cyclistic.webp",
  "deepfake-detection-cnn-model": "/matrix.webp",
  "totem-networking-night": "/totem.webp",
  "system-one-models-research": "/analysis.webp",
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
  if (slug === "flappy-bird-game")
    return (
      <div
        role="img"
        aria-label="Unity Flappy Bird sprite preview"
        className="repo-art flight"
      >
        <img src="/Bird.png" width="56" height="40" loading="lazy" alt="" />
      </div>
    );
  if (url && failed !== url)
    return (
      <img
        className="repo-art"
        src={url}
        width="320"
        height="180"
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => set(url)}
      />
    );
  return (
    <div
      className={`repo-art graphic tone-${slug.length % 4}`}
      aria-hidden="true"
    >
      {tech.split(" · ")[0] || "GitHub"}
    </div>
  );
}

export function HotelDemo() {
  const video = useRef<HTMLVideoElement>(null);
  return (
    <>
      <video
        ref={video}
        className="hotelDemo"
        aria-label="Hotel reception app walkthrough"
        src="/hotel-demo.mp4"
        controls
        playsInline
        preload="none"
        poster="/hotel.webp"
      >
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="/hotel-demo.mp4"
          title="Opens in a new tab"
        >
          Watch hotel demo
        </a>
      </video>
      <div className="chapters">
        {[
          ["Records", 18],
          ["Check-in", 29],
          ["Checkout", 74],
        ].map(([text, t]) => (
          <button
            key={text}
            onClick={() => {
              if (video.current) {
                video.current.currentTime = Number(t);
                void video.current.play().catch(() => {});
              }
            }}
          >
            {text} · {Math.floor(Number(t) / 60)}:
            {String(Number(t) % 60).padStart(2, "0")}
          </button>
        ))}
      </div>
    </>
  );
}
