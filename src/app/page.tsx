import City from "./city";

import { profile as p } from "../data/portfolio";
function Footer() {
  return (
    <footer className="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          Based in Vancouver. Available May–August 2027 for co-ops in data science, AI, product or
          consulting.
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
          <h2>{p.name}</h2>
          <div className="two">
            <div>
              <h3>University of British Columbia</h3>
              <p>
                <a href="https://www.sauder.ubc.ca/programs/dual-degrees/bachelor-and-master-management" target="_blank" rel="noopener noreferrer">BSc Statistics + Master of Management (B+MM) ↗</a>
                <br />
                Expected December 2028 · Dean’s List 2024–25
              </p>
              <p>
                As president of the UBC Data Science Club, I bring students and
                industry speakers together for workshops.
              </p>
            </div>
            <div>
              <h3>How I lead</h3>
              <p>
                I led five residence advisors supporting over 200 students. In
                an emergency, I learned to listen first, then give clear
                directions.
              </p>
            </div>
          </div>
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
