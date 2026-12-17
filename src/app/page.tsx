import City from "./city";
import { Header, Metrics } from "./live";
import {
  profile as p,
  work,
  projects,
  repos,
  Entry,
  skills,
  beyond,
} from "../data/portfolio";
function Social() {
  return (
    <div className="social">
      <a href={p.github}>GitHub ↗</a>
      <a href={p.linkedin}>LinkedIn ↗</a>
    </div>
  );
}
function Card({ item: i }: { item: Entry }) {
  return (
    <article id={i.id}>
      <small>{i.date}</small>
      <div>
        <h3>{i.title}</h3>
        <b>{i.org}</b>
        <p>{i.intro}</p>
        <details>
          <summary>View details</summary>
          {i.detail.map((d) => (
            <p key={d}>{d}</p>
          ))}
          {i.links.map((k) => (
            <a className="link" key={k} href={p.github + "/" + k}>
              {repos[k][0]} on GitHub ↗
            </a>
          ))}
        </details>
        {i.tools && <div className="tools">{i.tools}</div>}
      </div>
    </article>
  );
}
function Timeline() {
  return (
    <section id="work">
      <small>01 / Experience</small>
      <h2>Selected work</h2>
      {work.map((i) => (
        <Card key={i.title} item={i} />
      ))}
    </section>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <small>05 / Contact</small>
        <h2>Get in touch</h2>
        <p>
          Have a co-op opportunity or a project in mind? I’d love to hear about
          it.
        </p>
        <a className="email" href={"mailto:" + p.email}>
          {p.email} ↗
        </a>
        <Social />
        <a download href="/resume.pdf">
          Download resume ↓
        </a>
        <small>Last updated {p.updated}</small>
      </div>
    </footer>
  );
}
export default function Page() {
  return (
    <div id="top">
      <Header />
      <main className="wrap">
        <div className="intro">
          <div>
            <small className="name">{p.name}</small>
            <h1>
              I turn data into <em>decisions.</em>
            </h1>
            <p>
              UBC B+MM · BSc Statistics + Master of Management
              <br />
              Seeking co-ops in data science, analytics, AI/ML, product and
              technology consulting.
            </p>
          </div>
          <div>
            <div className="actions">
              <a className="btn primary" href="#work">
                Explore my work ↓
              </a>
              <a className="btn" href="#contact">
                Get in touch ↗
              </a>
            </div>
            <Social />
          </div>
        </div>
        <City />
        <Metrics />
        <Timeline />
        <section id="projects">
          <small>02 / Projects</small>
          <h2>Selected projects</h2>
          <div className="grid">
            {projects.map((i) => (
              <Card key={i.title} item={i} />
            ))}
          </div>
          <h3>GitHub projects</h3>
          {Object.entries(repos).map(([key, [name, tech, text]]) => (
            <a key={key} className="row" href={p.github + "/" + key}>
              <b>{name}</b>
              <span>{text}</span>
              <span>{tech} ↗</span>
            </a>
          ))}
          <a className="link" href={p.github}>
            More on GitHub ↗
          </a>
        </section>
        <section id="about">
          <small>03 / About</small>
          <h2>How I work</h2>
          <div className="two">
            <div>
              <b>University of British Columbia · B+MM</b>
              <p>
                BSc Statistics + Master of Management
                <br />
                Expected December 2028 · Dean’s List 2024–2025
              </p>
              <p>
                Statistics taught me to question what a comparison can show.
                Management makes me ask who will use it. At UBC, that meant
                going beyond analyzing household surveys and building an app
                researchers could use to check synthetic data themselves.
              </p>
              <p>
                I’m looking for co-ops and internships in data science,
                analytics, AI/ML, product and technology consulting.
              </p>
            </div>
            <div>
              <h3>How I approach a problem</h3>
              <ol>
                {[
                  "Clarify the decision someone needs to make.",
                  "Understand the data, its limits and who’s affected.",
                  "Build and compare practical approaches.",
                  "Test the results and explain their limits.",
                  "Give the team something they can use.",
                ].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </div>
          </div>
          <h3>Technical skills</h3>
          {Object.entries(skills).map(([k, v]) => (
            <div className="row" key={k}>
              <b>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </section>
        <section id="beyond-work">
          <small>04 / Beyond work</small>
          <h2>Community & sport</h2>
          <div className="grid">
            {beyond.map(([title, org, text], i) => (
              <article key={title} id={["housing", "club", "cricket"][i]}>
                <small>
                  {i === 2 ? "🏏 " : ""}
                  {org}
                </small>
                <h3>{title}</h3>
                <p>{text}</p>
                {i === 2 && p.cricket && (
                  <a href={p.cricket}>BCMCL player profile ↗</a>
                )}
              </article>
            ))}
          </div>
          <div className="stories">
            <article>
              <img
                loading="lazy"
                src="/campus.webp"
                alt="Clock tower at UBC Vancouver"
              />
              <div>
                <small>On campus</small>
                <h3>Learning together</h3>
                <p>
                  At UBC, students can find a mentor, join a workshop or meet
                  teammates for a data science competition.
                </p>
                <a href="https://www.ubcdsci.com/">UBC Data Science Club ↗</a>{" "}
                <a className="link" href="https://www.instagram.com/ubcdsci/">
                  @ubcdsci ↗
                </a>
                <a
                  className="credit"
                  href="https://commons.wikimedia.org/wiki/File:Vancouver_ubc_clock.jpg"
                >
                  Photo by PerryPlanet · Public domain
                </a>
              </div>
            </article>
            <article>
              <img
                loading="lazy"
                src="/cricket.webp"
                alt="Red cricket ball on grass"
              />
              <div>
                <small>Around Vancouver</small>
                <h3>Cricket in the city</h3>
                <p>
                  Explore campus drop-ins and The Overcast podcast at UBC, or
                  discover club cricket in Kitsilano.
                </p>
                <a href="https://linktr.ee/Ubccricketclub">
                  AMS Cricket Club ↗
                </a>{" "}
                · <a href="https://www.meralomacricket.com/">Meraloma ↗</a>{" "}
                <div className="link">
                  <a href="https://www.instagram.com/amsubccricketclub/">
                    @amsubccricketclub ↗
                  </a>{" "}
                  ·{" "}
                  <a href="https://www.instagram.com/meralomacricket/">
                    @meralomacricket ↗
                  </a>
                </div>
                <a
                  className="credit"
                  href="https://commons.wikimedia.org/wiki/File:Cricket_ball_on_grass.jpg"
                >
                  Photo by Matthew Bowden · www.digitallyrefreshing.com
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
