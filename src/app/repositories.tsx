"use client";
import { Feed } from "./feed";
import { useRef, useState, useContext } from "react";
import { repos, profile, projects, projectUrl } from "../data/portfolio";
export default function Repositories({ open }: { open: (id: number) => void }) {
  const [query, set] = useState("");
  const cards = useContext(Feed).filter(
    (c) => !projects.some((p) => p.links.some((k) => k === c.slug)),
  );
  const results = cards.filter(({ slug, title, tech, description }) =>
    [slug, title, tech, description]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section>
      <input
        type="search"
        aria-label="Search other projects"
        placeholder="Search other projects by name, topic or tool"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <p aria-live="polite">
        {query &&
          (results.length
            ? results.length + (results.length === 1 ? " match" : " matches")
            : "No matches. Try a project name or a tool such as Java.")}
      </p>
      <div className="repo-grid">
        {results.map(({ slug, title, tech, description, image, updated }) =>
          slug === "hotel-guest-management-system" ? (
            <article className="row" key={slug}>
              <HotelDemo />
              <b>{title}</b>
              <span>{repos["hotel-guest-management-system"][2]}</span>
              <button onClick={() => open(23)}>Explore the design →</button>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={projectUrl(slug)}
                title="Opens in a new tab"
              >
                View Java source ↗
              </a>
              <small>{tech}</small>
            </article>
          ) : slug === "totem-networking-night" ? (
            <article key={slug} className="row">
              <Preview slug={slug} tech={tech} />
              <b>{repos[slug][0]}</b>
              <span>{repos[slug][2]}</span>
              <button onClick={() => open(22)}>Try the directory →</button>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://ubcnetworking.netlify.app/"
                title="Opens in a new tab"
              >
                Visit Career Connections ↗
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={projectUrl(slug)}
                title="Opens in a new tab"
              >
                View source ↗
              </a>
              <small>{tech}</small>
            </article>
          ) : slug === "Synthetic-data-validation" ? (
            <article key={slug} className="row">
              <Preview slug={slug} tech={tech} />
              <button onClick={() => open(1)}>Compare samples →</button>
              <b>{title}</b>
              <span>{description}</span>
              <a
                href="https://www.youtube.com/watch?v=o6oWk0pg4yk"
                target="_blank"
                rel="noreferrer"
                title="Opens in a new tab"
              >
                Watch DSSG presentation ↗
              </a>
              <a
                href={projectUrl(slug)}
                target="_blank"
                rel="noreferrer"
                title="Opens in a new tab"
              >
                Lab repository · access required ↗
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
              <span>{slug} ↗</span>
              <span>
                {slug === "flappy-bird-game"
                  ? "I used Unity’s 2D physics to control flight, spawn pipes at varying heights and end each run on collision."
                  : description}
              </span>
              <small>
                {tech} {updated && " · " + updated.slice(0, 10)}
              </small>
            </a>
          ),
        )}
      </div>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={profile.github + "?tab=repositories"}
        className="link"
        title="Opens in a new tab"
      >
        View on GitHub ↗
      </a>
    </section>
  );
}

const pictures: Record<string, string> = {
  "Synthetic-data-validation": "/midterm.webp",
  "cyclistic-bike-share-analysis": "/cyclistic.webp",
  "deepfake-detection-cnn-model": "/matrix.webp",
  "totem-networking-night": "/totem.webp",
  "system-one-models-research": "/analysis.webp",
  "citz-imb-ai": "/code.webp",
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
        aria-label="Unity preview with a red bird between violet pipes"
        className="repo-art flight"
      >
        <img src="/Bird.png" loading="lazy" alt="" />
      </div>
    );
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
            {text} · {Math.floor(Number(t) / 60)}:{Number(t) % 60}
          </button>
        ))}
      </div>
    </>
  );
}
