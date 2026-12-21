import City from "./city";

import { profile as p } from "../data/portfolio";
function Footer() {
  return (
    <footer className="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          Available May–August 2027 for co-ops in data science, AI, product or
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
          <h2>About me</h2>
          <div className="two">
            <div>
              <h3>UBC · Statistics and Management</h3>
              <p>
                BSc Statistics + Master of Management
                <br />
                Expected December 2028 · Dean’s List 2024–25
              </p>
              <p>
                At UBC, I built an app that lets researchers check whether
                synthetic data changes their conclusions.
              </p>
            </div>
            <div>
              <h3>How I lead</h3>
              <p>
                In residence, I learned to listen before giving directions in an
                emergency. Playing cricket for Meraloma taught me when to let a
                teammate make the call.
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
