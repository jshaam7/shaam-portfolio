import { skills } from "../data/portfolio";

const icons: Record<string, string> = {
  Python: "python",
  PyTorch: "pytorch",
  R: "r",
  PostgreSQL: "postgresql",
  "scikit-learn": "scikitlearn",
  Pandas: "pandas",
  NumPy: "numpy",
  Docker: "docker",
  GitHub: "github",
  Bash: "bash",
  Java: "java",
};

const skillStudy: Record<string, number> = {
  Python: 0,
  "LoRA fine-tuning": 0,
  "RAG / LlamaIndex": 2,
  HuggingFace: 0,
  Unsloth: 0,
  OCR: 2,
  "Sentence Transformers": 1,
  R: 1,
  LightGBM: 1,
  "R Shiny": 1,
  PostgreSQL: 0,
  Neo4j: 0,
  Tableau: 3,
  Docker: 0,
  PyMuPDF: 2,
  Java: 23,
  "React / TypeScript": 22,
};

export default function Stack({
  open,
}: {
  open?: (id: number, story?: boolean) => void;
}) {
  return (
    <section className="tools">
      <h2>Tech stack</h2>
      {open && (
        <p className="stackLead">
          Select any accented tool (→) to inspect the project where I used it.
        </p>
      )}
      {Object.entries(skills).map(([group, tools]) => (
        <section key={group}>
          <h3>{group}</h3>
          <div className="stackGroup">
            {tools.map((tool) => {
              const icon = icons[tool];
              const target = skillStudy[tool];
              const content = (
                <>
                  {icon ? (
                    <span className="mark" aria-hidden="true">
                      <img
                        alt=""
                        width="20"
                        height="20"
                        loading="lazy"
                        src={"/tech/" + icon + ".svg"}
                      />
                    </span>
                  ) : null}
                  <span>{tool}</span>
                </>
              );

              if (open && target !== undefined) {
                return (
                  <button
                    key={tool}
                    type="button"
                    className="tool toolLink"
                    title={`See ${tool} in project details`}
                    onClick={() => open(target, target < 6)}
                  >
                    {content}
                    <span className="toolCue" aria-hidden="true">
                      →
                    </span>
                  </button>
                );
              }
              return (
                <div key={tool} className="tool">
                  {content}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
