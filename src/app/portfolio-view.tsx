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
  projects,
  repos,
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
        <svg viewBox="0 0 320 156">
          <g className="schematicEdges">
            <line x1="66" y1="42" x2="160" y2="76" />
            <line x1="66" y1="112" x2="160" y2="76" />
            <line x1="160" y1="76" x2="254" y2="46" />
            <line x1="160" y1="76" x2="254" y2="108" />
            <line x1="66" y1="42" x2="66" y2="112" strokeDasharray="4 4" />
            <line x1="254" y1="46" x2="254" y2="108" strokeDasharray="4 4" />
          </g>
          <circle cx="66" cy="42" r="13" className="nodeMuted" />
          <circle cx="66" cy="112" r="13" className="nodeMuted" />
          <circle cx="160" cy="76" r="19" className="nodeAccent" />
          <circle cx="254" cy="46" r="13" className="nodeCool" />
          <circle cx="254" cy="108" r="13" className="nodeCool" />
          <text x="66" y="20" textAnchor="middle" className="schematicLabel">
            Postgres · Neo4j
          </text>
          <text x="160" y="120" textAnchor="middle" className="schematicLabel">
            Qwen3.5 LoRA
          </text>
          <text x="254" y="138" textAnchor="middle" className="schematicLabel">
            Verified decisions
          </text>
        </svg>
        <span className="schematicTag">Entity resolution &amp; graph pipeline</span>
      </div>
    );
  }
  return (
    <div className="caseSchematic" aria-hidden="true">
      <svg viewBox="0 0 320 156">
        <rect x="36" y="34" width="58" height="74" rx="6" className="nodeMuted" />
        <line x1="46" y1="54" x2="84" y2="54" className="schematicRule" />
        <line x1="46" y1="68" x2="78" y2="68" className="schematicRule" />
        <line x1="46" y1="82" x2="82" y2="82" className="schematicRule" />
        <line x1="46" y1="96" x2="70" y2="96" className="schematicRule" />

        <line x1="100" y1="71" x2="126" y2="71" className="schematicArrow" />
        <rect x="132" y="44" width="56" height="54" rx="6" className="nodeAccent" />
        <line x1="194" y1="71" x2="220" y2="71" className="schematicArrow" />

        <rect x="226" y="34" width="58" height="20" rx="4" className="nodeCool" />
        <rect x="226" y="61" width="58" height="20" rx="4" className="nodeCool" />
        <rect x="226" y="88" width="58" height="20" rx="4" className="nodeCool" />

        <text x="65" y="130" textAnchor="middle" className="schematicLabel">
          Multi-page PDF
        </text>
        <text x="160" y="130" textAnchor="middle" className="schematicLabel">
          OCR · RAG
        </text>
        <text x="255" y="130" textAnchor="middle" className="schematicLabel">
          Structured JSON
        </text>
      </svg>
      <span className="schematicTag">Document extraction &amp; OCR benchmark</span>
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
  const [midScroll, setMidScroll] = useState(false);

  return (
    <div className="folio orbit" data-midscroll={midScroll ? "true" : "false"}>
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
            title="Contact Shaam for co-ops starting May 2027"
          >
            <span className="statusPrefix">Available:&nbsp;</span>Co-ops
            starting May ’27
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
          setMidScroll(
            list.scrollTop > 360 &&
              list.scrollTop + list.clientHeight < list.scrollHeight - 280,
          );
          const edge = list.scrollTop + Math.min(180, list.clientHeight * 0.28);
          let current = 0;
          for (const section of list.querySelectorAll<HTMLElement>(
            "[data-section]",
          )) {
            const top =
              section.offsetParent === list
                ? section.offsetTop
                : section.offsetTop - list.offsetTop;
            if (top > edge) break;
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
              <div className="heroEyebrow">
                {profile.name} · UBC BSc Statistics + MM · Dean’s List
              </div>
              <h1>
                Applied AI, statistical rigor, and product judgment, built to
                ship<span>.</span>
              </h1>
              <p>
                AI Analyst Co-op at the BC Ministry of Citizens’ Services.
                Available for co-ops starting May 2027 across Data Science,
                Applied AI, ML Engineering, and Product/Tech Consulting.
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
                width="144"
                height="144"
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
                title="Opens resumé PDF in a new tab"
                onClick={() => {
                  try {
                    track("cta_click", { action: "resume" });
                  } catch {}
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 2H5v20h14V7zM14 2v6h5M8 12h8M8 16h6" />
                </svg>
                Resumé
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

            <div className="heroDirect">
              <span>Email:</span>
              <a href={"mailto:" + profile.email} title="Send email to Shaam">
                {profile.email}
              </a>
            </div>

            <div className="heroExplore">
              <button className="link quickTour" onClick={() => open(tour)}>
                Take the 60-second role brief →
              </button>
              <button className="link quickTour" onClick={close}>
                Drive the 3D city →
              </button>
            </div>
          </div>
        </section>

        <section data-section="1" aria-label="Selected work">
          <h2>Selected work</h2>
          <div className="careerLinks">
            <button className="course-link" onClick={() => open(timeline)}>
              Career timeline →
            </button>
            <button className="course-link" onClick={() => open(6, true)}>
              UBC coursework →
            </button>
          </div>

          <div className="workList">
            {featuredProjects.map((item) => (
              <article key={item.id} className="workCard">
                <div className="workMedia">
                  <Organization index={item.studyId} />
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
                              track("cta_click", {
                                action: "dssg_presentation",
                              });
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
                            <span className="visualBadge">
                              {item.imageLabel}
                            </span>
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
                </div>
                <div className="caseContent">
                  <div className="caseMeta">
                    <small>
                      {item.org} · {item.roleTitle}
                    </small>
                    <time className="roleDate">{item.date}</time>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="caseIntro">{item.summary}</p>
                  <p className="caseOutcome">{item.outcome}</p>
                  <p className="caseTools">{item.tools}</p>
                  <div className="caseLinks">
                    <button
                      aria-label={`Read case study for ${item.title}`}
                      onClick={() => open(item.studyId, true)}
                    >
                      Read case study →
                    </button>
                    {item.accessLabel && (
                      <span className="accessBadge">{item.accessLabel}</span>
                    )}
                    {item.links.map((slug) => {
                      const shortLabels: Partial<Record<string, string>> = {
                        "mortgage-pdf-field-extraction": "Mortgage RAG",
                        "ocr-engine-comparison": "OCR benchmark",
                        "pdf-layout-aware-extraction": "PDF layout",
                      };
                      return (
                        <a
                          key={slug}
                          target="_blank"
                          rel="noopener noreferrer"
                          href={projectUrl(slug)}
                          title={`Opens ${slug} on GitHub in a new tab`}
                        >
                          {shortLabels[slug] ?? repos[slug]?.[0] ?? slug} ↗
                        </a>
                      );
                    })}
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
                    {item.studyId === 1 && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={dssg}
                        title="Opens UBC DSSG 2026 in a new tab"
                      >
                        UBC DSSG 2026 ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="groupTitle leadership">Campus leadership</h3>
          <div className="leadershipGrid">
            <article className="leadershipCard">
              <Organization index={3} />
              <div className="leadershipBody">
                <small>{beyond[0][1]}</small>
                <h4>{beyond[0][0]}</h4>
                <p>{beyond[0][2]}</p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://shcs.ubc.ca/about/"
                  title="Opens in a new tab"
                >
                  UBC Student Housing ↗
                </a>
              </div>
            </article>
            <article className="leadershipCard">
              <Organization index={4} />
              <div className="leadershipBody">
                <small>{beyond[1][1]}</small>
                <h4>{beyond[1][0]}</h4>
                <p>{beyond[1][2]}</p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.ubcdsci.com/"
                  title="Opens in a new tab"
                >
                  Club website ↗
                </a>
              </div>
            </article>
          </div>
        </section>

        <section data-section="2" aria-label="Projects">
          <h2>Selected projects</h2>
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
                    <EvidenceGraphic id={i + 3} compact />
                  )}
                </div>
                <div className="caseMeta">
                  <small>{entry.org}</small>
                  <time className="roleDate">{entry.date}</time>
                </div>
                <h3>{entry.title}</h3>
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
              </article>
            ))}
          </div>

          <div className="projectFooterLinks">
            <button className="link" onClick={() => open(13)}>
              Explore the project gallery →
            </button>
            <p className="certNote">
              <GoogleCertificate />
            </p>
          </div>
          <details className="archive">
            <summary>More repositories &amp; other builds</summary>
            <Repositories open={(i) => open(i, i < 6)} />
          </details>
        </section>

        <div data-section="3">
          <Stack />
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
          title="Opens resumé PDF in a new tab"
        >
          Resumé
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
