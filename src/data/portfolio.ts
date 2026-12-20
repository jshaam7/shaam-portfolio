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
    "I built registration, searchable profiles and bookmarks with serverless APIs and persistent storage. I added an organizer dashboard and four automated tests for authentication and access controls.",
  ],
  "hotel-guest-management-system": [
    "Hotel guest management",
    "Java",
    "I built a Java desktop app around 10 front desk user stories, covering guest records, room availability and billing. JSON storage preserves bookings between sessions, and an event log tracks changes.",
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
      "I help the BC government assess where applications overlap and what a change would mean for the people who rely on them.",
    detail: [
      "I prepared records for owner review, tested text similarity and clustering, and helped design a framework that weighs technical risk alongside business value, cost and service dependencies.",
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
      "I analyzed 1.3M household records to study how spending relates to self-reported life satisfaction. Automating survey variable matching cut manual review time by 80%.",
    detail: [
      "I used sentence-transformer embeddings and semantic reranking to match variables across surveys. I also built a Shiny app to compare synthetic and original data using regression coefficients, confidence intervals and weighted analyses.",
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
      "Finding individual fields in 200+ page mortgage applications meant working across long documents and scans. I built a retrieval-augmented generation pipeline to extract structured information.",
    detail: [
      "I compared PaddleOCR, EasyOCR and Tesseract. PaddleOCR gave the most complete extraction in this comparison, and image preprocessing resolved recognition issues.",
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
      "How could Cyclistic convert casual riders? I standardized 800K+ trips and built a dashboard comparing riding habits.",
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
      "I built a pipeline from OpenCV image preprocessing to training and evaluating a TensorFlow convolutional network. It classified 82% of held-out images correctly.",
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
      "To target digital outreach, I compared sales, units and profit across 16,000+ customer records, five age bands and 15 product categories.",
    detail: [
      "I proposed influencer outreach and Instagram Shopping for ages 20–35. The projected increase from 60K to 120K impressions was a forecast.",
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
    "I led five Residence Advisors supporting 200+ residents. Coordinating emergency response and resolving conflicts taught me to listen carefully and give clear directions under pressure.",
  ],
  [
    "President",
    "UBC Data Science Club",
    "Elected to lead a club of 150+ members with an $8K opening budget, I bring students and industry together through technical workshops, partnerships and conferences.",
  ],
  [
    "Competitive cricket",
    "Off the clock",
    "I play competitive cricket. I like the decisions between deliveries, when a change in the field can change the next shot. I also follow basketball and football.",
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
        "I put trip counts and duration side by side. Members account for more trips, but casual riders spend longer on each ride. Those patterns suggest different offers for the two groups.",
      ],
      [
        "rides",
        "Ride volume by weekday",
        "Member trips peak midweek and drop on weekends. The pattern is consistent with commuting, though the counts alone can’t tell us why people rode.",
      ],
      [
        "duration",
        "Average ride duration",
        "Casual rides are longer across the week. The Wednesday spike is worth checking for unusually long trips before using the mean to set prices.",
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
        "The model correctly classified 63 of 77 test images. It missed eight altered images and flagged six real ones. Those mistakes have different consequences in a screening tool.",
      ],
      [
        "training",
        "Training and validation accuracy",
        "The blue line tracks training accuracy. The orange line tracks validation accuracy. Both peaked at epoch eight, then fell. More training didn’t guarantee better predictions.",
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
