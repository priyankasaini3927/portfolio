// Centralized data and configuration for Priyanka's AI/ML + Automation Engineer Portfolio

export const PERSONAL_INFO = {
  name: "Priyanka Saini",
  primaryRole: "AI/ML Engineer",
  secondaryRole: "AI Automation Engineer",
  education: "B.Tech in AI & Data Science",
  tagline: "Currently building with AI + Automation",
  heroHeading: "Hello...! I'm",
  heroName: "Priyanka Saini",
  heroHeadline: "Turning Ideas Into Intelligent Products.",
  heroSubtitle: "AI/ML Engineer",
  heroSecondaryBadge: "AI Automation Engineer",
  heroDescription:
    "I'm a B.Tech student in AI & Data Science, interested in building intelligent applications through machine learning, backend development, and automation.",
  aboutHeadline: "I learn by building, experimenting, and solving real problems.",
  aboutParagraph:
    "I'm a B.Tech student in AI & Data Science who enjoys turning ideas into practical software. I explore machine learning through hands-on projects and combine Python, backend development, and automation to build applications that are useful, understandable, and continuously improving.",

  // Placeholders that can easily be updated in one place:
  email: "priyankasaini.dev007@gmail.com", // EMAIL_PLACEHOLDER
  githubUrl: "https://github.com/priyankasaini3927", // GITHUB_URL_PLACEHOLDER
  linkedinUrl: "https://www.linkedin.com/in/priyanka-saini-460511261", // LINKEDIN_URL_PLACEHOLDER
  resumeUrl: "https://drive.google.com/file/d/1aaLu4kziPKUYyU9_NiwEFvqDIz00Qgix/view?usp=sharing", // RESUME_URL_PLACEHOLDER
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "terminal", label: "Terminal" },
  { id: "contact", label: "Contact" },
];

export const FLOATING_TAGS = [
  { text: "Python", x: "8%", y: "16%", delay: 0.1 },
  { text: "Machine Learning", x: "76%", y: "18%", delay: 0.2 },
  { text: "AI Automation", x: "80%", y: "65%", delay: 0.3 },
  { text: "Backend Engineering", x: "6%", y: "78%", delay: 0.4 },
  { text: "Intelligent Systems", x: "10%", y: "48%", delay: 0.5 },
];

export const ABOUT_CARDS = [
  {
    id: "aiml",
    title: "AI / ML",
    subtitle: "Machine Learning & Applied Intelligence",
    description: "Exploring machine learning algorithms and building data-driven solutions through practical projects.",
    iconName: "BrainCircuit",
    tags: [
      "Python",
      "Scikit-learn",
      "TF-IDF",
      "Classification",
      "Model Evaluation"
    ]
  },
  {
    id: "engineering",
    title: "Backend & Application Engineering",
    subtitle: "Python APIs & Application Development",
    description: "Developing application logic, backend services, and interfaces that connect different parts of a software product.",
    iconName: "Code2",
    tags: [
      "Python",
      "FastAPI",
      "Flask",
      "React",
      "MySQL"
    ]
  },
  {
    id: "automation",
    title: "AI Automation",
    subtitle: "Intelligent Workflows & Integrations",
    description: "Connecting APIs, AI capabilities, and automation workflows to reduce repetitive tasks and build connected systems.",
    iconName: "Workflow",
    tags: [
      "n8n",
      "REST APIs",
      "Docker",
      "GitHub API"
    ]
  }
];

export const TECH_STACK = [
  {
    category: "AI & Machine Learning",
    iconName: "BrainCircuit",
    description: "Libraries and techniques for data processing, feature extraction, and practical machine learning.",
    skills: [
      { name: "Python" },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "Scikit-learn" },
      { name: "TF-IDF" },
      { name: "Classification" },
    ]
  },
  {
    category: "AI Automation & Workflows",
    iconName: "Workflow",
    description: "Tools and integration methods for connecting intelligent services and automating workflows.",
    skills: [
      { name: "n8n" },
      { name: "REST APIs" },
      { name: "Webhooks" },
      { name: "GitHub API" },
    ]
  },
  {
    category: "Backend & Frameworks",
    iconName: "Layers3",
    description: "Frameworks and libraries for building application interfaces, backend services, and interactive applications.",
    skills: [
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "React" },
      { name: "Streamlit" },
      { name: "Tailwind CSS" },
    ]
  },
  {
    category: "Databases",
    iconName: "Database",
    description: "Relational and document databases used for application data storage and management.",
    skills: [
      { name: "MySQL" },
      { name: "MongoDB" },
    ]
  },
  {
    category: "Developer Tools",
    iconName: "Cloud",
    description: "Tools for version control, development, containerization, API testing, and CI/CD workflows.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Jenkins" },
    ]
  },
  {
    category: "Programming Foundations",
    iconName: "Code2",
    description: "Programming and web fundamentals supporting software development.",
    skills: [
      { name: "C" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" },
    ]
  }
];

export const PROJECTS = [
  {
    id: "codevanta",
    number: "01",
    featured: true,
    status: "In Development",
    title: "Codevanta",
    badge: "AI Engineering & Developer Tools",
    tagline: "AI-powered GitHub code analysis and review platform.",
    description: "AI-powered GitHub code analysis and review platform designed to help developers understand, review and improve Python codebases. Backend development is my primary contribution.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "MySQL", "GitHub API", "Docker"],
    highlights: [
      "FastAPI backend services with SQLAlchemy and MySQL persistence",
      "GitHub API integration for repository analysis and review workflows",
      "Containerized backend setup using Docker"
    ],
    previewArchitecture: [
      { label: "Repository", detail: "GitHub API Integration" },
      { label: "Backend", detail: "Python & FastAPI" },
      { label: "ORM & DB", detail: "SQLAlchemy + MySQL" },
      { label: "Environment", detail: "Docker Container" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/Codevanta",
    liveDemoUrl: "",
    image: "/projects/codevanta.png",
  },
  {
    id: "ai-email-classification",
    number: "02",
    featured: false,
    status: "Prototype",
    title: "AI Email Classification & Auto-Reply System",
    badge: "AI Automation",
    tagline: "AI-powered HR email classification and routing prototype.",
    description: "An AI-powered HR email processing system that classifies recruitment emails, evaluates routing conditions and supports automated responses with human-review escalation.",
    technologies: ["Python", "FastAPI", "Gemini API", "React", "IMAP", "SMTP"],
    highlights: [
      "Recruitment email classification and routing condition evaluation",
      "Automated response drafting with human-review escalation",
      "IMAP/SMTP mail handling integrated with FastAPI and React"
    ],
    previewArchitecture: [
      { label: "Ingestion", detail: "IMAP Email Listener" },
      { label: "Classifier", detail: "Gemini API + Routing" },
      { label: "Backend", detail: "FastAPI Service" },
      { label: "Dispatch", detail: "SMTP / Human Review" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/-AI-Email-Classification-and-Auto-Reply-System",
    liveDemoUrl: "",
    image: "/projects/email.png",
  },
  {
    id: "smart-complaint-analyzer",
    number: "03",
    featured: false,
    status: "Working",
    title: "Smart Complaint Analyzer",
    badge: "Machine Learning",
    tagline: "ML-based complaint classification and triage application.",
    description: "A complaint classification and management application using machine learning to categorize incoming complaints and support their processing.",
    technologies: ["Python", "Scikit-learn", "TF-IDF", "Logistic Regression", "FastAPI", "MongoDB", "Streamlit"],
    highlights: [
      "Text feature extraction with TF-IDF and Logistic Regression classification",
      "FastAPI backend service integrated with MongoDB persistence",
      "Interactive Streamlit interface for complaint categorization"
    ],
    previewArchitecture: [
      { label: "Features", detail: "TF-IDF Vectorization" },
      { label: "Model", detail: "Logistic Regression" },
      { label: "API", detail: "FastAPI + MongoDB" },
      { label: "UI", detail: "Streamlit Dashboard" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/Smart-Compliant-Analyzer",
    liveDemoUrl: "",
    image: "/projects/complaint.png",
  },
  {
    id: "qr-code-generator",
    number: "04",
    featured: false,
    status: "Working",
    title: "QR Code Generator",
    badge: "Backend & Web Development",
    tagline: "QR code generation and management with database integration.",
    description: "A web application for generating and managing QR codes with database integration.",
    technologies: ["Python", "Flask", "MySQL"],
    highlights: [
      "Dynamic QR code generation with configurable payloads",
      "Relational record logging and management with MySQL",
      "Flask web server providing backend routes and views"
    ],
    previewArchitecture: [
      { label: "Generator", detail: "Python QR Engine" },
      { label: "Backend", detail: "Flask Web Server" },
      { label: "Database", detail: "MySQL Storage" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/QR-Code-Generator-Management-System",
    liveDemoUrl: "",
    image: "/projects/qrcode.png",
  },
  {
    id: "privora",
    number: "05",
    featured: false,
    status: "Prototype",
    title: "Privora",
    badge: "Privacy Engineering",
    tagline: "Document privacy and selective redaction prototype.",
    description: "A document privacy application that detects sensitive information and supports selective redaction across PDF, DOCX, TXT and CSV documents.",
    technologies: ["Python", "FastAPI", "React", "Document Processing", "JavaScript"],
    highlights: [
      "Sensitive information detection across PDF, DOCX, TXT, and CSV files",
      "Selective redaction workflow with FastAPI backend and React UI",
    ],
    previewArchitecture: [
      { label: "Input", detail: "PDF / DOCX / TXT / CSV" },
      { label: "Backend", detail: "Python & FastAPI" },
      { label: "Redaction", detail: "Selective Masking" },
      { label: "Frontend", detail: "React Interface" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/Privora",
    liveDemoUrl: "",
    image: "/projects/privora.png",
  }
];

export const JOURNEY_TIMELINE = [
  {
    id: "01",
    number: "01",
    stage: "2025",
    year: "2025",
    tag: "2025 · FOUNDATIONS",
    title: "Programming Foundations",
    subtitle: "Beginning Software Development",
    description: "Started learning programming and developing a foundation in software development, logical thinking and problem-solving."
  },
  {
    id: "02",
    number: "02",
    stage: "2026",
    year: "2026",
    tag: "2026 · AI & DATA SCIENCE",
    title: "AI & Data Science",
    subtitle: "B.Tech AI & Data Science",
    description: "Began exploring Artificial Intelligence and Machine Learning through academic learning, experimentation and practical implementation."
  },
  {
    id: "03",
    number: "03",
    stage: "2026",
    year: "2026",
    tag: "2026 · PROJECT BUILDING",
    title: "Building Practical Projects",
    subtitle: "Applied Software & Machine Learning",
    description: "Applied programming and machine learning concepts through practical projects involving Python, backend development, web applications and intelligent systems."
  },
  {
    id: "04",
    number: "04",
    stage: "2026",
    year: "2026",
    tag: "2026 · TECHNICAL LEADERSHIP",
    title: "E-Cell",
    subtitle: "Technical Coordinator",
    description: "Contributing to technical initiatives, event coordination and technical execution as an E-Cell Technical Coordinator."
  },
  {
    id: "05",
    number: "05",
    stage: "NOW",
    year: "NOW",
    tag: "NOW · AI/ML + AUTOMATION",
    title: "Engineering Focus",
    subtitle: "AI/ML Engineering & Automation",
    description: "Developing intelligent applications, working on Codevanta and strengthening backend engineering, applied machine learning and AI-powered automation skills.",
    isDestination: true
  }
];

export const ACHIEVEMENTS = [
  {
    id: "ecell",
    title: "Technical Coordinator",
    organization: "E-Cell",
    category: "Leadership & Technical Coordination",
    description: "Serving as Technical Coordinator at E-Cell, coordinating tech requirements, web workflows, and supporting technical execution for events.",
    badge: "Active Leadership Role",
    iconName: "Award"
  },
  {
    id: "hackerrank-sql",
    title: "SQL Basic Certificate",
    organization: "HackerRank",
    category: "Database & Querying Skill",
    description: "Completed the SQL Basic certification on HackerRank, validating proficiency in relational queries, joins, aggregations, and data retrieval.",
    badge: "Verified Certificate",
    iconName: "Award"
  },
  {
    id: "rkdemy-c-programming-carnival",
    title: "Smart Attendance & Performance Insight System",
    organization: "RKDEMY",
    category: "C Programming Carnival 2026",
    description: "Secured Second Runner-Up at RKDEMY's C Programming Carnival 2026 for developing a C-based student management and academic performance monitoring system featuring attendance tracking, internal assessment evaluation, performance classification and binary file handling.",
    badge: "2nd Runner-Up",
    technology: "C Programming",
    projectUrl: "https://github.com/priyankasaini3927/Smart-Attendance-Performance-Insight-System-C-",
    iconName: "Trophy"
  }
];

export const TERMINAL_COMMANDS = {
  whoami: {
    command: "whoami",
    output: [
      "Priyanka Saini",
      "Role: AI/ML Engineer",
      "Secondary Focus: AI Automation Engineer",
      "Education: B.Tech in Artificial Intelligence & Data Science",
      "Mission: Building intelligent applications and automated workflows."
    ],
    actionTarget: "about"
  },
  skills: {
    command: "skills",
    output: [
      "AI & ML: Python, NumPy, Pandas, Scikit-learn, TF-IDF, Classification",
      "Automation: n8n, REST APIs, Webhooks, GitHub API",
      "Frameworks: FastAPI, Flask, React, Streamlit, Tailwind CSS",
      "Databases: MySQL, MongoDB",
      "Developer Tools: Git, GitHub, Docker, VS Code, Postman, Jenkins",
      "Programming: C, JavaScript, HTML, CSS"
    ],
    actionTarget: "skills"
  },
  projects: {
    command: "projects",
    output: [
      "1. Codevanta [In Development] - AI-powered GitHub code analysis & review platform (Python, FastAPI, SQLAlchemy, MySQL, GitHub API, Docker)",
      "2. AI Email Classification & Auto-Reply System [Prototype] - HR email classification & routing system (Python, FastAPI, Gemini API, React, IMAP, SMTP)",
      "3. Smart Complaint Analyzer [Working] - ML complaint classification & management app (Python, Scikit-learn, TF-IDF, Logistic Regression, FastAPI, MongoDB, Streamlit)",
      "4. QR Code Generator [Working] - QR code generation & management with database integration (Python, Flask, MySQL)",
      "5. Privora [Prototype] - Document privacy & selective redaction app for PDF, DOCX, TXT, CSV (Python, FastAPI, React)"
    ],
    actionTarget: "projects"
  },
  journey: {
    command: "journey",
    output: [
      "01 [2025] Programming Foundations — Beginning Software Development",
      "02 [2026] AI & Data Science — B.Tech AI & Data Science",
      "03 [2026] Building Practical Projects — Applied Software & Machine Learning",
      "04 [2026] E-Cell — Technical Coordinator",
      "05 [NOW]  Engineering Focus — AI/ML Engineering & Automation (Codevanta)"
    ],
    actionTarget: "journey"
  },
  focus: {
    command: "focus",
    output: [
      "Core Interests: Applied Machine Learning, AI-powered Applications, Backend Engineering, and Workflow Automation.",
      "Approach: Combining AI, software engineering, and automation to build useful products."
    ],
    actionTarget: "about"
  },
  status: {
    command: "status",
    output: [
      "Status: Actively learning and building.",
      "System: Ready & Responsive.",
      "Focus: Open to internships, entry-level opportunities, and collaborative projects."
    ],
    actionTarget: "contact"
  },
  contact: {
    command: "contact",
    output: [
      `Email: ${PERSONAL_INFO.email}`,
      "GitHub: github.com/priyankasaini3927",
      "LinkedIn: linkedin.com/in/priyanka-saini-460511261",
      "Let's build something intelligent."
    ],
    actionTarget: "contact"
  }
};
