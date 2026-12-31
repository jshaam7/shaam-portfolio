export const tracks = [
  {
    name: "AI engineering",
    caption: "How do I turn a model into software people can rely on?",
    courses: [
      [
        "MATH 307",
        "Applied Linear Algebra",
        "Represent features as vectors and solve matrix problems.",
        "mathv-307-applied-linear-algebra",
      ],
      [
        "CPSC 210",
        "Software Construction",
        "Design testable components for a data pipeline.",
        "cpscv-210-software-construction",
      ],
      [
        "MATH 340",
        "Introduction to Linear Programming",
        "Choose an optimal allocation under resource constraints.",
        "mathv-340-introduction-linear-programming",
      ],
    ],
  },
  {
    name: "Data science",
    caption:
      "How can I tell whether a model or experiment supports a decision?",
    courses: [
      [
        "STAT 301",
        "Statistical Modelling for Data Science",
        "Compare models for prediction and interpretation.",
        "statv-301-statistical-modelling-data-science",
      ],
      [
        "STAT 306",
        "Finding Relationships in Data",
        "Assess how several predictors relate to an outcome.",
        "statv-306-finding-relationships-data",
      ],
      [
        "STAT 201",
        "Statistical Inference for Data Science",
        "Quantify uncertainty and test a proposed effect.",
        "statv-201-statistical-inference-data-science",
      ],
    ],
  },
  {
    name: "Product & consulting",
    caption:
      "Whose needs are we measuring, and how should we act on the evidence?",
    courses: [
      [
        "COMM 420",
        "Marketing",
        "Evaluate a market and position a product for customers.",
        "commv-420-marketing",
      ],
      [
        "STAT 344",
        "Sample Surveys",
        "Identify sampling bias before acting on customer feedback.",
        "statv-344-sample-surveys",
      ],
      [
        "COMM 220",
        "Business Communications",
        "Write a clear recommendation for decision makers.",
        "commv-220-business-communications",
      ],
    ],
  },
];
export function Courses({ index }: { index: number }) {
  return (
    <div className="courses">
      {tracks[index].courses.map(([code, title, use, path]) => (
        <div className="row" key={code}>
          <small>{code}</small>
          <a
            href={
              "https://vancouver.calendar.ubc.ca/course-descriptions/courses/" +
              path
            }
            target="_blank"
            rel="noreferrer"
            title="Opens in a new tab"
          >
            {title} ↗
          </a>
          <span>{use}</span>
        </div>
      ))}
    </div>
  );
}
export function Credentials() {
  return (
    <div className="credentials">
      <div>
        <b>UBC Science Dean’s List · 2024–25</b>
        <p>
          For my BSc in Statistics, this honour recognizes a Winter Session
          average of at least 80% while meeting UBC Science’s course load
          requirements and passing every course.
        </p>
      </div>
      <h4>Certifications</h4>
      <GoogleCertificate />
      <IcdlCertificate />
    </div>
  );
}

export function IcdlCertificate({ compact = false } = {}) {
  return (
      <a
        href="https://profile.icdlasia.org/fcd55cd7-e801-4bfa-bb56-c66886f2899c#acc.Opwsz8GT"
        target="_blank"
        rel="noreferrer"
        title="Opens in a new tab"
      >
        <img src="/org/icdl.png" alt="ICDL" width="34" height="18" />{" "}
        {compact ? "Digital Literacy ↗" : "International Certification in Digital Literacy ↗"}
      </a>

  );
}

export function GoogleCertificate({ compact = false } = {}) {
  return (
    <a
      href="https://www.coursera.org/account/accomplishments/professional-cert/EVO50B6RWPOP"
      target="_blank"
      rel="noreferrer"
      title="Opens in a new tab"
    >
      <img
        src="/org/google.svg"
        alt=""
        width="18"
        height="18"
        style={{ verticalAlign: "middle" }}
      />{" "}
      {compact ? "Google Data Analytics ↗" : "Google Data Analytics Professional Certificate ↗"}
    </a>
  );
}
