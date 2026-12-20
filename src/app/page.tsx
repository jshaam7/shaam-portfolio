import City from "./city";

import { profile as p } from "../data/portfolio";
function Social() {
  return (
    <div className="social">
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={p.github}
        title="Opens in a new tab"
      >
        GitHub ↗
      </a>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={p.linkedin}
        title="Opens in a new tab"
      >
        LinkedIn ↗
      </a>
    </div>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <small>Contact</small>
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
          <small>About</small>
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
          <p>
            Outside work, I play competitive cricket with Meraloma and lead the
            UBC Data Science Club.
          </p>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="link"
            href="https://www.instagram.com/jshaam7/"
            title="Opens in a new tab"
          >
            Instagram · @jshaam7 ↗
          </a>
        </section>,
        null,
        <Footer key="contact" />,
      ]}
    />
  );
}
