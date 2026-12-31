"use client";
import { useResultMotion } from "./use-result-motion";
import { HotelDemo } from "./repositories";
import { useState } from "react";
import { exhibits, profile } from "../data/portfolio";
export default function Gallery({
  index,
  open,
}: {
  index: number;
  open: (i: number) => void;
}) {
  const [page, set] = useState(0);
  const project = exhibits[index];
  const [file, title, body] = project.frames[page];
  const resultRef = useResultMotion(file);
  return (
    <section className="gallery">
      <small>Project gallery · {project.tool}</small>
      <h3>{project.name}</h3>
      <div className="switcher">
        {exhibits.map((ex, i) => (
          <button
            key={ex.name}
            aria-pressed={i === index}
            onClick={() => open(13 + i)}
          >
            {ex.name}
          </button>
        ))}
      </div>
      {file === "hotel" ? (
        <HotelDemo />
      ) : (
        <a
          className="viewer"
          href={"/" + file + ".webp"}
          target="_blank"
          rel="noreferrer"
          aria-label={"Open full-size " + title}
          title="Opens in a new tab"
        >
          <img key={file} src={"/" + file + ".webp"} alt={title} />
          <span>Full size</span>
        </a>
      )}
      <div className="thumbs">
        {project.frames.map(([id, name]: readonly string[], i: number) => (
          <button key={id} aria-pressed={page === i} onClick={() => set(i)}>
            <img src={"/" + id + ".webp"} alt="" />
            {name}
          </button>
        ))}
      </div>
      <div ref={resultRef} aria-live="polite">
        <b>{title}</b>
        <p>{body}</p>
      </div>
      <div className="switcher">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={profile.github + "/" + project.repo}
          title="Opens in a new tab"
        >
          View source
        </a>
        {project.stop !== null ? (
          <button onClick={() => open(project.stop!)}>Read case study</button>
        ) : (
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={profile.github + "/" + project.repo + "/blob/main/demo.mp4"}
            title="Opens in a new tab"
          >
            Video demo
          </a>
        )}
      </div>
    </section>
  );
}
