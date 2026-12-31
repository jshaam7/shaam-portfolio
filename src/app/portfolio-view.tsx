"use client";
import dynamic from "next/dynamic";
import { track } from "@vercel/analytics";
import { CopyEmail } from "./copy-email";
import { useState } from "react";
import AmbientField from "./ambient-field";
import { ProjectPreview } from "./evidence";
import { GoogleCertificate, IcdlCertificate } from "./coursework";
import {
  dssg,
  featuredProjects,
  projects,
  beyond,
  profile,
  projectUrl,
} from "../data/portfolio";
import { ThemeSwitch, Organization } from "./identity";
import { tour } from "./stories";
import Stack from "./stack";
import Repositories from "./repositories";

const Portrait = dynamic(() => import("./portrait"), { ssr: false });

function Highlights({ text }: { text: string }) {
  return text.split(/(2,112|80%|1[.]3 million|200-page|200[+]|150[+]|[$]8,000)/).map((part, i) =>
    i % 2 ? <strong key={i}>{part}</strong> : part
  );
}

const sections = ["Home", "Experience", "Projects", "Stack", "About"];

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
            Owner review
          </text>
        </svg>
        <span className="schematicTag">Matching application records</span>
      </div>
    );
  }
  return (
    <div className="caseSchematic" aria-hidden="true">
      <svg viewBox="0 0 320 156">
        <g strokeLinejoin="round" strokeWidth="1.4">
          <path className="schematicRule" d="M85 76H235" />
          {[12, 6, 0].map(dy => (
            <g key={dy} transform={`translate(0 ${dy})`}>
              <path d="M22 69 57 48 105 75 70 96Z" fill="var(--surface)" stroke="var(--control)" />
              <path d="M22 69 70 96 105 75V79L70 100 22 73Z" fill="var(--layer)" stroke="var(--control)" />
            </g>
          ))}
          <path d="M46 64l29 16M40 68l21 12M53 60l29 16" className="schematicRule" />
          <path d="M118 76 160 52 202 76 160 100Z" fill="var(--surface)" stroke="var(--control)" />
          <path d="M118 76 160 100 202 76V87L160 111 118 87Z" fill="var(--cool-soft)" stroke="var(--control)" />
          <path d="M160 100v11M124 84l16 9" className="schematicRule" />
          <path d="M128 80V37L163 17V60M139 86V43L174 23V66" stroke="var(--control)" fill="var(--layer)" />
          <path d="M128 37 139 43 174 23 163 17Z" stroke="var(--control)" fill="var(--surface)" />
          <path d="M145 47 169 33V70L145 84Z" fill="var(--tint)" stroke="var(--accent)" />
          <path d="M145 84 169 70 190 82 166 96Z" fill="var(--tint)" stroke="var(--accent)" />
          {[0, 20, 40].map(y => (
            <g key={y} transform={`translate(0 ${y})`}>
              <rect x="223" y="39" width="66" height="16" rx="3" fill="var(--surface)" stroke="var(--control)" />
              <circle cx="232" cy="47" r="3" fill="var(--accent)" />
              <path d="M241 47h37" className="schematicRule" />
            </g>
          ))}
        </g>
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
      <span className="schematicTag">
        Document extraction &amp; OCR benchmark
      </span>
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
          SJ<span>Explore city</span>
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
        onClick={(event) => {
          const target = event.target;
          if (!(target instanceof Element) || target.closest("button, a, input, summary, select, textarea, video") ||
              event.defaultPrevented || !window.getSelection()?.isCollapsed) return;
          const card = target.closest(".workCard, .analysisCard, .leadershipCard, .repo-grid article.row");
          card?.querySelector<HTMLElement>(".caseLinks button, .leadershipBody a, .repoActions button")?.click();
        }}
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
              <h1>
                Hi, I’m Shaam<span>.</span>
              </h1>
              <p>
                I’m an AI Analyst Co&#8209;op at BC’s Ministry of Citizens’
                Services and Technology. I help teams decide which software to
                keep, combine or retire.
              </p>
              <p>
                I’m looking for co-ops in data science, AI, machine learning,
                product or consulting.
              </p>
            </div>
            <div className="heroProfile">
              <button
                className="orbitAvatar"
                aria-label="Open interactive particle portrait of Shaam"
                onClick={() => showPortrait(true)}
              >
                <img
                  src="/speaking.webp"
                  width="240"
                  height="240"
                  alt={profile.name}
                />
                <span className="portraitHint" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    {[4, 12, 20].map(x => [4, 12, 20].map(y => (
                      <circle key={x * 24 + y} cx={x} cy={y} r={x === 12 || y === 12 ? 2.6 : 1.4} />
                    )))}
                  </svg>
                  <span>Interactive portrait</span>
                </span>
              </button>
              <div className="heroDegree">
                <span className="ubcCrest" aria-hidden="true" />
                <span><strong>UBC · </strong>BSc Statistics &amp; Master of Management</span>
              </div>
              <div className="heroCredentials">
                <strong>Certifications</strong>
                <GoogleCertificate compact />
                <IcdlCertificate compact />
              </div>
            </div>
            <div className="orbitActions">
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
                <span><span className="viewVerb">View </span>résumé</span>
              </a>
              <CopyEmail />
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
                onClick={() => {
                  try {
                    track("cta_click", { action: "github" });
                  } catch {}
                }}
              >
                <span className="githubMark" aria-hidden="true" />
                <span className="actionText">GitHub</span>
              </a>
            </div>
            <div className="heroExplore">
              <button className="link quickTour" onClick={() => open(tour)}>
                60-second recruiter tour →
              </button>
              <button className="link quickTour mobileCity" onClick={close}>
                Explore city
              </button>
            </div>
          </div>
        </section>

        <section data-section="1" aria-label="Experience">
          <h2>Experience</h2>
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
                  <h3><Highlights text={item.title} /></h3>
                  <p className="caseIntro">
                    <Highlights text={item.summary} /> {item.outcome}
                  </p>

                  <div className="caseLinks">
                    <button
                      aria-label={`Read case study for ${item.title}`}
                      onClick={() => open(item.studyId, true)}
                    >
                      Read case study
                    </button>
                    {item.studyId === 1 && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={dssg}
                        title="Opens UBC DSSG 2026 in a new tab"
                      >
                        UBC DSSG 2026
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
                <p><Highlights text={beyond[0][2]} /></p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://shcs.ubc.ca/about/"
                  title="Opens in a new tab"
                >
                  UBC Student Housing
                </a>
              </div>
            </article>
            <article className="leadershipCard">
              <Organization index={4} />
              <div className="leadershipBody">
                <small>{beyond[1][1]}</small>
                <h4>{beyond[1][0]}</h4>
                <p><Highlights text={beyond[1][2]} /></p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.ubcdsci.com/"
                  title="Opens in a new tab"
                >
                  Club website
                </a>
              </div>
            </article>
          </div>
          <button className="course-link" onClick={() => open(6, true)}>
            UBC coursework
          </button>
        </section>

        <section data-section="2" aria-label="Projects">
          <h2>Projects</h2>
          <div className="analysisRow">
            {projects.map((entry, i) => (
              <article key={entry.id} className="analysisCard">
                <ProjectPreview id={entry.id} />
                <div className="caseMeta">
                  <small>{entry.org}</small>
                  <time className="roleDate">{entry.date}</time>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.intro}</p>

                <div className="caseLinks">
                  <button
                    aria-label={`View project details for ${entry.title}`}
                    onClick={() => open(i + 3, true)}
                  >
                    View project
                  </button>
                  {entry.links[0] && (
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={projectUrl(entry.links[0])}
                      title="Opens GitHub repository in a new tab"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            ))}
            <article className="analysisCard">
              <a className="networkZoom" href="/networking-preview.png" target="_blank" rel="noopener noreferrer" aria-label="Enlarge the directory and organizer dashboard preview in a new tab">
                <img className="networkPreview" src="/networking-preview.png"
                alt="Career Connections homepage and the organizer dashboard with profile review filters"
                width="1200" height="500" loading="lazy" />
              </a>
              <div className="caseMeta">
                <small>UBC · Totem Park Networking Night</small>
                <time className="roleDate">Nov 2026</time>
              </div>
              <h3>Career Connections</h3>
              <p>
                Organizers can edit, approve or hide profiles in the dashboard without waiting for a developer.
              </p>
              <div className="caseLinks">
                <button aria-label="View project details for Career Connections" onClick={() => open(22, true)}>View project</button>
                <a href="https://ubcnetworking.netlify.app/" target="_blank" rel="noopener noreferrer">Visit site</a>
              </div>
            </article>
          </div>

          <div className="projectFooterLinks">
            <button className="link" onClick={() => open(13)}>
              Explore the project gallery →
            </button>
          </div>
          <details className="archive">
            <summary>More repositories</summary>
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
            <span>Explore my 3D city</span>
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
