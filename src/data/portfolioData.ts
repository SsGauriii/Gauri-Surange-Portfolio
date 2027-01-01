export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  duration: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  tint: 'blue' | 'lavender' | 'peach';
  badgeText: string;
  initials: string;
  isHighlight?: boolean;
}

export interface ProjectItem {
  id: string;
  eyebrow: string;
  name: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  language?: string;
  metric?: string;
  imageUrl: string;
  accent: 'blue' | 'lavender' | 'peach';
  motif: 'solar' | 'audio' | 'turbine' | 'vision' | 'wave' | 'radar' | 'finance' | 'queue';
  featured?: boolean;
}

export interface SkillEntry {
  name: string;
  detail: string;
  active?: boolean;
}

export interface SkillCategory {
  label: string;
  skills: SkillEntry[];
}

export interface EducationItem {
  id: string;
  eyebrow: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  score?: string;
  details: string[];
  items: string[];
  accent: 'blue' | 'lavender' | 'peach';
  motif: 'campus' | 'certs' | 'research' | 'analytics';
}

export interface HighlightSlide {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  meta: string;
  accent: 'blue' | 'lavender' | 'peach';
  url?: string;
}

export interface AboutKeywordModal {
  id: string;
  label: string;
  title: string;
  body: string;
  meta: string;
}

export const RESUME_URL = '/assets/aistudio/Gauri_Surange_Resume_1357e472.pdf';

export const PROFILE = {
  fullName: 'Gauri Shivling Surange',
  displayName: 'Gauri Surange',
  photoUrl: '/assets/aistudio/Snapchat-1838510329_31983c3f.jpg',
  shortTagline: 'I build intelligent systems',
  role: 'Final-Year B.Tech Computer Engineering Student | AI/ML & Data Analytics',
  location: 'Nashik, Maharashtra, India',
  postalCode: '422002',
  coordinates: '19.9975° N, 73.7898° E',
  phone: '+91 8806712080',
  phoneRaw: '8806712080',
  email: 'gaurisurange@gmail.com',
  github: 'https://github.com/SsGauriii',
  githubHandle: 'SsGauriii',
  linkedin: 'https://linkedin.com/in/gauri-surange-bbab23289',
  linkedinHandle: 'gauri-surange-bbab23289',
  college: 'Sandip Institute of Technology and Research Centre (SITRC), Nashik',
  degree: 'B.Tech in Computer Engineering',
  graduation: '2023–2027',
  cgpa: '7.89 / 10',
  summaryParts: [
    { text: 'Final-year Computer Engineering student focused on ', kw: false },
    { text: 'Neural Networks', kw: true },
    { text: ', ', kw: false },
    { text: 'Python', kw: true },
    { text: ', and ', kw: false },
    { text: 'Data Analytics', kw: true },
    { text: ' — building pipelines for ', kw: false },
    { text: 'time-series anomaly detection', kw: true },
    { text: ', high-frequency telemetry, and ', kw: false },
    { text: 'predictive modeling', kw: true },
    { text: '.', kw: false },
  ],
  typedGreetings: [
    '> python train.py',
    'Hello',
    'Namaste',
    'Hola',
    'Bonjour',
    'Olá',
    'Hallo',
    'Konnichiwa',
    'nǐ hǎo',
  ],
};

export const ABOUT_KEYWORDS: AboutKeywordModal[] = [
  {
    id: 'aditya-l1',
    label: 'Aditya-L1 LSTM',
    title: 'Suryadrishti · Solar Flare Forecasting',
    body: 'Built an end-to-end telemetry parsing pipeline for high-frequency X-ray sensor readings from Aditya-L1 (SoLEXS & HEL1OS). LSTM models reached 92% classification accuracy in real-time solar flare prediction and anomaly detection.',
    meta: 'Space-Tech · Time-Series ML',
  },
  {
    id: 'ibm-bob',
    label: 'IBM Bob & Cloud',
    title: 'AICTE & IBM SkillsBuild Internship',
    body: 'Completed a 4-week virtual internship (Oct–Dec 2026) building predictive maintenance workflows with IBM Bob and IBM Granite foundational models, hosted and monitored on IBM Cloud with integrated APIs and cloud storage.',
    meta: 'Completed · Oct–Dec 2026',
  },
  {
    id: 'power-bi',
    label: 'Power BI & DAX',
    title: 'Financial Risk & Securitisation Analytics',
    body: 'During the Zetheta Algorithms Data Analyst project program, analyzed structured cash flows, Expected Credit Loss (ECL) frameworks, convexity sensitivity, and stress-testing scenarios presented via interactive Power BI dashboards and Excel models.',
    meta: 'Zetheta Algorithms · Sep 2026',
  },
  {
    id: 'badss',
    label: 'BADSS Paper',
    title: 'AI Powered Business Analytics & Decision Support System',
    body: 'Co-authored the research paper "AI Powered Business Analytics and Decision Support System using Machine Learning (BADSS)", submitted to academic venues including ICAIET 2027.',
    meta: 'Research · ICAIET 2027 Submission',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'elevance',
    company: 'Elevance Skills',
    role: 'Machine Learning Intern',
    type: 'Internship',
    duration: '3 Months (Ongoing)',
    period: 'Ongoing',
    location: 'Remote',
    summary:
      'Engineered end-to-end machine learning pipelines covering exploratory data analysis, preprocessing, outlier handling, and feature extraction.',
    highlights: [
      'Performed exploratory data analysis (EDA), data cleaning, and outlier handling on raw datasets.',
      'Engineered features and trained baseline classification/regression models using Python and Scikit-learn.',
      'Evaluated model performance through cross-validation and iterative tuning.',
    ],
    tags: ['Python', 'Scikit-learn', 'EDA', 'Feature Engineering'],
    tint: 'blue',
    badgeText: 'Ongoing',
    initials: 'ES',
  },
  {
    id: 'aicte-ibm',
    company: 'AICTE & IBM SkillsBuild',
    role: 'AI & Cloud Computing Intern',
    type: 'Virtual Internship',
    duration: '4 Weeks',
    period: 'Oct–Dec 2026',
    location: 'Virtual',
    summary:
      'Built and trained a predictive maintenance ML model using IBM Bob, IBM Granite foundational models, and IBM Cloud deployment workflows.',
    highlights: [
      'Built and trained a predictive maintenance machine learning model using IBM Bob.',
      'Explored IBM Granite foundational AI workflows for automated analysis.',
      'Worked with IBM Cloud hosting, API integration, and model monitoring workflows.',
    ],
    tags: ['IBM Bob', 'IBM Granite', 'IBM Cloud', 'Predictive ML'],
    tint: 'lavender',
    badgeText: 'Completed',
    initials: 'IB',
  },
  {
    id: 'zetheta',
    company: 'Zetheta Algorithms Pvt. Ltd.',
    role: 'Data Analyst',
    type: 'Project Work Experience',
    duration: '1 Month (15 Full-Time Days Eq.)',
    period: 'Sep 2026',
    location: 'Remote',
    summary:
      'Conducted quantitative financial analysis across Securitisation Risk and Convexity Sensitivity using Power BI, DAX, and Excel models.',
    highlights: [
      'Modeled Securitisation Risk and Convexity Sensitivity metrics across financial datasets.',
      'Built interactive stakeholder dashboards in Power BI using custom DAX measures.',
      'Automated quantitative checks and sensitivity tables in MS Excel.',
    ],
    tags: ['Power BI', 'DAX', 'ECL Frameworks', 'Excel'],
    tint: 'peach',
    badgeText: 'Completed',
    initials: 'ZA',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'suryadrishti',
    eyebrow: 'Space-Tech · Time-Series ML',
    name: 'Solar Flare Forecasting (Suryadrishti)',
    shortDesc: 'Solar flare detection & forecasting using Aditya-L1 SoLEXS & HEL1OS X-ray data.',
    description:
      'End-to-end deep learning pipeline processing high-frequency sensor readings from Aditya-L1 SoLEXS & HEL1OS X-ray instruments to detect anomalies and forecast solar flare activity.',
    highlights: [
      'Built an end-to-end telemetry parsing pipeline for Aditya-L1 SoLEXS & HEL1OS X-ray sensor streams.',
      'Designed deep learning LSTM recurrent neural networks for sequential time-series forecasting.',
      'Achieved 92% classification accuracy in real-time solar flare prediction and anomaly detection.',
    ],
    tech: ['Python', 'LSTM', 'Neural Networks', 'Time-Series', 'SoLEXS', 'HEL1OS'],
    metric: '92% accuracy',
    imageUrl: '/images/projects/suryadrishti.jpg',
    accent: 'peach',
    motif: 'solar',
    featured: true,
  },
  {
    id: 'predictive-maintenance',
    eyebrow: 'AICTE & IBM SkillsBuild',
    name: 'Predictive Maintenance ML Model',
    shortDesc: 'Equipment wear detection & failure prediction built and trained with IBM Bob.',
    description:
      'Machine learning predictive maintenance model built and trained using IBM Bob during the AICTE & IBM SkillsBuild internship to detect early equipment wear and prevent unplanned downtime.',
    highlights: [
      'Built and trained using IBM Bob and IBM Granite foundational workflows on IBM Cloud.',
      'Analyzes sensor and operational telemetry to identify early wear signatures and optimize servicing.',
    ],
    tech: ['Python', 'IBM Bob', 'IBM Cloud', 'Scikit-learn', 'Predictive Modeling'],
    githubUrl: 'https://github.com/SsGauriii/Predictive-Maintenance-AICTE-PROJECT',
    language: 'Python',
    metric: '4-week IBM project',
    imageUrl: '/images/projects/predictive-maintenance.jpg',
    accent: 'blue',
    motif: 'turbine',
    featured: true,
  },
  {
    id: 'feline-vocal',
    eyebrow: 'Audio Machine Learning',
    name: 'Feline Vocalization Emotion Classifier',
    shortDesc: 'Cat voice translator, pitch visualizer, and MFCC mood decoder.',
    description:
      'End-to-end audio classification system for animal behavior analysis that extracts acoustic features from meow clips, visualizes pitch, and classifies mood in seconds.',
    highlights: [
      'Achieved 85% accuracy across the sample audio dataset.',
      'Automated acoustic preprocessing with Librosa to extract MFCCs, cutting manual data prep by 40%.',
      'Interactive pitch visualization for decoding vocal patterns quickly.',
    ],
    tech: ['Python', 'Librosa', 'MFCC', 'HTML', 'Signal Processing'],
    githubUrl: 'https://github.com/SsGauriii/Feline-Vocalization-Emotion-Classifier',
    language: 'HTML',
    metric: '85% accuracy · -40% prep',
    imageUrl: '/images/projects/feline-vocal.jpg',
    accent: 'lavender',
    motif: 'audio',
    featured: true,
  },
  {
    id: 'chronos-sonic',
    eyebrow: 'Speech & Signal Analysis',
    name: 'Chronos Sonic Voice Analyzer',
    shortDesc: 'Interactive voice analyzer for gender, age, and emotion recognition.',
    description:
      'Browser-based voice analyzer performing speaker gender detection, male age estimation, and emotion recognition for senior citizens over 60 with real-time oscilloscope and FFT spectrogram visuals.',
    highlights: [
      'Live oscilloscope waveform and FFT spectrogram rendering in TypeScript.',
      'Gender detection, age estimation for male speakers, and emotion recognition for seniors over 60.',
    ],
    tech: ['TypeScript', 'Web Audio FFT', 'Oscilloscope', 'Signal Processing'],
    githubUrl: 'https://github.com/SsGauriii/chronos-sonic-voice-analyzer',
    language: 'TypeScript',
    imageUrl: '/images/projects/chronos-sonic.jpg',
    accent: 'blue',
    motif: 'wave',
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: 'AI & ML',
    skills: [
      {
        name: 'LSTM',
        detail: 'Built recurrent neural networks for Aditya-L1 time-series solar flare forecasting (92% accuracy).',
        active: true,
      },
      {
        name: 'Neural Networks',
        detail: 'Core focus of B.Tech specialization and sequence/classification projects.',
        active: true,
      },
      {
        name: 'Scikit-learn',
        detail: 'Multi-class classification, regression, and cross-validation pipelines at Elevance Skills.',
        active: true,
      },
      {
        name: 'Predictive Modeling',
        detail: 'Applied across predictive maintenance (IBM Bob) and space-weather forecasting.',
        active: true,
      },
      {
        name: 'Time-Series Anomaly',
        detail: 'Real-time anomaly detection over high-frequency sensor telemetry.',
      },
      {
        name: 'IBM Bob & Granite',
        detail: 'Used during the AICTE & IBM SkillsBuild AI & Cloud Computing internship.',
      },
    ],
  },
  {
    label: 'Languages',
    skills: [
      { name: 'Python', detail: 'Primary language for ML, Pandas, NumPy, Librosa, and predictive modeling.', active: true },
      { name: 'TypeScript', detail: 'Used in Gender Detection, Chronos Sonic Voice Analyzer, and Senior Visitor Reporter.', active: true },
      { name: 'Java', detail: 'Built the Distributed Message Queue System with Spring Boot.', active: true },
      { name: 'C++', detail: 'Core systems and object-oriented programming language used in coursework and problem solving.' },
      { name: 'SQL / MySQL', detail: 'Relational querying and structured data preparation for analytics.' },
      { name: 'Pandas & NumPy', detail: 'Data cleaning, transformation, and quantitative feature engineering.' },
    ],
  },
  {
    label: 'Cloud & BI',
    skills: [
      { name: 'IBM Cloud', detail: 'Hosted, executed, and monitored ML model deployments during AICTE/IBM internship.', active: true },
      { name: 'Power BI', detail: 'Built interactive stakeholder risk dashboards at Zetheta Algorithms.', active: true },
      { name: 'DAX', detail: 'Complex DAX measures for financial risk, duration, and stress-testing insights.' },
      { name: 'SAP Analytics', detail: 'Certified in Exploring SAP Analytics Cloud (Sep 2026) and SAP Business AI.' },
      { name: 'MS Excel', detail: 'Pivot Tables, VLOOKUP, and quantitative sensitivity modeling.' },
      { name: 'Librosa', detail: 'Extracted MFCC acoustic features reducing manual audio prep by 40%.' },
      { name: 'Git & GitHub', detail: 'Version control across 8+ public repositories on github.com/SsGauriii.' },
    ],
  },
  {
    label: 'Core Focus',
    skills: [
      { name: 'Data Mining', detail: 'Extracting structured patterns from noisy real-world datasets.' },
      { name: 'Data Cleaning', detail: 'Outlier treatment, missing-value handling, and preprocessing pipelines.' },
      { name: 'EDA', detail: 'Exploratory analysis across telemetry, audio, and financial risk datasets.', active: true },
      { name: 'Data Visualization', detail: 'Turning metrics into clear executive dashboards and live FFT/waveform views.' },
      { name: 'Feature Engineering', detail: 'Crafting acoustic, temporal, and tabular features to prevent overfitting.' },
      { name: 'Signal Processing', detail: 'MFCCs, FFT spectrograms, and high-frequency X-ray telemetry parsing.' },
    ],
  },
];

export const EDUCATION_CARDS: EducationItem[] = [
  {
    id: 'sitrc',
    eyebrow: '2023 – 2027 · Nashik',
    degree: 'Bachelor of Technology',
    field: 'Computer Engineering',
    institution: 'Sandip Institute of Technology and Research Centre (SITRC)',
    period: 'Graduating 2027',
    score: 'CGPA: 7.89 / 10',
    details: [
      'Full-time undergraduate program in Computer Engineering with hands-on focus in AI/ML, Neural Networks, Data Analytics, and Distributed Systems.',
      'Current cumulative grade point average: 7.89 / 10.',
    ],
    items: ['Neural Networks', 'Data Analytics', 'Python', 'Modern C++', 'SQL & MySQL', 'Cloud Computing', 'Distributed Systems'],
    accent: 'blue',
    motif: 'campus',
  },
  {
    id: 'certs-sap',
    eyebrow: 'Verified Credentials',
    degree: 'SAP & Business Analytics',
    field: 'Enterprise Cloud & AI',
    institution: 'SAP · ProoV · Deloitte Australia',
    period: '2025 – 2026',
    details: [
      'Hands-on certifications spanning SAP Analytics Cloud, Supply Chain AI, and Data Analytics consulting simulations.',
    ],
    items: [
      'SAP — Exploring SAP Analytics Cloud (Sep 2026)',
      'ProoV — Business Analytics Sprint (Jul 2026)',
      'ProoV — Supply Chain Optimization w/ SAP Business AI (Jun 2026)',
      'Deloitte Australia — Data Analytics Simulation, Forage (Jul 2025)',
    ],
    accent: 'lavender',
    motif: 'analytics',
  },
  {
    id: 'certs-core',
    eyebrow: 'Virtual Internship',
    degree: 'IBM SkillsBuild',
    field: 'AI & Cloud Computing',
    institution: 'AICTE & IBM SkillsBuild',
    period: 'Oct – Dec 2026',
    details: [
      'Completed a 4-week virtual internship focused on foundational AI models, predictive maintenance workflows, and IBM Cloud deployment.',
    ],
    items: [
      'AICTE & IBM SkillsBuild — AI & Cloud Computing Virtual Internship',
      'Predictive Maintenance ML Model built with IBM Bob',
      'IBM Granite Foundational AI Automated Workflows',
      'IBM Cloud Hosting, API Integration & Model Monitoring',
    ],
    accent: 'peach',
    motif: 'certs',
  },
  {
    id: 'research',
    eyebrow: 'Academic Publication',
    degree: 'BADSS Research Paper',
    field: 'AI Powered Business Analytics',
    institution: 'Submitted to ICAIET 2027',
    period: 'Co-authored',
    details: [
      'Co-authored "AI Powered Business Analytics and Decision Support System using Machine Learning (BADSS)" — submitted to academic venues including ICAIET 2027.',
    ],
    items: ['Decision Support Systems', 'Machine Learning', 'Business Analytics', 'ICAIET 2027 Submission'],
    accent: 'blue',
    motif: 'research',
  },
];

export const HIGHLIGHT_SLIDES: HighlightSlide[] = [
  {
    id: 'hl-solar',
    label: 'Space-Tech · Time-Series ML',
    title: 'Suryadrishti — Solar Flare Forecasting',
    subtitle: 'Aditya-L1 SoLEXS & HEL1OS X-ray telemetry parsing with LSTM recurrent neural networks (92% classification accuracy).',
    meta: 'Deep Learning · LSTM',
    accent: 'peach',
  },
  {
    id: 'hl-badss',
    label: 'Research Paper',
    title: 'AI Powered Business Analytics (BADSS)',
    subtitle: 'Co-authored Decision Support System paper using Machine Learning, submitted to academic venues including ICAIET 2027.',
    meta: 'Research · ICAIET 2027',
    accent: 'lavender',
  },
  {
    id: 'hl-sap',
    label: 'Enterprise Analytics',
    title: 'Exploring SAP Analytics Cloud',
    subtitle: 'Certified in SAP Analytics Cloud alongside ProoV sprints in Business Analytics & SAP Business AI supply chain optimization.',
    meta: 'SAP · Sep 2026',
    accent: 'blue',
  },
  {
    id: 'hl-github',
    label: 'Open Source & Builds',
    title: 'github.com/SsGauriii',
    subtitle: 'Explore 8 public repositories spanning Python ML, TypeScript on-device CV & audio analysis, Power BI risk, and Spring Boot.',
    meta: 'Verified GitHub',
    accent: 'peach',
    url: 'https://github.com/SsGauriii',
  },
];
