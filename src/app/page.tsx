import City from "./city";
import { profile as p } from "../data/portfolio";

function Footer() {
  return (
    <footer className="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          Based in Vancouver. Available for co-ops starting May 2027 in data
          science, applied AI, ML engineering, or product and tech consulting.
        </p>
        <p className="contactEmail">
          Email directly:{" "}
          <a href={"mailto:" + p.email} title="Send email to Shaam">
            {p.email}
          </a>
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
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            title="Opens in a new tab"
          >
            GitHub ↗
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
          <h2>About</h2>
          <div className="two">
            <div>
              <h3>Education &amp; focus</h3>
              <p>
                <a
                  href="https://www.sauder.ubc.ca/programs/dual-degrees/bachelor-and-master-management"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BSc Statistics + Master of Management (B+MM), UBC ↗
                </a>
                <br />
                Expected December 2028 · Dean’s List 2024–25
              </p>
              <p>
                Pairing statistics with management trains me to move from model
                validation to clear business decisions. For co-ops starting May
                2027, I want to join a data science, applied AI, ML engineering,
                or product/tech consulting team shipping measurable work where
                statistical rigor directly shapes product or operational
                outcomes.
              </p>
            </div>
            <div>
              <h3>Leadership</h3>
              <p>
                As President of the UBC Data Science Club, I organize technical
                workshops and bring industry speakers to campus.
              </p>
              <p>
                As a Senior Residence Advisor, I learned to stay calm in
                emergencies, listen first, and give clear direction when it
                matters.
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
