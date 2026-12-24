import { skills } from "../data/portfolio";

const icons: Record<string, string> = {
  Python: "python",
  PyTorch: "pytorch",
  HuggingFace: "huggingface",
  TensorFlow: "tensorflow",
  "scikit-learn": "scikitlearn",
  OpenCV: "opencv",
  R: "r",
  PostgreSQL: "postgresql",
  Neo4j: "neo4j",
  Pandas: "pandas",
  NumPy: "numpy",
  Docker: "docker",
  GitHub: "github",
  TypeScript: "typescript",
  React: "react",
  Java: "java",
  Bash: "bash",
};

function ToolGraphic({ tool }: { tool: string }) {
  const icon = icons[tool];
  if (icon) {
    return (
      <img
        alt=""
        width="36"
        height="36"
        loading="lazy"
        src={"/tech/" + icon + ".svg"}
      />
    );
  }

  if (tool === "SQL") {
    return (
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
    );
  }

  return (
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
  );
}

export default function Stack() {
  return (
    <section className="tools">
      <h2>Tech stack</h2>
      {Object.entries(skills).map(([group, tools]) => (
        <section key={group}>
          <h3>{group}</h3>
          <div className="stackGroup">
            {tools.map((tool) => (
              <div key={tool} className="tool">
                <span className="mark" aria-hidden="true">
                  <ToolGraphic tool={tool} />
                </span>
                <span className="toolLabel">{tool}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
