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

  switch (tool) {
    case "SQL":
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

    case "Tableau":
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

    case "HuggingFace":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="23" r="18" fill="#ffd21e" />
          <ellipse cx="14.5" cy="24.5" rx="3.2" ry="2" fill="#f59e0b" opacity="0.55" />
          <ellipse cx="33.5" cy="24.5" rx="3.2" ry="2" fill="#f59e0b" opacity="0.55" />
          <path
            d="M15.5 19.5c1-2.2 3.5-2.2 4.5 0M28 19.5c1-2.2 3.5-2.2 4.5 0"
            fill="none"
            stroke="#1f2937"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M17.5 25.5c1.8 4 11.2 4 13 0"
            fill="none"
            stroke="#1f2937"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M8.5 31c1.2-2.8 4.4-3.4 6.3-1.4l2.2 2.4c1.4 1.5.5 4-1.5 4.2-3.5.3-6.6-1.8-7-5.2Z"
            fill="#f59e0b"
            stroke="#1f2937"
            strokeWidth="1.6"
          />
          <path
            d="M39.5 31c-1.2-2.8-4.4-3.4-6.3-1.4l-2.2 2.4c-1.4 1.5-.5 4 1.5 4.2 3.5.3 6.6-1.8 7-5.2Z"
            fill="#f59e0b"
            stroke="#1f2937"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "Unsloth":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="#0f766e" />
          <ellipse cx="24" cy="26" rx="14" ry="11.5" fill="#d1fae5" />
          <ellipse
            cx="16.5"
            cy="24.5"
            rx="5.2"
            ry="3.8"
            transform="rotate(-14 16.5 24.5)"
            fill="#065f46"
          />
          <ellipse
            cx="31.5"
            cy="24.5"
            rx="5.2"
            ry="3.8"
            transform="rotate(14 31.5 24.5)"
            fill="#065f46"
          />
          <circle cx="17.5" cy="24" r="1.8" fill="#ffffff" />
          <circle cx="30.5" cy="24" r="1.8" fill="#ffffff" />
          <ellipse cx="24" cy="28" rx="2.6" ry="1.8" fill="#064e3b" />
          <path
            d="M21 31.8c1.5 1.4 4.5 1.4 6 0"
            fill="none"
            stroke="#064e3b"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "LoRA fine-tuning":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="6" y="8" width="12" height="32" rx="3" fill="#1e293b" />
          <path
            d="M18 16h7m-7 16h7"
            stroke="#94a3b8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <polygon points="24,10 35,20 24,20" fill="#d97341" />
          <polygon points="24,28 35,28 24,38" fill="#f59e0b" />
          <rect x="36" y="16" width="7" height="16" rx="2.5" fill="#2563eb" />
          <circle cx="12" cy="16" r="2" fill="#e2e8f0" />
          <circle cx="12" cy="24" r="2" fill="#e2e8f0" />
          <circle cx="12" cy="32" r="2" fill="#e2e8f0" />
        </svg>
      );

    case "RAG / LlamaIndex":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="7" y="8" width="20" height="26" rx="4" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.2" />
          <path
            d="M12 16h10M12 21h10M12 26h7"
            stroke="#7c3aed"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="33" cy="29" r="9" fill="#ffffff" stroke="#ec4899" strokeWidth="2.6" />
          <path
            d="M39.5 35.5 43 39"
            stroke="#ec4899"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="33" cy="29" r="3.2" fill="#3b82f6" />
        </svg>
      );

    case "OCR":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M14 8H9a3 3 0 0 0-3 3v5m28-8h5a3 3 0 0 1 3 3v5M14 40H9a3 3 0 0 1-3-3v-5m28 8h5a3 3 0 0 0 3-3v-5"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M15.5 30 20 17h2l4.5 13M17 26h8"
            fill="none"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="26.5" r="3.5" fill="none" stroke="#0f172a" strokeWidth="2.4" />
          <path d="M35.5 23v7" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="8" y1="23.5" x2="40" y2="23.5" stroke="#d97341" strokeWidth="2.2" />
        </svg>
      );

    case "Sentence Transformers":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M13 15 35 15M13 33 35 33M13 15 35 33M13 33 35 15"
            stroke="#94a3b8"
            strokeWidth="1.8"
          />
          <circle cx="13" cy="15" r="5" fill="#4f46e5" />
          <circle cx="13" cy="33" r="5" fill="#06b6d4" />
          <circle cx="35" cy="15" r="5" fill="#06b6d4" />
          <circle cx="35" cy="33" r="5" fill="#4f46e5" />
          <circle cx="24" cy="24" r="4.2" fill="#d97341" />
        </svg>
      );

    case "LightGBM":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M24 11 13 24M24 11 35 24M13 24 8 36M13 24 19 36M35 24 30 36M35 24 40 36"
            stroke="#15803d"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="11" r="4.5" fill="#16a34a" />
          <circle cx="13" cy="24" r="4" fill="#22c55e" />
          <circle cx="35" cy="24" r="4" fill="#eab308" />
          <circle cx="8" cy="36" r="3.4" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
          <circle cx="19" cy="36" r="3.4" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
          <circle cx="30" cy="36" r="3.4" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
          <circle cx="40" cy="36" r="3.4" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
        </svg>
      );

    case "R Shiny":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <polygon
            points="24,4 41,14 41,34 24,44 7,34 7,14"
            fill="#2563eb"
            stroke="#1d4ed8"
            strokeWidth="1.5"
          />
          <polygon
            points="24,8 37.5,16 37.5,32 24,40 10.5,32 10.5,16"
            fill="#3b82f6"
          />
          <path
            d="M30.5 18.5c-1.5-2-4-2.8-6.8-2.5-3 .3-5 1.8-5 4 0 2.4 2.2 3.2 5.6 4 3.6.8 6.4 1.8 6.4 5 0 3.2-2.8 5.2-6.8 5.2-3.2 0-5.6-1-7-2.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Neo4j":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M14 27 25 14M25 14 35 23M14 27 29 35M35 23 29 35"
            stroke="#64748b"
            strokeWidth="2.2"
          />
          <circle cx="25" cy="14" r="6.5" fill="#018bff" />
          <circle cx="13.5" cy="27.5" r="5.5" fill="#6dce9e" />
          <circle cx="35.5" cy="23.5" r="5.5" fill="#68bdf6" />
          <circle cx="28.5" cy="35.5" r="5" fill="#018bff" />
        </svg>
      );

    case "PyMuPDF":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M11 6h18l9 9v27a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
            fill="#fee2e2"
            stroke="#dc2626"
            strokeWidth="2.4"
          />
          <path d="M29 6v9h9" fill="none" stroke="#dc2626" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="14" y="19" width="20" height="7" rx="1.5" fill="#dc2626" />
          <rect x="14" y="29" width="9" height="9" rx="1.5" fill="#2563eb" opacity="0.85" />
          <path
            d="M26 31.5h8M26 35.5h6"
            stroke="#0f172a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "React / TypeScript":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <g fill="none" stroke="#06b6d4" strokeWidth="2.2">
            <ellipse cx="21" cy="22" rx="15" ry="6" />
            <ellipse cx="21" cy="22" rx="15" ry="6" transform="rotate(60 21 22)" />
            <ellipse cx="21" cy="22" rx="15" ry="6" transform="rotate(120 21 22)" />
          </g>
          <circle cx="21" cy="22" r="2.8" fill="#06b6d4" />
          <rect x="26" y="26" width="17" height="17" rx="3" fill="#3178c6" />
          <text
            x="34.5"
            y="38.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#1e293b" />
          <circle cx="24" cy="24" r="7" fill="#d97341" />
        </svg>
      );
  }
}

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
          Select a tool to inspect the project where I used it.
        </p>
      )}
      {Object.entries(skills).map(([group, tools]) => (
        <section key={group}>
          <h3>{group}</h3>
          <div className="stackGroup">
            {tools.map((tool) => {
              const target = skillStudy[tool];
              const content = (
                <>
                  <span className="mark" aria-hidden="true">
                    <ToolGraphic tool={tool} />
                  </span>
                  <span className="toolLabel">{tool}</span>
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
