import City from "./city";

import { profile as p } from "../data/portfolio";
function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <small>Contact</small>
        <h2>Let’s build something meaningful.</h2>
        <p>
          I’m looking for Summer 2027 opportunities where I can combine
          analytical thinking, technical execution and business strategy.
        </p>
        <div className="storyButtons">
          <a href={"mailto:" + p.email}>Email me ↗</a>
          <a
            href={p.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="Opens in a new tab"
          >
            LinkedIn ↗
          </a>
          <a download href="/resume.pdf">
            Download résumé ↓
          </a>
        </div>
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
          <h3>How I lead</h3>
          <p>
            As president of UBC’s Data Science Club, I bring industry speakers
            and 150+ members together for workshops. In residence, I led five
            advisors supporting 200+ students through everyday concerns and
            emergencies.
          </p>
          <p>
            Playing competitive cricket with Meraloma taught me when to take the
            lead and when to give a teammate room to make the call.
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
