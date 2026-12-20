"use client";
import { useState } from "react";
import { GoogleCertificate } from "./coursework";
import { dssg, work, projects, beyond, profile } from "../data/portfolio";
import { ThemeSwitch, Organization } from "./identity";
import { tour, timeline } from "./stories";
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
  const [tab, setTab] = useState(github ? 2 : 0);
  return (
    <div className="folio">
      <div className="folio-top">
        <button onClick={close}>Explore 3D city →</button>
        <ThemeSwitch /> <a href="/resume.pdf">Resumé ↗</a>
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
                Available for co-op · May–Aug 2027 · Vancouver
              </small>
              <h1>
                Shaam Purushothaman
                <br />
                Jayakumaran<span>.</span>
              </h1>
              <p className="specialty">
                Data science · Applied AI · Product &amp; consulting
              </p>
              <p>
                I build tools that help teams make decisions. At UBC, I cut
                manual survey review time by 80% and built an app researchers
                could use to check synthetic data.
              </p>
              <div className="chips" aria-label="Core skills">
                {[
                  "Python",
                  "SQL",
                  "Statistical modelling",
                  "Machine learning",
                  "Data visualization",
                  "Stakeholder communication",
                ].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <div className="actions">
                <a className="btn" href={"mailto:" + profile.email}>
                  Email me ↗
                </a>
                <button onClick={() => open(tour)}>Recruiter mode · 60s</button>
                <button onClick={() => open(9)}>About me</button>
              </div>
            </div>
            <figure className="headshot">
              <img
                src="/speaking.webp"
                width="920"
                height="1209"
                alt="Shaam smiling with a microphone at a UBC Library lectern"
              />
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
                  {tab === 1 ? (
                    <Organization index={i} />
                  ) : (
                    <img
                      loading="lazy"
                      src={
                        ["/cyclistic.webp", "/matrix.webp", "/analysis.webp"][i]
                      }
                      alt={
                        [
                          "Cyclistic Bike-Share",
                          "Classifier confusion matrix",
                          "",
                        ][i]
                      }
                    />
                  )}
                  <small>{entry.org}</small>
                  <h3>{entry.title}</h3>
                  <p>{entry.intro}</p>
                  <button onClick={() => open(tab === 1 ? i : i + 3, true)}>
                    Explore case study →
                  </button>
                  {entry.id === "bikes" && (
                    <p>
                      <GoogleCertificate />
                    </p>
                  )}
                  {entry.id === "research" && (
                    <>
                      {" "}
                      <a href={dssg}>UBC DSSG 2026 ↗</a>
                    </>
                  )}
                </article>
              ))}
              {tab === 1 && (
                <article>
                  <Organization index={3} />
                  <small>{beyond[0][1]}</small>
                  <h3>{beyond[0][0]}</h3>
                  <p>{beyond[0][2]}</p>
                  <a href="https://shcs.ubc.ca/about/">
                    UBC Student Housing ↗
                  </a>{" "}
                </article>
              )}
              {tab === 1 && (
                <article>
                  <Organization index={4} />
                  <small>{beyond[1][1]}</small>
                  <h3>President</h3>
                  <p>{beyond[1][2]}</p>
                  <a href="https://www.ubcdsci.com/">Club website ↗</a>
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
