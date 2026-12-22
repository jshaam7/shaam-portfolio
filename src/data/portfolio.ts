export const profile = {
  name: "Shaam Purushothaman Jayakumaran",
  updated: "2026-12-22",
  email: "jspurushothaman150904@gmail.com",
  github: "https://github.com/jshaam7",
  linkedin: "https://www.linkedin.com/in/shaam-purushothaman-jayakumaran/",
  cricket:
    "https://cricclubs.com/bcmcl/viewPlayer.do?playerId=4122235&clubId=10126",
  portrait: "",
  site: "https://shaampj.vercel.app",
  ministry: "", // TODO optional approved public photo or URL for BC Ministry work
};

export const proofStats: readonly [string, string][] = [
  ["2,112", "Government apps assessed"],
  ["71.9% → 100%", "Qwen3.5-2B entity resolution"],
  ["1.3M", "Household records modeled"],
  ["150+", "Data Science Club members led"],
];

// TODO: Re-enable citz-imb-ai with a specific public contribution note if desired.
export const repos = {
  "nlp-variable-matching": [
    "NLP variable matching",
    "Python · Sentence Transformers",
    "Matching survey variables across data dictionaries with sentence transformers and reranking.",
  ],
  "cyclistic-bike-share-analysis": [
    "Cyclistic bike-share",
    "R · Tableau",
    "Comparing casual riders and annual members across 800K+ trips.",
  ],
  "deepfake-detection-cnn-model": [
    "Deepfake detection",
    "Python · TensorFlow · OpenCV",
    "Convolutional neural network image classification baseline.",
  ],
  boltbyte: [
    "BOLT Datathon",
    "Python",
    "Customer segmentation and digital outreach recommendation across 16K+ records.",
  ],
  "Synthetic-data-validation": [
    "Synthetic data validation",
    "DSSG · R Shiny",
    "Built validation routines comparing synthetic and original survey estimates in an R Shiny app.",
  ],
  "system-one-models-research": [
    "System One models",
    "Research guide",
    "Evaluation designs for classification and entity matching.",
  ],
  "totem-networking-night": [
    "Career Connections · Totem Park Networking Night",
    "React · TypeScript · Netlify",
    "Searchable event directory where attendees can filter and save profiles.",
  ],
  "hotel-guest-management-system": [
    "Hotel guest management",
    "Java",
    "Java desktop application for room bookings, check-in, and billing.",
  ],
  "mortgage-pdf-field-extraction": [
    "Mortgage field extraction",
    "LlamaIndex · PyMuPDF",
    "Automated field extraction from 200+ page mortgage applications.",
  ],
  "ocr-engine-comparison": [
    "OCR engine comparison",
    "Python · PaddleOCR · EasyOCR · Tesseract",
    "Head-to-head OCR benchmark on scanned documents; PaddleOCR produced the most complete text.",
  ],
  "pdf-layout-aware-extraction": [
    "Layout-aware PDF extraction",
    "Python · PyMuPDF",
    "Converting complex multi-page PDF layouts into structured JSON.",
  ],
  "flappy-bird-game": [
    "Flappy Bird · Unity",
    "Unity · C#",
    "2D physics flight controls, collision detection, and randomized pipe heights.",
  ],
};

export type Repo = keyof typeof repos;

export type Entry = {
  id: string;
  title: string;
  org: string;
  date: string;
  intro: string;
  problem: string;
  built: string;
  result: string;
  tools: string;
  access?: "restricted" | "partial";
  links: Repo[];
};

export type FeaturedProject = {
  id: string;
  studyId: number;
  title: string;
  org: string;
  date: string;
  headlineMetric: string;
  headlineLabel: string;
  secondaryMetric?: string;
  image?: string;
  imageAlt?: string;
  problem: string;
  built: string;
  result: string;
  tools: string;
  accessLabel?: string;
  links: Repo[];
};

export const dssg = "https://dsi.ubc.ca/data-science-social-good/2026";
export const bcMinistryUrl =
  "https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/ministries/citizens-services";

export const work: Entry[] = [
  {
    id: "bc",
    title: "AI Analyst Co-op",
    org: "BC Ministry of Citizens’ Services",
    date: "Sept 2026 – Present",
    intro:
      "Built an assessment pipeline evaluating 2,112 government applications and LoRA fine-tuned Qwen3.5-2B (71.9% → 100%) and a 27B model (99.48%) on NVIDIA DGX Spark for entity resolution.",
    problem:
      "Service teams needed reliable evidence to decide which of 2,112 government applications to modernize, consolidate, or retire, plus accurate entity resolution across noisy records.",
    built:
      "Built a Python, PostgreSQL, Neo4j, and Docker assessment pipeline; LoRA fine-tuned Qwen3.5-2B and a 27B model on NVIDIA DGX Spark; built a synthetic data pipeline generating 1,000 records from 170 source records and contributed to the BC Government AI repository.",
    result:
      "Evaluated 2,112 government applications; raised entity-resolution accuracy from 71.9% to 100% on Qwen3.5-2B (99.48% on the 27B model) across 192 held-out synthetic pairs; synthetic pipeline passed all 5 validation checks.",
    tools:
      "Python, LoRA fine-tuning, Qwen3.5-2B / 27B, NVIDIA DGX Spark, PostgreSQL, Neo4j, Docker",
    access: "restricted",
    links: [],
  },
  {
    id: "research",
    title: "Data Science Co-op Intern",
    org: "UBC Data Science Institute (DSSG)",
    date: "May 2026 – Aug 2026",
    intro:
      "Modeled 1.3M household records in R (LightGBM + statistics), cut manual survey review time by 80% with sentence-transformer reranking, and built an R Shiny synthetic data validation app.",
    problem:
      "Researchers analyzing household spending and life satisfaction needed fast cross-dictionary survey variable matching and statistical checks comparing synthetic vs original survey data.",
    built:
      "Modeled 1.3M household records using LightGBM and statistical methods in R; built a sentence-transformer plus reranking variable-matching workflow; shipped an R Shiny app evaluating synthetic vs original survey data.",
    result:
      "Cut manual survey review time by 80% and delivered reproducible statistical validation across 1.3M household records.",
    tools: "R, LightGBM, R Shiny, Python, Sentence Transformers, Reranking",
    access: "partial",
    links: ["nlp-variable-matching", "Synthetic-data-validation"],
  },
  {
    id: "documents",
    title: "AI & Data Engineering Extern",
    org: "Extern / Outamation",
    date: "Dec 2025 – Present",
    intro:
      "Built a LlamaIndex + PyMuPDF RAG pipeline over 200+ page mortgage applications and benchmarked PaddleOCR, EasyOCR, and Tesseract (PaddleOCR produced the most complete text).",
    problem:
      "Mortgage applications routinely exceed 200 pages of mixed scans and structured forms, making manual field extraction slow and error-prone.",
    built:
      "Built a retrieval-augmented generation (RAG) extraction pipeline using LlamaIndex and PyMuPDF, and benchmarked PaddleOCR, EasyOCR, and Tesseract on scanned pages.",
    result:
      "Automated structured field extraction across 200+ page mortgage files and confirmed PaddleOCR delivered the most complete text extraction.",
    tools: "Python, LlamaIndex, RAG, PyMuPDF, PaddleOCR, EasyOCR, Tesseract",
    links: [
      "mortgage-pdf-field-extraction",
      "ocr-engine-comparison",
      "pdf-layout-aware-extraction",
    ],
  },
];

function makeFeatured(
  studyId: number,
  meta: Omit<
    FeaturedProject,
    "studyId" | "org" | "date" | "problem" | "built" | "result" | "tools" | "links"
  >,
): FeaturedProject {
  const source = work[studyId];
  return {
    ...meta,
    studyId,
    org: source.org,
    date: source.date,
    problem: source.problem,
    built: source.built,
    result: source.result,
    tools: source.tools,
    links: source.links,
  };
}

export const featuredProjects: FeaturedProject[] = [
  makeFeatured(0, {
    id: "bc-assessment",
    title: "BC Gov application assessment & entity resolution fine-tuning",
    headlineMetric: "71.9% → 100%",
    headlineLabel: "Qwen3.5-2B accuracy (192 held-out pairs)",
    secondaryMetric: "2,112 apps assessed · 99.48% on 27B · 5/5 synthetic checks",
    accessLabel: "Access restricted",
  }),
  makeFeatured(1, {
    id: "dssg-validation",
    title: "DSSG well-being modeling & synthetic data validation",
    headlineMetric: "80% faster",
    headlineLabel: "Manual survey review · 1.3M records",
    secondaryMetric: "LightGBM + R Shiny validation app",
    image: "/midterm.webp",
    imageAlt: "UBC Data Science for Social Good project presentation",
    accessLabel: "NLP repo public · Lab repo access restricted",
  }),
  makeFeatured(2, {
    id: "mortgage-rag",
    title: "Mortgage RAG pipeline & OCR engine comparison",
    headlineMetric: "200+ pages",
    headlineLabel: "Mortgage applications parsed via RAG",
    secondaryMetric: "PaddleOCR vs EasyOCR vs Tesseract",
  }),
];

export const projects: Entry[] = [
  {
    id: "bikes",
    title: "Cyclistic bike-share",
    org: "Membership strategy",
    date: "Nov – Dec 2025",
    intro:
      "Analyzed 800,000+ bike trips in R and Tableau to propose a weekend conversion plan for casual riders.",
    problem:
      "Identify behavioral differences between casual riders and annual members to guide membership conversion offers.",
    built:
      "Cleaned and analyzed 800,000+ trip records in R and built Tableau dashboards comparing ride duration and weekday patterns.",
    result:
      "Showed casual riders took significantly longer weekend trips while members rode under 20 minutes on weekdays; proposed flexible weekend passes.",
    tools: "R, Tableau",
    links: ["cyclistic-bike-share-analysis"],
  },
  {
    id: "images",
    title: "Deepfake detection CNN",
    org: "Image classification",
    date: "Feb – Mar 2025",
    intro:
      "Trained a TensorFlow/OpenCV CNN baseline and audited false negatives vs false positives on held-out test images.",
    problem:
      "Evaluate how a convolutional neural network baseline separates real vs altered portraits and where misclassifications cluster.",
    built:
      "Preprocessed images in OpenCV and trained a convolutional neural network in TensorFlow/Keras with max pooling and dropout.",
    result:
      "Correctly classified 63 of 77 test images (8 false negatives, 6 false positives) and documented error patterns.",
    tools: "Python, TensorFlow, Keras, OpenCV",
    links: ["deepfake-detection-cnn-model"],
  },
  {
    id: "bolt",
    title: "BOLT Datathon finalist",
    org: "Business analytics",
    date: "Sept 2023",
    intro:
      "Segmented 16,000+ customer records across 15 product categories in Python for a finalist retail campaign proposal.",
    problem:
      "Choose a target customer segment and digital channel strategy from historical retail sales records.",
    built:
      "Analyzed sales, units sold, and profit across five age groups and 15 product categories in Python.",
    result:
      "Reached the BOLT finals with a targeted age 20–35 campaign proposal projecting 60,000 to 120,000 impressions.",
    tools: "Python",
    links: ["boltbyte"],
  },
];

export const projectUrl = (slug: string) =>
  slug === "Synthetic-data-validation"
    ? "https://github.com/susmatlab/Synthetic-data-validation"
    : profile.github + "/" + slug;

export const skills: Record<string, string[]> = {
  "Applied AI & LLMs": [
    "Python",
    "LoRA fine-tuning",
    "RAG / LlamaIndex",
    "HuggingFace",
    "Unsloth",
    "PyTorch",
    "OCR",
    "Sentence Transformers",
  ],
  "Data & Statistics": [
    "R",
    "LightGBM",
    "R Shiny",
    "SQL",
    "PostgreSQL",
    "Neo4j",
    "scikit-learn",
    "Pandas",
    "NumPy",
    "Tableau",
  ],
  "Engineering & Delivery": [
    "Docker",
    "GitHub",
    "PyMuPDF",
    "Bash",
    "Java",
    "React / TypeScript",
  ],
};

export const beyond = [
  [
    "Senior Residence Advisor",
    "UBC Student Housing and Community Services",
    "Led a team of 5 residence advisors supporting 200+ residents through emergencies and conflicts.",
  ],
  [
    "President",
    "UBC Data Science Club",
    "Lead a 150+ member club with an $8K budget, connecting students and industry speakers for workshops.",
  ],
  [
    "Competitive cricket",
    "Off the clock",
    "I play competitive cricket. My favourite part is reading the field before the next ball. I follow basketball and football too.",
  ],
];

// Add verified public post links and corresponding local images here.
export const posts: {
  title: string;
  url: string;
  image: string;
  alt: string;
}[] = [
  {
    title: "My DSSG reflection",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7509904772024573952/",
    image: "/dssg.webp",
    alt: "UBC Data Science Institute event display",
  },
  {
    title: "DSSG final presentations · UBC Data Science Institute",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7495574373886525441/",
    image: "/fellows.webp",
    alt: "DSSG fellows presenting in a lecture hall",
  },
];

export const exhibits = [
  {
    name: "Cyclistic",
    tool: "R + Tableau",
    repo: "cyclistic-bike-share-analysis",
    stop: 3,
    frames: [
      [
        "tableau",
        "Rider behavior dashboard",
        "Members took more trips. Casual riders stayed out longer.",
      ],
      [
        "rides",
        "Ride volume by weekday",
        "Member trips peaked midweek and fell on weekends.",
      ],
      [
        "duration",
        "Average ride duration",
        "Casual rides lasted longer throughout the week, especially on Wednesdays.",
      ],
    ],
  },
  {
    name: "Deepfake CNN",
    tool: "Python + Keras",
    repo: "deepfake-detection-cnn-model",
    stop: 4,
    frames: [
      [
        "matrix",
        "Where the classifier went wrong",
        "The model missed eight altered images and flagged six real ones.",
      ],
      [
        "training",
        "Training and validation accuracy",
        "Training and validation accuracy both peaked at epoch eight, then fell.",
      ],
    ],
  },
  {
    name: "Hotel reception",
    tool: "Java + JSON",
    repo: "hotel-guest-management-system",
    stop: null,
    frames: [
      [
        "hotel",
        "Front desk application",
        "Java desktop app for checking guests in and out, finding overstays, and saving hotel records between sessions.",
      ],
      [
        "uml",
        "From the interface to saved data",
        "Class diagram connecting hotel and guest objects to the desktop interface with separate JSON reader and writer classes.",
      ],
    ],
  },
] as const;
