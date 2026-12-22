"use client";
import dynamic from "next/dynamic";
import { track } from "@vercel/analytics";
import { useState, useEffect } from "react";
import AmbientField from "./ambient-field";
import { EvidenceGraphic } from "./evidence";
import { GoogleCertificate } from "./coursework";
import {
  bcMinistryUrl,
  dssg,
  featuredProjects,
  work,
  projects,
  beyond,
  profile,
  projectUrl,
} from "../data/portfolio";
import { ThemeSwitch, Organization } from "./identity";
import { tour, timeline } from "./stories";
import Stack from "./stack";
import Repositories from "./repositories";

const Portrait = dynamic(() => import("./portrait"), { ssr: false });

const sections = ["Home", "Work", "Projects", "Stack", "About"];

function ProjectSchematic({ kind }: { kind: "graph" | "rag" }) {
  if (kind === "graph") {
    return (
      <div className="caseSchematic" aria-hidden="true">
        <svg viewBox="0 0 280 180">
          <g className="schematicEdges">
            <line x1="48" y1="48" x2="136" y2="88" />
            <line x1="48" y1="132" x2="136" y2="88" />
            <line x1="136" y1="88" x2="226" y2="54" />
            <line x1="136" y1="88" x2="226" y2="126" />
            <line x1="48" y1="48" x2="48" y2="132" strokeDasharray="4 4" />
            <line x1="226" y1="54" x2="226" y2="126" strokeDasharray="4 4" />
          </g>
          <circle cx="48" cy="48" r="14" className="nodeMuted" />
          <circle cx="48" cy="132" r="14" className="nodeMuted" />
          <circle cx="136" cy="88" r="20" className="nodeAccent" />
          <circle cx="226" cy="54" r="14" className="nodeCool" />
          <circle cx="226" cy="126" r="14" className="nodeCool" />
          <text x="48" y="24" textAnchor="middle" className="schematicLabel">
            Records
          </text>
          <text x="136" y="128" textAnchor="middle" className="schematicLabel">
            LoRA · Graph
          </text>
          <text x="226" y="156" textAnchor="middle" className="schematicLabel">
            Resolved
          </text>
        </svg>
        <span className="schematicTag">Entity resolution &amp; graph</span>
      </div>
    );
  }
  return (
    <div className="caseSchematic" aria-hidden="true">
      <svg viewBox="0 0 280 180">
        <rect x="24" y="42" width="58" height="78" rx="6" className="nodeMuted" />
        <line x1="34" y1="62" x2="72" y2="62" className="schematicRule" />
        <line x1="34" y1="76" x2="66" y2="76" className="schematicRule" />
        <line x1="34" y1="90" x2="70" y2="90" className="schematicRule" />
        <line x1="34" y1="104" x2="58" y2="104" className="schematicRule" />

        <line x1="88" y1="81" x2="112" y2="81" className="schematicArrow" />
        <rect x="116" y="54" width="52" height="54" rx="6" className="nodeAccent" />
        <line x1="174" y1="81" x2="198" y2="81" className="schematicArrow" />

        <rect x="202" y="42" width="54" height="22" rx="4" className="nodeCool" />
        <rect x="202" y="70" width="54" height="22" rx="4" className="nodeCool" />
        <rect x="202" y="98" width="54" height="22" rx="4" className="nodeCool" />

        <text x="53" y="142" textAnchor="middle" className="schematicLabel">
          Scans
        </text>
        <text x="142" y="142" textAnchor="middle" className="schematicLabel">
          OCR · RAG
        </text>
        <text x="229" y="142" textAnchor="middle" className="schematicLabel">
          Fields
        </text>
      </svg>
      <span className="schematicTag">Document extraction pipeline</span>
    </div>
  );
}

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
      <AmbientField />
      {portrait && <Portrait onClose={() => showPortrait(false)} />}
      <header className="orbitHeader">
        <button
          className="monogram"
          onClick={close}
          title="Open interactive 3D city"
        >
          SJ<span>Explore city ↗</span>
        </button>
        <nav aria-label="Portfolio sections">
          {sections.map((name, i) => (
            <button
              key={name}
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
            title="Contact Shaam for Summer 2027 co-ops"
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
        <section data-section="0" aria-label="Introduction">
          <div className="intro greeting">
            <div className="hello">
              <h1>
                Hey, I’m Shaam<span>.</span>
              </h1>
              <p>
                I study Statistics and Management at UBC and co-op as an AI
                Analyst with the BC Public Service — building fine-tuned
                language models, graph pipelines, and data tools that turn messy
                records into clear decisions.
              </p>
            </div>
            <button
              className="orbitAvatar"
              aria-label="Open interactive particle portrait of Shaam"
              title="Click for interactive particle portrait"
              onClick={() => showPortrait(true)}
            >
              <img
                src="/speaking.webp"
                width="132"
                height="132"
                alt={profile.name}
              />
              <span className="avatarHint" aria-hidden="true">
                Particles ✦
              </span>
            </button>
            <div className="orbitActions">
              <CopyEmail />
              <a
                className="readCV"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                title="Opens résumé PDF in a new tab"
                onClick={() => {
                  try {
                    track("cta_click", { action: "resume" });
                  } catch {}
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 2H5v20h14V7zM14 2v6h5M8 12h8M8 16h6" />
                </svg>
                Résumé
              </a>
              <a
                className="iconAction"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn (opens in a new tab)"
                aria-label="LinkedIn"
                onClick={() => {
                  try {
                    track("cta_click", { action: "linkedin" });
                  } catch {}
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span className="actionText">LinkedIn</span>
              </a>
              <a
                className="iconAction"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub (opens in a new tab)"
                aria-label="GitHub"
                onClick={() => {
                  try {
                    track("cta_click", { action: "github" });
                  } catch {}
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22" />
                </svg>
                <span className="actionText">GitHub</span>
              </a>
            </div>
            <div className="heroExplore">
              <button className="link quickTour" onClick={() => open(tour)}>
                Take the 60-second tour →
              </button>
              <button className="link quickTour" onClick={close}>
                Drive the 3D city →
              </button>
            </div>
          </div>
        </section>

        <section data-section="1" aria-label="Experience">
          <h2>Experience</h2>
          <div className="careerLinks">
            <button className="course-link" onClick={() => open(timeline)}>
              Career timeline →
            </button>
            <button className="course-link" onClick={() => open(6, true)}>
              UBC coursework →
            </button>
          </div>

          <div className="workRows">
            {work.map((entry, i) => (
              <article key={entry.id}>
                <Organization index={i} />
                <small>{entry.org}</small>
                <time className="roleDate">{entry.date}</time>
                <h3>{entry.title}</h3>
                <p>{entry.intro}</p>
                <button
                  aria-label={`View details for ${entry.title}`}
                  onClick={() => open(i, true)}
                >
                  View details →
                </button>
                {entry.id === "research" && (
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={dssg}
                    title="Opens in a new tab"
                  >
                    UBC DSSG 2026 ↗
                  </a>
                )}
              </article>
            ))}

            <h3 className="groupTitle leadership">Campus leadership</h3>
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
              </a>
            </article>
            <article>
              <Organization index={4} />
              <small>{beyond[1][1]}</small>
              <h3>{beyond[1][0]}</h3>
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
          </div>
        </section>

        <section data-section="2" aria-label="Projects">
          <h2>Featured projects</h2>
          <div className="featuredCases">
            {featuredProjects.map((item) => (
              <article key={item.id} className="caseCard">
                <div className="caseVisual">
                  {item.image ? (
                    item.imageHref ? (
                      <a
                        className="caseVisualLink"
                        href={item.imageHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Opens presentation video in a new tab"
                        onClick={() => {
                          try {
                            track("cta_click", { action: "dssg_presentation" });
                          } catch {}
                        }}
                      >
                        <img
                          loading="lazy"
                          src={item.image}
                          width="480"
                          height="320"
                          alt={item.imageAlt || item.title}
                        />
                        {item.imageLabel && (
                          <span className="visualBadge">{item.imageLabel}</span>
                        )}
                      </a>
                    ) : (
                      <img
                        loading="lazy"
                        src={item.image}
                        width="480"
                        height="320"
                        alt={item.imageAlt || item.title}
                      />
                    )
                  ) : (
                    <ProjectSchematic
                      kind={item.visualKind === "rag" ? "rag" : "graph"}
                    />
                  )}
                </div>
                <div className="caseContent">
                  <div className="caseMeta">
                    <small>{item.org}</small>
                    <time className="roleDate">{item.date}</time>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="caseIntro">{item.summary}</p>
                  <p className="caseTools">{item.tools}</p>
                  <div className="caseLinks">
                    <button
                      aria-label={`View case study for ${item.title}`}
                      onClick={() => open(item.studyId, true)}
                    >
                      View case study →
                    </button>
                    {item.accessLabel && (
                      <span className="accessBadge">{item.accessLabel}</span>
                    )}
                    {item.links.map((slug) => (
                      <a
                        key={slug}
                        target="_blank"
                        rel="noopener noreferrer"
                        href={projectUrl(slug)}
                        title="Opens GitHub repository in a new tab"
                      >
                        {slug} ↗
                      </a>
                    ))}
                    {item.imageHref && item.imageLabel && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={item.imageHref}
                        title="Opens presentation video in a new tab"
                      >
                        {item.imageLabel}
                      </a>
                    )}
                    {item.studyId === 0 && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={bcMinistryUrl}
                        title="Opens BC Ministry of Citizens' Services in a new tab"
                      >
                        Ministry overview ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="groupTitle analysisHeading">More analysis projects</h3>
          <div className="analysisRow">
            {projects.map((entry, i) => (
              <article key={entry.id} className="analysisCard">
                <div className="analysisThumb">
                  {i === 0 ? (
                    <img
                      loading="lazy"
                      src="/cyclistic.webp"
                      width="480"
                      height="300"
                      alt="Cyclistic Bike-Share dashboard preview"
                    />
                  ) : (
                    <EvidenceGraphic id={i + 3} />
                  )}
                </div>
                <div className="caseMeta">
                  <small>{entry.org}</small>
                  <time className="roleDate">{entry.date}</time>
                </div>
                <h4>{entry.title}</h4>
                <p>{entry.intro}</p>
                <p className="caseTools">{entry.tools}</p>
                <div className="caseLinks">
                  <button
                    aria-label={`View project details for ${entry.title}`}
                    onClick={() => open(i + 3, true)}
                  >
                    View project →
                  </button>
                  {entry.links[0] && (
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={projectUrl(entry.links[0])}
                      title="Opens GitHub repository in a new tab"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
                {entry.id === "bikes" && (
                  <p className="certNote">
                    <GoogleCertificate />
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="projectFooterLinks">
            <button className="link" onClick={() => open(13)}>
              Explore the project gallery →
            </button>
          </div>
          <details className="archive">
            <summary>More repositories &amp; other builds</summary>
            <Repositories open={(i) => open(i, i < 6)} />
          </details>
        </section>

        <div data-section="3">
          <Stack open={open} />
        </div>

        <div data-section="4" className="aboutFlow">
          <button className="cityFeature" onClick={close}>
            <img
              src="/city-preview.webp"
              width="900"
              height="240"
              alt="Miniature 3D portfolio city preview"
              loading="lazy"
            />
            <span>Explore my 3D city →</span>
          </button>
          {about}
          {contact}
        </div>
      </div>

      <nav className="mobileContactBar" aria-label="Quick contact actions">
        <a href={"mailto:" + profile.email}>Email</a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          title="Opens résumé PDF in a new tab"
        >
          Résumé
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          title="Opens GitHub in a new tab"
        >
          GitHub
        </a>
      </nav>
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
          track("cta_click", { action: "copy_email" });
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
