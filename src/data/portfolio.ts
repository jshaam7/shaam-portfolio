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
    "Comparing casual riders and annual members across historical bike-share trips.",
  ],
  "deepfake-detection-cnn-model": [
    "Deepfake detection",
    "Python · TensorFlow · OpenCV",
    "Convolutional neural network image classification baseline.",
  ],
  boltbyte: [
    "BOLT Datathon",
    "Python",
    "Customer segmentation and digital outreach recommendation across retail records.",
  ],
  "system-one-models-research": [
    "System One models",
    "Research guide",
    "Evaluation designs for classification and entity matching.",
  ],
  "totem-networking-night": [
    "Career Connections · Totem Park Networking Night",
    "React · TypeScript · Netlify",
    "Students can save profiles. Organizers can edit and publish submissions from a dashboard.",
  ],
  "hotel-guest-management-system": [
    "Hotel guest management",
    "Java",
    "Java desktop application for room bookings, check-in, and billing.",
  ],
  "mortgage-pdf-field-extraction": [
    "Mortgage field extraction",
    "LlamaIndex · PyMuPDF",
    "Automated field extraction from long multi-page mortgage applications.",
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
  access?: "restricted";
  links: Repo[];
};

export type FeaturedProject = {
  id: string;
  studyId: number;
  title: string;
  roleTitle: string;
  org: string;
  date: string;
  summary: string;
  outcome: string;
  visualKind: "graph" | "photo" | "rag";
  image?: string;
  imageAlt?: string;
  imageHref?: string;
  imageLabel?: string;
  problem: string;
  built: string;
  result: string;
  tools: string;
  accessLabel?: string;
  links: Repo[];
};

export const dssg = "https://dsi.ubc.ca/data-science-social-good/2026";
export const dssgVideo = "https://www.youtube.com/watch?v=o6oWk0pg4yk";
export const bcMinistryUrl =
  "https://www2.gov.bc.ca/gov/content/governments/organizational-structure/ministries-organizations/ministries/citizens-services";

export const work: Entry[] = [
  {
    id: "bc",
    title: "AI Analyst Co-op",
    org: "BC Ministry of Citizens’ Services and Technology",
    date: "Sept 2026 – Present",
    intro: "I helped teams review 2,112 government applications.",
    problem:
      "Which applications could teams combine or retire without disrupting public services?",
    built:
      "I linked application records in a graph and fine-tuned a model to identify records that referred to the same application.",
    result:
      "I helped BC service teams assess which of 2,112 applications to modernize, combine or retire.",
    tools: "Python · PostgreSQL · Neo4j · Docker · LoRA",
    access: "restricted",
    links: [],
  },
  {
    id: "research",
    title: "Data Science Co-op Intern",
    org: "UBC Data Science Institute (DSSG)",
    date: "May 2026 – Aug 2026",
    intro: "My survey matching tool cut manual review time by 80%.",
    problem:
      "Different surveys ask the same question in different ways. Researchers had to match them by hand.",
    built:
      "I ranked questions by meaning and built a Shiny app to check whether synthetic data preserved the original findings.",
    result:
      "I cut manual survey review time by 80% and analyzed 1.3 million household records.",
    tools:
      "R · LightGBM · R Shiny · Python · Sentence Transformers · Reranking",
    links: ["nlp-variable-matching"],
  },
  {
    id: "documents",
    title: "AI & Data Engineering Extern",
    org: "Extern / Outamation",
    date: "Dec 2025 – Present",
    intro:
      "I automated data extraction from mortgage files over 200 pages long.",
    problem:
      "Scans and inconsistent layouts made it hard to find the right value on a page.",
    built:
      "I compared three text recognition tools. PaddleOCR captured the most complete text, which I used to find and extract the relevant fields.",
    result:
      "My tool extracted key fields from mortgage applications over 200 pages long.",
    tools:
      "Python · LlamaIndex · RAG · PyMuPDF · PaddleOCR · EasyOCR · Tesseract",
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
    | "studyId"
    | "roleTitle"
    | "org"
    | "date"
    | "problem"
    | "built"
    | "result"
    | "tools"
    | "links"
  >,
): FeaturedProject {
  const source = work[studyId];
  return {
    ...meta,
    studyId,
    roleTitle: source.title,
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
    title: "Reviewing 2,112 government applications",
    summary:
      "I linked records that described the same application so teams could spot overlap.",
    outcome: "Service owners could compare what to keep, combine or retire.",
    visualKind: "graph",
    accessLabel: "Internal codebase",
  }),
  makeFeatured(1, {
    id: "dssg-validation",
    title: "80% less time matching survey questions",
    summary:
      "I matched questions by meaning and analyzed 1.3 million household records.",
    outcome:
      "Researchers could check whether synthetic data changed their findings.",
    visualKind: "photo",
    image: "/midterm.webp",
    imageAlt: "Watch UBC Data Science for Social Good project presentation",
    imageHref: dssgVideo,
    imageLabel: "Watch presentation",
  }),
  makeFeatured(2, {
    id: "mortgage-rag",
    title: "Finding key fields in 200-page files",
    summary:
      "I compared three text recognition tools on scanned mortgage documents.",
    outcome:
      "I automated the search for dates and other fields across long applications.",
    visualKind: "rag",
  }),
];

export const projects: Entry[] = [
  {
    id: "bikes",
    title: "Cyclistic bike-share",
    org: "Membership strategy",
    date: "Nov – Dec 2025",
    intro:
      "I proposed a weekend pass after comparing more than 800,000 bike trips.",
    problem: "When would a membership appeal to occasional riders?",
    built:
      "I cleaned the trip records in R and compared ride length and timing in Tableau.",
    result:
      "I proposed a flexible weekend pass for casual riders, who took longer rides than members.",
    tools: "R · Tableau",
    links: ["cyclistic-bike-share-analysis"],
  },
  {
    id: "images",
    title: "Deepfake detection CNN",
    org: "Image classification",
    date: "Feb – Mar 2025",
    intro:
      "I found 8 missed edits (false negatives) and 6 false alarms (false positives).",
    problem: "A single accuracy score hides two kinds of mistakes.",
    built:
      "I trained a convolutional network and checked each prediction against the original label.",
    result:
      "My model classified 63 of 77 test images correctly. It missed 8 altered images (false negatives) and flagged 6 real photos as altered (false positives).",
    tools: "Python · TensorFlow · Keras · OpenCV",
    links: ["deepfake-detection-cnn-model"],
  },
  {
    id: "bolt",
    title: "BOLT Datathon finalist",
    org: "Business analytics",
    date: "Sept 2023",
    intro:
      "I compared profit across 15 categories and proposed a campaign for shoppers aged 20–35.",
    problem: "Which audience should the retailer reach first?",
    built:
      "I compared sales and profit across 15 categories and over 16,000 records, then proposed a control group to measure purchases.",
    result:
      "My campaign proposal for shoppers aged 20–35 reached the BOLT finals.",
    tools: "Python",
    links: ["boltbyte"],
  },
];

export const projectUrl = (slug: string) => profile.github + "/" + slug;

export const skills: Record<string, string[]> = {
  "Applied AI & ML": [
    "Python",
    "PyTorch",
    "HuggingFace",
    "TensorFlow",
    "scikit-learn",
    "OpenCV",
  ],
  "Data & Statistics": ["R", "SQL", "PostgreSQL", "Neo4j", "Pandas", "Tableau"],
  "Engineering & Delivery": [
    "Docker",
    "GitHub",
    "TypeScript",
    "React",
    "Java",
    "Bash",
  ],
};

export const beyond = [
  [
    "Senior Residence Advisor",
    "UBC Student Housing and Community Services",
    "I led five advisors supporting 200+ residents through emergencies and conflicts.",
  ],
  [
    "President",
    "UBC Data Science Club",
    "I organize workshops and industry talks for 150+ members and manage an $8,000 budget.",
  ],
  [
    "Competitive cricket",
    "Off the clock",
    "I love the pace of competitive cricket. My teammates and I read the pitch, share what we see and adjust our game together.",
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
        "The model missed 8 altered images (false negatives) and flagged 6 real ones (false positives).",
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
