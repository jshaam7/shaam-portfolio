"use client";
import { useState, useEffect } from "react";
import {
  work,
  projects,
  beyond,
  skills,
  profile,
  repos,
} from "../data/portfolio";
import Repositories from "./repositories";
const sections = ["Overview", "Experience", "Projects", "Tech stack", "GitHub"];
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
    let value = document.documentElement.dataset.theme === "dark";
    try {
      value = localStorage.getItem("portfolio-theme") === "dark";
    } catch {}
    document.documentElement.dataset.theme = value ? "dark" : "light";
    setDark(value);
  }, []);
  const [tab, setTab] = useState(github ? 4 : 0);
  return (
    <div className="folio">
      <div className="folio-top">
        <button onClick={close}>Explore 3D city →</button>
        <button
          className="theme-toggle"
          aria-label="Dark mode"
          aria-pressed={dark}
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
        <a href="/resume.pdf">Résumé ↗</a>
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
              <small>University of British Columbia · B+MM</small>
              <h1>
                Hi, I’m Shaam<span>.</span>
              </h1>
              <p>
                I study statistics and management at UBC. I build tools that
                help people check data, compare models and make decisions.
              </p>
              <div className="chips">
                {["Python", "SQL", "R", "TensorFlow", "Tableau"].map((x) => (
                  <button key={x} onClick={() => setTab(3)}>
                    {x}
                  </button>
                ))}
              </div>
              <div className="actions">
                <button className="btn" onClick={() => setTab(2)}>
                  Explore projects →
                </button>
                <button onClick={() => open(9)}>About</button>
                <button onClick={() => open(10)}>Community</button>
                <button onClick={() => open(11)}>Contact</button>
              </div>
            </div>
            <figure>
              <div className="orbit">
                <img src="/shaam.webp" alt={profile.name} />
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
              <figcaption>{profile.name}</figcaption>
            </figure>
          </div>
        ) : tab === 4 ? (
          <>
            <Repositories />
            <button className="link" onClick={() => open(1)}>
              Enter GitHub room →
            </button>
          </>
        ) : tab === 3 ? (
          <>
            <h2>Tech stack</h2>
            {Object.entries({
              ...skills,
              "This portfolio": "TypeScript, Next.js, React, Three.js, Vercel",
            }).map(([name, items]) => (
              <div className="skillgroup" key={name}>
                <b>{name}</b>
                <div className="chips">
                  {items.split(", ").map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            <h2>{sections[tab]}</h2>
            {tab === 1 && (
              <button className="course-link" onClick={() => open(6, true)}>
                UBC · Selected coursework ↗
              </button>
            )}
            <div className="folio-grid">
              {(tab === 1 ? work : projects).map((entry, i) => (
                <article key={entry.id}>
                  {tab === 2 && i < 2 ? (
                    <img
                      alt={entry.title}
                      src={i ? "/matrix.webp" : "/tableau.webp"}
                    />
                  ) : tab === 1 && i === 1 ? (
                    <img alt="DSSG" src="/fellows.webp" />
                  ) : null}
                  <small>{entry.org}</small>
                  <h3>{entry.title}</h3>
                  <p>{entry.intro}</p>
                  <b>{entry.tools}</b>
                  {entry.links.map((k) => (
                    <a
                      key={k}
                      href={profile.github + "/" + k}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {repos[k][0]} ↗
                    </a>
                  ))}
                  {entry.id === "research" && (
                    <a href="https://www.youtube.com/watch?v=o6oWk0pg4yk">
                      Watch presentation ↗
                    </a>
                  )}
                  <button onClick={() => open(tab === 1 ? i : i + 3, true)}>
                    Read case study →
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
                <Repositories />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
