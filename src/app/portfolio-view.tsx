"use client";
import { useState, useEffect } from "react";
import Portrait from "./portrait";
import { EvidenceGraphic } from "./evidence";

import { GoogleCertificate } from "./coursework";
import { dssg, work, projects, beyond, profile } from "../data/portfolio";
import { ThemeSwitch, Organization } from "./identity";
import { tour, timeline } from "./stories";
import Stack from "./stack";
import Repositories from "./repositories";
const sections = ["Overview", "Experience", "Projects", "Tech stack", "About"];
export default function PortfolioView({
  tab,
  setTab,
  about,
  contact,
  onSection,
  open,
  close,
}: {
  tab: number;
  about: React.ReactNode;
  contact: React.ReactNode;
  onSection: (i: number) => void;
  setTab: (i: number) => void;
  open: (id: number, story?: boolean) => void;
  close: () => void;
}) {
  const [portrait, showPortrait] = useState(false);
  return (
    <div className="folio orbit">
      {portrait && <Portrait onClose={() => showPortrait(false)} />}
      <header className="orbitHeader">
        <button
          className="monogram"
          onClick={close}
          aria-label="Explore 3D city"
        >
          SJ<span>Explore city ↗</span>
        </button>
        <nav aria-label="Portfolio sections">
          {["Home", "Work", "Projects", "Stack", "About"].map((name, i) => (
            <button
              key={name}
              aria-label={sections[i]}
              aria-pressed={tab === i}
              onClick={() => setTab(i)}
            >
              {name}
            </button>
          ))}
        </nav>
        <div className="orbitTools">
          <button
            className="status"
            onClick={() => open(11)}
            title="Contact Shaam"
            aria-label="Contact Shaam · available May to August 2027"
          >
            <span>Available&nbsp;</span>May–Aug ’27
          </button>
          <ThemeSwitch />
        </div>
      </header>
      <div
        className="folio-body"
        tabIndex={0}
        role="region"
        aria-label="Portfolio"
        onScroll={({ currentTarget: list }) => {
          const edge = list.scrollTop + Math.min(120, list.clientHeight * 0.2);
          let current = 0;
          for (const section of list.querySelectorAll<HTMLElement>(
            "[data-section]",
          )) {
            if (section.offsetTop > edge) break;
            current = Number(section.dataset.section);
          }
          onSection(
            list.scrollTop + list.clientHeight >= list.scrollHeight - 2
              ? sections.length - 1
              : current,
          );
        }}
      >
        <section data-section="0" aria-label="Overview">
          <div className="intro greeting">
            <div className="hello">
              <h1>
                Hey, I’m Shaam<span>.</span>
              </h1>
              <p>
                I study statistics at UBC. As an AI Analyst Co-op at the BC Public
                Service, I help teams decide which software to keep, combine or
                retire.
              </p>
            </div>
            <button
              className="orbitAvatar"
              aria-label="Open interactive particle portrait"
              title="Open particle portrait"
              onClick={() => showPortrait(true)}
            >
              <img
                src="/speaking.webp"
                width="920"
                height="1209"
                alt={profile.name}
              />
            </button>
            <div className="orbitActions">
              <CopyEmail />
              <a
                className="readCV"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                title="Opens in a new tab"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 2H5v20h14V7zM14 2v6h5M8 12h8M8 16h6" />
                </svg>
                Résumé
              </a>
              <a
                className="inLink"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
              >
                <span>in</span>
              </a>
            </div>
            <button className="link quickTour" onClick={() => open(tour)}>
              Take the 60-second tour →
            </button>
          </div>
        </section>
        {[1, 2].map((tab) => (
          <section key={tab} data-section={tab} aria-label={sections[tab]}>
            <h2>{tab === 2 ? "Featured projects" : sections[tab]}</h2>
            {tab === 1 && (
              <div className="careerLinks">
                <button className="course-link" onClick={() => open(timeline)}>
                  Career timeline →
                </button>
                <button className="course-link" onClick={() => open(6, true)}>
                  UBC coursework →
                </button>
              </div>
            )}

            <div className={tab === 1 ? "workRows" : "folio-grid projectRows"}>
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
                  <button
                    aria-label={`View details for ${entry.title}`}
                    onClick={() => open(tab === 1 ? i : i + 3, true)}
                  >
                    {tab === 1 ? "View details" : "View project"} →
                  </button>
                  {entry.id === "bikes" && (
                    <p>
                      <GoogleCertificate />
                    </p>
                  )}
                  {entry.id === "research" && (
                    <>
                      {" "}
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={dssg}
                        title="Opens in a new tab"
                      >
                        UBC DSSG 2026 ↗
                      </a>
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
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://shcs.ubc.ca/about/"
                    title="Opens in a new tab"
                  >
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
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.ubcdsci.com/"
                    title="Opens in a new tab"
                  >
                    Club website ↗
                  </a>
                </article>
              )}
            </div>
            {tab === 2 && (
              <>
                <button className="link" onClick={() => open(13)}>
                  Explore the project gallery →
                </button>
                <details className="archive">
                  <summary>More projects and demos</summary>
                  <Repositories open={(i) => open(i, i < 6)} />
                </details>
              </>
            )}
          </section>
        ))}
        <div data-section="3">
          <Stack />
        </div>
        <div data-section="4" className="aboutFlow">
          <button className="cityFeature" onClick={close}>
            <img src="/city-preview.webp" alt="" loading="lazy" />
            <span>Explore my 3D city →</span>
          </button>
          {about}
          {contact}
        </div>
      </div>
    </div>
  );
}

function CopyEmail() {
  const [state, set] = useState("Copy email");
  useEffect(() => {
    if (state !== "Copied") return;
    const timer = setTimeout(() => set("Copy email"), 2000);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <button
      className="mailAction"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          set("Copied");
        } catch {
          window.location.href = "mailto:" + profile.email;
          set("Email me");
        }
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="4" />
        <path d="m3 6 9 7 9-7" />
      </svg>
      {state}
    </button>
  );
}
