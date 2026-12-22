export const profile = {
  name: "Shaam Purushothaman Jayakumaran",
  updated: "2026-12-17",
  email: "jspurushothaman150904@gmail.com",
  github: "https://github.com/jshaam7",
  linkedin: "https://www.linkedin.com/in/shaam-purushothaman-jayakumaran/",
  cricket:
    "https://cricclubs.com/bcmcl/viewPlayer.do?playerId=4122235&clubId=10126",
  portrait: "",
  site: "https://shaampj.vercel.app",
  ministry: "", // TODO optional photo, canonical URL, approved public work
};
export const metrics = [
  ["800K+", "Bike-share trips analyzed"],
  ["1.3M", "Household records analyzed"],
  ["80%", "Less time spent on manual survey review"],
  ["200+", "Residents supported by my team"],
];
export const repos = {
  "nlp-variable-matching": [
    "NLP variable matching",
    "Python",
    "Matching survey variables across data dictionaries.",
  ],
  "citz-imb-ai": ["citz-imb-ai", "Fork", "Public fork of an upstream project."],
  "cyclistic-bike-share-analysis": [
    "Cyclistic bike-share",
    "R · Tableau",
    "Comparing casual riders and members.",
  ],
  "deepfake-detection-cnn-model": [
    "Deepfake detection",
    "TensorFlow",
    "An image classification baseline.",
  ],
  boltbyte: [
    "BOLT Datathon",
    "Python",
    "Customer segmentation and digital outreach.",
  ],
  "Synthetic-data-validation": [
    "Synthetic data validation",
    "DSSG · R Shiny",
    "I contributed locally to the validation engine that compares synthetic and original survey data. Lilit pushed the code to the lab repository.",
  ],
  "system-one-models-research": [
    "System One models",
    "Research guide",
    "Evaluation designs for classification and entity matching with Jev and Laya.",
  ],
  "totem-networking-night": [
    "Career Connections · Totem Park Networking Night",
    "React · TypeScript · Netlify",
    "I built a searchable event directory where attendees can save profiles.",
  ],
  "hotel-guest-management-system": [
    "Hotel guest management",
    "Java",
    "I built a Java app for room bookings, check-in and billing.",
  ],
  "mortgage-pdf-field-extraction": [
    "Mortgage field extraction",
    "PyMuPDF · OpenCV",
    "Locate fields using patterns and page coordinates.",
  ],
  "ocr-engine-comparison": [
    "OCR comparison",
    "Python",
    "Compare three text recognition engines on a scan.",
  ],
  "pdf-layout-aware-extraction": [
    "Layout-aware PDF extraction",
    "PyMuPDF",
    "Three approaches to converting document layouts to JSON.",
  ],
  "flappy-bird-game": [
    "Flappy Bird · Unity",
    "Unity · C#",
    "Flight controls, collision detection and randomized pipe heights.",
  ],
};
export type Repo = keyof typeof repos;
export type Entry = {
  id: string;
  title: string;
  org: string;
  date: string;
  intro: string;
  detail: string[];
  tools: string;
  links: Repo[];
};
export const dssg = "https://dsi.ubc.ca/data-science-social-good/2026";
export const work: Entry[] = [
  {
    id: "bc",
    title: "AI Analyst Co-op Intern",
    org: "Ministry of Citizens’ Services, BC Public Service Agency",
    date: "Sept 2026 – Present",
    intro:
      "I compare application descriptions and flag possible overlaps for service owners.",
    detail: [
      "I grouped similar applications for owners to review. We weighed cost and technical risk against the services each app supports.",
    ],
    tools:
      "Python, TF-IDF, semantic similarity, clustering, business value assessment",
    links: [],
  },
  {
    id: "research",
    title: "Data Science Co-op Intern",
    org: "UBC Data Science Institute",
    date: "May 2026 – Aug 2026",
    intro:
      "I cut manual survey review time by 80% and analyzed 1.3 million household records.",
    detail: [
      "I matched survey questions by meaning and built a Shiny app to compare estimates and confidence intervals across original and synthetic data.",
    ],
    tools: "R, LightGBM, R Shiny, sentence transformers",
    links: ["Synthetic-data-validation", "nlp-variable-matching"],
  },
  {
    id: "documents",
    title: "AI & Data Engineering Extern",
    org: "Extern.com / Outamation",
    date: "December 2025 – Present",
    intro:
      "I automated field extraction from mortgage files over 200 pages long.",
    detail: [
      "I tested three text recognition tools on scanned pages. PaddleOCR captured the most complete text.",
    ],
    tools: "LlamaIndex, PyMuPDF, OCR",
    links: [
      "mortgage-pdf-field-extraction",
      "ocr-engine-comparison",
      "pdf-layout-aware-extraction",
    ],
  },
];
export const projects: Entry[] = [
  {
    id: "bikes",
    title: "Cyclistic bike-share",
    org: "Membership strategy",
    date: "Nov – Dec 2025",
    intro:
      "I analyzed over 800,000 bike trips and proposed a weekend plan for casual riders.",
    detail: [
      "Members rode mainly on weekdays and averaged under 20 minutes. Casual rides often exceeded an hour. I recommended weekend offers and flexible plans.",
    ],
    tools: "R, Tableau",
    links: ["cyclistic-bike-share-analysis"],
  },
  {
    id: "images",
    title: "Deepfake detection",
    org: "Image classification",
    date: "Feb – Mar 2025",
    intro:
      "I tested which edits my model missed and how often it flagged a real photo.",
    detail: [
      "I preprocessed images in OpenCV and used convolutional layers, max pooling and dropout.",
    ],
    tools: "Python, TensorFlow, Keras, OpenCV",
    links: ["deepfake-detection-cnn-model"],
  },
  {
    id: "bolt",
    title: "BOLT Datathon finalist",
    org: "Business analytics",
    date: "Sept 2023",
    intro:
      "I used over 16,000 customer records to identify an audience for a retail campaign.",
    detail: [
      "I proposed Instagram Shopping and influencer partnerships. The plan projected a rise from 60,000 to 120,000 impressions.",
    ],
    tools: "Python",
    links: ["boltbyte"],
  },
];
export const projectUrl = (slug: string) =>
  slug === "Synthetic-data-validation"
    ? "https://github.com/susmatlab/Synthetic-data-validation"
    : profile.github + "/" + slug;
export const skills = {
  "Analysis & reporting": "Python, SQL, R, Tableau, Power BI, PostgreSQL",
  "Models & development":
    "PyTorch, TensorFlow, scikit-learn, NumPy, Pandas, Java",
  "Delivery & product": "Docker, Airflow, GitHub, Bash, Figma, Jira",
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
    "I connect 150+ members with industry speakers.",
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
    title: "My DSSG reflection · Photo from Lilit Vanyan’s post",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7509904772024573952/",
    image: "/dssg.webp",
    alt: "UBC Data Science Institute event display",
  },
  {
    title:
      "My reshare · Final presentations and photos by UBC Data Science Institute",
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
        "I built a Java desktop app for checking guests in and out, finding overstays, and saving hotel records between sessions. The reception menu groups those tasks in one window.",
      ],
      [
        "uml",
        "From the interface to saved data",
        "My hand-drawn class diagram connects the hotel and guest objects to the desktop interface. Separate JSON reader and writer classes handle loading and saving.",
      ],
    ],
  },
] as const;
