import City from "./city";
import { profile as p } from "../data/portfolio";

function Footer() {
  return (
    <footer className="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          I’m based in Vancouver and available for co-ops starting May 2027.
        </p>
        <p className="contactEmail">
          <a href={"mailto:" + p.email} title="Send email to Shaam">
            {p.email}
          </a>
        </p>
        <div className="storyButtons">
          <a href={"mailto:" + p.email}>Email me</a>
          <a
            href={p.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="Opens in a new tab"
          >
            LinkedIn
          </a>
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            title="Opens in a new tab"
          >
            GitHub
          </a>
          <a download href="/resume.pdf">
            Download résumé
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
          <h2>{p.name}</h2>
          <div className="two">
            <div>
              <h3>Education</h3>
              <p className="degree">BSc Statistics + Master of Management (B+MM), UBC</p>
              <p>Expected December 2028 · Dean’s List 2024–25</p>
            </div>
            <div>
              <h3>How I work</h3>
              <p>
                Leading student communities as UBC Data Science Club President
                and Senior Residence Advisor shaped how I communicate under
                pressure: stay calm, listen first, and make the next step clear.
              </p>
              <p>
                I love how fast a cricket match can change. My batting partner and I
                read the pitch, watch the field and talk between balls. Figuring
                out together when to take a risk is my favourite part of the game.
              </p>
            </div>
          </div>
        </section>,
        null,
        <Footer key="contact" />,
      ]}
    />
  );
}
