"use client";
import { useState, useEffect } from "react";
import {
  work,
  projects,
  beyond,
  projectUrl,
  profile,
  repos,
} from "../data/portfolio";
import { tour, timeline, arcade } from "./stories";
import Stack from "./stack";
import Repositories from "./repositories";
const sections = ["Overview", "Experience", "Projects", "Tech stack"];
export default function PortfolioView({
  github,
  open,
  close,
}: {
  github: boolean;
  open: (id: number, story?: boolean) => void;
  close: () => void;
}) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let saved = null;
      try {
        saved = localStorage.getItem("portfolio-theme");
      } catch {}
      const dark = saved === "dark" || (saved !== "light" && media.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      setDark(dark);
    }
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const [tab, setTab] = useState(github ? 2 : 0);
  return (
    <div className="folio">
      <div className="folio-top">
        <button onClick={close}>Explore 3D city →</button>
        <button
          className="theme-toggle"
          aria-label={dark ? "Light mode" : "Dark mode"}
          onClick={() => {
            const next = dark ? "light" : "dark";
            document.documentElement.dataset.theme = next;
            setDark(!dark);
            try {
              localStorage.setItem("portfolio-theme", next);
            } catch {}
          }}
        >
          {dark ? "☀ Light" : "☾ Dark"}
        </button>
        <a href="/resume.pdf">Resumé ↗</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
      </div>
      <nav aria-label="Portfolio sections">
        {sections.map((name, i) => (
          <button key={name} aria-pressed={tab === i} onClick={() => setTab(i)}>
            {name}
          </button>
        ))}
      </nav>
      <div className="folio-body" key={tab}>
        {tab === 0 ? (
          <div className="intro">
            <div>
              <small className="availability">
                Seeking a Summer 2027 co-op · May–Aug
              </small>
              <h1>
                Shaam Purushothaman
                <br />
                Jayakumaran<span>.</span>
              </h1>
              <p className="specialty">
                Data Science · Machine Learning · AI Engineering
              </p>
              <div className="location">Vancouver, BC</div>
              <p>
                I study Statistics and Management at UBC. I’ve fine-tuned
                language models to match records, compared OCR engines and built
                a Shiny app to validate synthetic survey data.
              </p>
              <div className="chips">
                {[
                  "LoRA fine-tuning",
                  "RAG pipelines",
                  "OCR",
                  "Neo4j",
                  "PostgreSQL",
                  "Docker",
                  "LightGBM",
                  "sentence-transformers",
                  "R Shiny",
                ].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
              <div className="actions">
                <a className="btn" href={"mailto:" + profile.email}>
                  Email me ↗
                </a>
                <button onClick={() => open(tour)}>Recruiter mode · 60s</button>
                <button onClick={() => open(timeline)}>Timeline</button>
                <button onClick={() => open(arcade)}>Arcade</button>
                <button onClick={() => open(9)}>About</button>
                <button onClick={() => open(10)}>Community</button>
              </div>
            </div>
            <figure>
              <div className="orbit">
                <img
                  src="/shaam.webp"
                  alt="Shaam smiling in a blue blazer against a green and gold backdrop"
                  width="100"
                  height="100"
                />
                {[
                  "Data science",
                  "ML",
                  "Analytics",
                  "AI",
                  "Product",
                  "Statistics",
                ].map((label, i) => (
                  <button
                    key={label}
                    onClick={() => setTab([1, 3, 2, 1, 2, 3][i])}
                    style={{
                      left: [50, 86, 86, 50, 14, 14][i] + "%",
                      top: [9, 29, 71, 91, 71, 29][i] + "%",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <figcaption>
                UBC · BSc Statistics + Master of Management
              </figcaption>
            </figure>
          </div>
        ) : tab === 3 ? (
          <Stack />
        ) : (
          <>
            <h2>{tab === 2 ? "Featured projects" : sections[tab]}</h2>
            {tab === 1 && (
              <>
                <button className="course-link" onClick={() => open(timeline)}>
                  Career timeline →
                </button>
                <button className="course-link" onClick={() => open(6, true)}>
                  UBC · Selected coursework ↗
                </button>
              </>
            )}
            <div className="folio-grid">
              {(tab === 1 ? work : projects).map((entry, i) => (
                <article key={entry.id}>
                  <img
                    loading="lazy"
                    alt={
                      entry.id === "research"
                        ? "DSSG fellows"
                        : entry.id === "bikes"
                          ? "Bike-share dashboard"
                          : entry.id === "images"
                            ? "Classifier confusion matrix"
                            : ""
                    }
                    src={
                      "/" +
                      (tab === 1
                        ? ["code", "fellows", "documents"]
                        : ["tableau", "matrix", "analysis"])[i] +
                      ".webp"
                    }
                  />
                  <small>{entry.org}</small>
                  <h3>{entry.title}</h3>
                  <p>{entry.intro}</p>
                  <b>{entry.tools}</b>
                  {entry.links.map((k) => (
                    <a
                      key={k}
                      href={projectUrl(k)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {repos[k][0]}
                      {k === "Synthetic-data-validation"
                        ? " (access required)"
                        : ""}{" "}
                      ↗
                    </a>
                  ))}
                  {entry.id === "research" && (
                    <a href="https://www.youtube.com/watch?v=o6oWk0pg4yk">
                      Watch presentation ↗
                    </a>
                  )}
                  <button onClick={() => open(tab === 1 ? i : i + 3, true)}>
                    Explore case study →
                  </button>
                </article>
              ))}
              {tab === 1 && (
                <article>
                  <img src="/totem.webp" alt="Totem Park Residence, UBC" />
                  <small>{beyond[0][1]}</small>
                  <h3>{beyond[0][0]}</h3>
                  <p>{beyond[0][2]}</p>
                  <button onClick={() => open(10)}>
                    Residence and leadership →
                  </button>
                </article>
              )}
              {tab === 1 && (
                <article>
                  <small>{beyond[1][1]}</small>
                  <h3>President</h3>
                  <p>{beyond[1][2]}</p>
                  <a href="https://www.ubcdsci.com/">Club website ↗</a>
                  <button onClick={() => open(10)}>Community →</button>
                </article>
              )}
            </div>
            {tab === 2 && (
              <>
                <button className="link" onClick={() => open(13)}>
                  Explore the project gallery →
                </button>
                <button className="link" onClick={() => open(arcade)}>
                  Play Signal Run →
                </button>
                <Repositories />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
