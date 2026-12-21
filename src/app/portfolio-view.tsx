"use client";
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
  return (
    <div className="folio">
      <div className="folio-top">
        <button onClick={close}>
          <span className="fullLabel">Explore </span>3D city →
        </button>
        <ThemeSwitch />{" "}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="/resume.pdf"
          title="Opens in a new tab"
        >
          Résumé ↗
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={profile.linkedin}
          title="Opens in a new tab"
        >
          LinkedIn ↗
        </a>
      </div>
      <nav aria-label="Portfolio sections">
        {sections.map((name, i) => (
          <button key={name} aria-pressed={tab === i} onClick={() => setTab(i)}>
            <span className="fullLabel">{name}</span>
            <span className="shortLabel">
              {["Home", "Work", "Projects", "Stack", "About"][i]}
            </span>
          </button>
        ))}
      </nav>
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
                I turn complex data into better decisions.
              </p>
              <p>
                I use AI and statistics to help the BC government assess which
                applications to keep or improve. At UBC, I built tools to help
                researchers decide when they can trust synthetic data.
              </p>
              <Impact open={open} />
              <div className="actions">
                <button className="btn" onClick={() => open(tour)}>
                  Recruiter mode · 60s
                </button>
                <button className="link" onClick={() => open(11)}>
                  Get in touch
                </button>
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
                  title="Opens in a new tab"
                >
                  UBC · BSc Statistics + Master of Management (B+MM) ↗
                </a>
              </figcaption>
            </figure>
          </div>
          <button className="nextSection" onClick={() => setTab(1)}>
            View experience ↓
          </button>
        </section>
        {[1, 2].map((tab) => (
          <section key={tab} data-section={tab} aria-label={sections[tab]}>
            <h2>{tab === 2 ? "Featured projects" : sections[tab]}</h2>
            {tab === 1 && (
              <>
                <button className="course-link" onClick={() => open(timeline)}>
                  Career timeline →
                </button>
                <button className="course-link" onClick={() => open(6, true)}>
                  UBC coursework →
                </button>
              </>
            )}

            <div
              className={tab === 1 ? "folio-grid experienceList" : "folio-grid"}
            >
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
                  {entry.id === "bc" && (
                    <p className="govDetail">
                      I compare application descriptions using text similarity
                      and clustering, then flag potential overlaps for owners to
                      review alongside cost, technical risk and service
                      dependencies.
                    </p>
                  )}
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
          {about}
          {contact}
        </div>
      </div>
    </div>
  );
}

function Impact({ open }: { open: (id: number, story: boolean) => void }) {
  return (
    <div className="impact">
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
