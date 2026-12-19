import City from "./city";

import { Scorecards } from "./cricket";
import { profile as p, skills, beyond, posts } from "../data/portfolio";
function Social() {
  return (
    <div className="social">
      <a href={p.github}>GitHub ↗</a>
      <a href={p.linkedin}>LinkedIn ↗</a>
    </div>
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
          Download resumé ↓
        </a>
        <small>Last updated {p.updated}</small>
      </div>
    </footer>
  );
}
export default function Page() {
  return (
    <City
      panels={[
        null,
        <section key="about">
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
        </section>,
        <section key="community">
          <small>04 / Beyond work</small>
          <h2>Community & sport</h2>
          <a className="link" href={p.linkedin}>
            Find me on LinkedIn ↗
          </a>
          <a
            className="link"
            href="https://www.instagram.com/jshaam7/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram · @jshaam7 ↗
          </a>
          <div className="stories">
            <article>
              <a href="https://www.youtube.com/watch?v=o6oWk0pg4yk">
                <img
                  src="/midterm.webp"
                  alt="Sustainable Consumption Research, Data Validation and Analysis"
                />
                Watch my DSSG midterm presentation ↗
              </a>
            </article>
            {posts.map((post) => (
              <article key={post.url}>
                <a href={post.url}>
                  <img loading="lazy" src={post.image} alt={post.alt} />
                  {post.title} · LinkedIn ↗
                </a>
              </article>
            ))}
          </div>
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
          <details>
            <summary style={{ cursor: "pointer" }}>
              Cricket career · 104* high score · 14 wickets
            </summary>
            <Scorecards />
          </details>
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
        </section>,
        <Footer key="contact" />,
      ]}
    />
  );
}
