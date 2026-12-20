"use client";
import { EvidenceGraphic } from "./evidence";
import { useRef, useEffect } from "react";
import { GoogleCertificate } from "./coursework";
import { dssg, work, projects, beyond, profile } from "../data/portfolio";
import { ThemeSwitch, Organization } from "./identity";
import { tour, timeline } from "./stories";
import Stack from "./stack";
import Repositories from "./repositories";
const sections = ["Overview", "Experience", "Projects", "Tech stack"];
export default function PortfolioView({
  tab,
  setTab,
  open,
  close,
}: {
  tab: number;
  setTab: (i: number) => void;
  open: (id: number, story?: boolean) => void;
  close: () => void;
}) {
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
                I turn data into decisions. I help the BC government assess
                which applications to keep or improve. At UBC, I built tools to
                check whether synthetic data preserves what researchers need to
                measure.
              </p>
              <Impact open={open} />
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
                <a
                  href="https://www.sauder.ubc.ca/programs/dual-degrees/bachelor-and-master-management"
                  target="_blank"
                  rel="noreferrer"
                >
                  UBC · BSc Statistics + Master of Management (B+MM) ↗
                </a>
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
            {tab === 1 && (
              <h3 className="groupTitle">Professional experience</h3>
            )}
            <div className="folio-grid">
              {(tab === 1 ? work : projects).map((entry, i) => (
                <article key={entry.id}>
                  {tab === 1 ? (
                    <Organization index={i} />
                  ) : i !== 0 ? (
                    <EvidenceGraphic id={i + 3} />
                  ) : (
                    <img
                      loading="lazy"
                      src="/cyclistic.webp"
                      alt="Cyclistic Bike-Share"
                    />
                  )}
                  <small>{entry.org}</small>
                  <time className="roleDate">{entry.date}</time>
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
                <h3 className="groupTitle leadership">Campus leadership</h3>
              )}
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
                <Repositories open={(i) => open(i, i < 6)} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Impact({ open }: { open: (id: number, story: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodes = ref.current!.querySelectorAll("strong");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start = 0,
      frame = 0;
    function tick(t: number) {
      if (!start) start = t;
      const k = 1 - (1 - Math.min(1, (t - start) / 650)) ** 3;
      nodes[0].textContent = Math.round(80 * k) + "%";
      nodes[1].textContent = (1.3 * k).toFixed(1) + "M";
      nodes[2].textContent = Math.round(150 * k) + "+";
      if (k < 1) frame = requestAnimationFrame(tick);
    }
    function run() {
      frame = requestAnimationFrame(tick);
    }
    const intro = document.querySelector(".splash[open]");
    if (intro) intro.addEventListener("close", run, { once: true });
    else run();
    return () => {
      intro?.removeEventListener("close", run);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="impact" ref={ref}>
      {[
        ["80%", "less review time"],
        ["1.3M", "records analyzed"],
        ["150+", "club members"],
      ].map(([stat, label], i) => (
        <button
          key={label}
          aria-label={
            stat +
            " " +
            label +
            " · " +
            (i === 2 ? "Leadership" : "DSSG case study")
          }
          onClick={() => open(i === 2 ? 24 : 1, true)}
        >
          <strong>{stat}</strong>
          {label} ↗
        </button>
      ))}
    </div>
  );
}
