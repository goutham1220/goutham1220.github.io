export const site = {
  name: "Goutham Swaminathan",
  url: "https://gswam.me",
  tagline: "Data Science | Photography | Cinematography | Public Health",
};

export const links = {
  shop: "https://gswam.darkroom.com/",
  youtube: "https://www.youtube.com/gooth",
  instagram: "https://www.instagram.com/gooths_photos",
  linkedin: "https://www.linkedin.com/in/goutham-swaminathan",
  github: "https://github.com/goutham1220",
  coffee: "https://www.buymeacoffee.com/gooth",
};

export const interests = [
  "photography",
  "cinematography",
  "graphic design",
  "video editing",
  "film photography",
  "candle-making",
  "crocheting",
  "magic & cardistry",
  "cooking",
  "coffee-making",
  "3D modeling",
  "CNC milling",
  "woodworking",
  "interior design",
  "laser-cutting",
  "web design",
  "speedcubing",
  "hiking",
  "running",
  "watching TV",
  "volunteer work",
  "data analysis",
  "non-profit work",
  "research",
  "language learning",
];

export const skills: { group: string; rows: { term: string; detail: string }[] }[] = [
  {
    group: "Data Engineering",
    rows: [
      {
        term: "Large Language Models",
        detail: "Prompt engineering, context optimization, ChatGPT API, Claude API",
      },
      {
        term: "Generative AI",
        detail:
          "Production-level RAG systems, multimodal AI interfaces, intent recognition, Google Document AI, Google GenAI Evaluation Service",
      },
      {
        term: "Speech and language AI",
        detail: "Azure STT/TTS, Transliteration, Translation; Google STT/TTS, Translate API",
      },
      {
        term: "NLP techniques",
        detail: "BERT classifier, sentiment analysis, topic modeling",
      },
      {
        term: "Statistics",
        detail:
          "Time series analysis, clustering (k-Means, DBScan), models (linear, logistic, decision trees), classifiers (SVM, Naive Bayes), statistical tests (chi-square, correlation test, ANOVA, t-test)",
      },
      {
        term: "Data engineering & platforms",
        detail:
          "ETL/ELT design, data modeling (semantic layers, business logic separation), data warehousing",
      },
      {
        term: "Healthcare & interoperability",
        detail: "FHIR R4/R5, Medplum, Epic, Mirah, ActivTrak, Dialpad",
      },
      { term: "Misc.", detail: "Microsoft Suite, EndNote" },
    ],
  },
  {
    group: "Programming Languages",
    rows: [
      {
        term: "Data science",
        detail:
          "R, Python (PyTorch, TensorFlow, pandas, NumPy, scikit-learn, Matplotlib, Keras, seaborn)",
      },
      { term: "Data engineering", detail: "Snowflake, BigQuery, dbt Core, PostgreSQL" },
      {
        term: "Full-stack",
        detail:
          "Next.js, TypeScript, React, Node.js, ESLint, Clerk, Stripe SDK, shadcn/ui, Liveblocks, Vault, Zod, Tailwind CSS",
      },
      {
        term: "Cloud services",
        detail: "GCP, Railway, Heroku, GitHub Codespaces, Azure, Docker",
      },
      {
        term: "Workflow & orchestration",
        detail: "Dagster, Datadog, Cypress, Jest, CircleCI, GitHub Actions, Sentry, Docker",
      },
      {
        term: "Dashboards & visualization",
        detail: "Sigma Computing, RShiny, Streamlit, Gradio, Lovable, Matplotlib",
      },
    ],
  },
  {
    group: "Miscellaneous",
    rows: [
      { term: "Adobe Suite", detail: "Photoshop, Premiere, Illustrator (ACA-certified)" },
      { term: "Makerspace", detail: "CNC milling, laser cutting, 3D printing" },
    ],
  },
];

export const publications = [
  {
    title:
      "Prevalence of Gestational Diabetes in India by Individual Socioeconomic, Demographic, and Clinical Factors",
    venue: "JAMA Network Open",
    date: "Nov 9, 2020",
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2772684",
  },
  {
    title:
      "Parliamentary Constituency Factsheet for Indicators of Nutrition, Health and Development in India",
    venue: "HCPDS Working Paper Series",
    date: "Apr 11, 2019",
    url: "https://geographicinsights.iq.harvard.edu/publications?page=3",
  },
  {
    title:
      "Sentiment Analysis on Twitter Data Regarding Dental Issues associated with Opioid Consumption",
    venue: "GIDS Senior Design Day",
    date: "Apr 17, 2023",
    url: "https://www.hajim.rochester.edu/senior-design-day/sentiment-analysis-on-twitter-data-regarding-dental-issues-associated-with-opioid-consumption/",
  },
];

export const projects = [
  {
    id: "refresh-bolivia",
    title: "Refresh Bolivia",
    blurb:
      "Directing a 501(c)(3) non-profit working on public health, infrastructure, and education projects in the peri-urban communities of Cochabamba, Bolivia. Over $100K provided to date for a community center with a health center, classroom, and garden.",
    image: "/images/projects/refresh-bolivia.webp",
    width: 1280,
    height: 720,
  },
  {
    id: "gooth",
    title: "GOOTH",
    blurb:
      "A YouTube channel (250K+ lifetime views) collecting my cinematic video work: college v-logs, mini-documentaries, product collaborations, and cardistry.",
    image: "/images/projects/gooth.webp",
    width: 1400,
    height: 933,
  },
  {
    id: "language-workouts",
    title: "Language Workouts",
    blurb:
      "A language learning platform built as founding engineer of Sabaash LLC, with the goal of getting people to conversational fluency as quickly as possible.",
    image: "/images/projects/language-workouts.webp",
    width: 1600,
    height: 765,
  },
  {
    id: "photography",
    title: "My Photography Journey",
    blurb:
      "A timeline of my interests in photography, videography, and cinematography since my first mirrorless camera in 2018.",
    image: "/images/projects/photography.webp",
    width: 1400,
    height: 933,
  },
];
