import { skills } from "../data/portfolio";
const icons: Record<string, string> = {
  "scikit-learn": "scikitlearn",
  Airflow: "apacheairflow",
  SQL: "",
  "Power BI": "",
  Tableau: "",
};
export default function Stack() {
  return (
    <section className="tools">
      <h2>Tech stack</h2>
      {Object.entries(skills).map(([group, tools]) => (
        <section key={group}>
          <h3>{group}</h3>
          <div>
            {tools.split(", ").map((tool) => {
              const icon = icons[tool] ?? tool.toLowerCase();
              return (
                <div key={tool} className="tool">
                  <div className="mark">
                    {icon ? (
                      <img alt="" src={"/tech/" + icon + ".svg"} />
                    ) : tool === "SQL" ? (
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path fill="#2672bb" d="M5 10v27a19 8 0 0 0 38 0V10Z" />
                        {[10, 22, 34].map((y) => (
                          <path
                            key={y}
                            d={`M5 ${y}a19 8 0 0 0 38 0`}
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                          />
                        ))}
                        <ellipse cx="24" cy="9" rx="19" ry="7" fill="#40a9de" />
                      </svg>
                    ) : tool === "Power BI" ? (
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        {["#f5c01b", "#e5a00c", "#ffc729"].map((c, i) => (
                          <rect
                            key={c}
                            x={29 - i * 12}
                            width="15"
                            height={44 - i * 10}
                            y={2 + i * 10}
                            rx="3"
                            fill={c}
                          />
                        ))}
                      </svg>
                    ) : (
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        {[
                          "#3b7fb0",
                          "#ee982c",
                          "#bc3843",
                          "#619ccc",
                          "#314a77",
                          "#e07b32",
                          "#275888",
                          "#bc3843",
                          "#4796aa",
                        ].map((c, i) => (
                          <path
                            key={i}
                            transform={`translate(${10 + (i % 3) * 14} ${10 + Math.floor(i / 3) * 14})`}
                            d="M-6 0H6M0 -7V7"
                            stroke={c}
                            strokeWidth="2.6"
                          />
                        ))}
                      </svg>
                    )}
                  </div>
                  {tool}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
