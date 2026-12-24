import City from "./city";
import { profile as p } from "../data/portfolio";

function Footer() {
  return (
    <footer className="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          Based in Vancouver. Reach out for co-op roles starting May 2027 or to
          walk through any project in detail.
        </p>
        <p className="contactEmail">
          Email directly:{" "}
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
            Download resumé ↓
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
                validation to clear business decisions, whether evaluating
                public software portfolios, validating survey data, or scoping
                product trade-offs.
              </p>
            </div>
            <div>
              <h3>How I work</h3>
              <p>
                Leading student communities as UBC Data Science Club President
                and Senior Residence Advisor shaped how I communicate under
                pressure: stay calm, listen first, and make the next step clear.
              </p>
              <p>
                Off the clock I play competitive cricket. My favourite part is
                reading the field before the next ball.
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
