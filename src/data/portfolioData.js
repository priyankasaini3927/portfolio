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
  email: "rajendrasaini77987@gmail.com", // EMAIL_PLACEHOLDER
  githubUrl: "https://github.com/priyankasaini3927", // GITHUB_URL_PLACEHOLDER
  linkedinUrl: "https://www.linkedin.com/in/priyanka-saini-460511261", // LINKEDIN_URL_PLACEHOLDER
  resumeUrl: "#", // RESUME_URL_PLACEHOLDER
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
    category: "Programming",
    iconName: "Code2",
    description: "Core languages used for algorithms, software development, and scripting.",
    skills: [
      { name: "Python", highlight: "Primary" },
      { name: "JavaScript", highlight: "Web" },
      { name: "C", highlight: "Foundations" },
    ]
  },
  {
    category: "AI / ML",
    iconName: "BrainCircuit",
    description: "Libraries and tools for data handling, feature engineering, and model training.",
    skills: [
      { name: "NumPy", highlight: "Math" },
      { name: "Pandas", highlight: "Data" },
      { name: "Scikit-learn", highlight: "ML Models" },
      { name: "Machine Learning", highlight: "Algorithms" },
    ]
  },
  {
    category: "Web Development",
    iconName: "Layers3",
    description: "Modern frontend frameworks and backend web service tools.",
    skills: [
      { name: "React", highlight: "UI" },
      { name: "FastAPI", highlight: "APIs" },
      { name: "Flask", highlight: "Backend" },
      { name: "HTML", highlight: "Structure" },
      { name: "CSS", highlight: "Styling" },
    ]
  },
  {
    category: "Database",
    iconName: "Database",
    description: "Data persistence systems for structured records and document storage.",
    skills: [
      { name: "MySQL", highlight: "Relational" },
      { name: "MongoDB", highlight: "NoSQL" },
    ]
  },
  {
    category: "Cloud / DevOps",
    iconName: "Cloud",
    description: "Infrastructure, source control, and containerization tooling.",
    skills: [
      { name: "AWS", highlight: "Cloud" },
      { name: "Git", highlight: "VCS" },
      { name: "GitHub", highlight: "Code" },
      { name: "Docker", highlight: "Containers" },
      { name: "Jenkins", highlight: "CI/CD" },
    ]
  },
  {
    category: "Automation",
    iconName: "Workflow",
    description: "Workflow orchestration platforms and web API integration protocols.",
    skills: [
      { name: "n8n", highlight: "Workflows" },
      { name: "APIs", highlight: "REST/Webhooks" },
    ]
  }
];

export const PROJECTS = [
  {
    id: "smart-complaint-analyzer",
    number: "01",
    featured: true,
    title: "Smart Complaint Analyzer",
    badge: "Primary Featured Project",
    tagline: "AI-powered complaint classification and management system.",
    description: "An AI-assisted complaint classification and triage system built to parse incoming issue text, predict appropriate categories, and route tickets systematically to streamline issue tracking and operational triage.",
    technologies: ["Python", "Scikit-learn", "FastAPI", "MongoDB", "Streamlit"],
    highlights: [
      "Natural language preprocessing and feature extraction pipeline",
      "Multi-category issue classification using Scikit-learn models",
      "FastAPI backend microservice integrated with MongoDB persistence",
      "Interactive Streamlit dashboard interface for real-time ticket triage"
    ],
    previewArchitecture: [
      { label: "Input Text", detail: "Customer issue / complaint string" },
      { label: "Classifier", detail: "Scikit-learn ML Text Model" },
      { label: "API Gateway", detail: "FastAPI Async Endpoints" },
      { label: "Database", detail: "MongoDB Issue Collections" },
      { label: "Dashboard", detail: "Streamlit Operations UI" },
    ],
    githubUrl: "https://github.com/priyankasaini3927/Smart-Compliant-Analyzer", // GITHUB_URL_PLACEHOLDER
    liveDemoUrl: "", // LIVE_DEMO_URL_PLACEHOLDER
    image: "/projects/complaint-analyzer.png",
  },
  {
    id: "deployhub",
    number: "02",
    featured: false,
    title: "DeployHub",
    badge: "Cloud & DevOps",
    tagline: "A platform for streamlined application deployment and management.",
    description: "A centralized platform concept designed for managing deployment lifecycles, integrating application source code with containerized environments, CI/CD pipelines, and cloud hosting.",
    technologies: ["React", "Flask", "Docker", "Jenkins", "AWS"],
    highlights: [
      "React dashboard interface for deployment triggers and status logs",
      "Flask backend service coordinating build and deployment steps",
      "Containerized deployment configuration using Docker",
      "Automated build workflow setup with Jenkins on AWS"
    ],
    previewArchitecture: [
      { label: "Frontend", detail: "React Control Panel" },
      { label: "Server", detail: "Flask Dispatcher" },
      { label: "Containers", detail: "Dockerized Images" },
      { label: "Pipeline", detail: "Jenkins on AWS" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/DeployHub", // GITHUB_URL_PLACEHOLDER
    liveDemoUrl: "#", // LIVE_DEMO_URL_PLACEHOLDER
    image: "/projects/deployhub.png",
  },
  {
    id: "qr-code-generator",
    number: "03",
    featured: false,
    title: "QR Code Generator",
    badge: "Web & Database Integration",
    tagline: "QR code generation and management application with database integration.",
    description: "A web utility application for generating customized QR codes with flexible payload configurations, coupled with relational database logging to track generation history.",
    technologies: ["Python", "MySQL", "Flask", "AWS"],
    highlights: [
      "Dynamic QR code synthesis engine with custom payload parameters",
      "Relational record logging and metadata tracking with MySQL",
      "Flask application server providing RESTful endpoints",
      "Hosted and served using AWS cloud infrastructure"
    ],
    previewArchitecture: [
      { label: "Synthesis", detail: "Python QR Engine" },
      { label: "Web Server", detail: "Flask REST API" },
      { label: "Storage", detail: "MySQL Relational DB" },
      { label: "Hosting", detail: "AWS Cloud" }
    ],
    githubUrl: "https://github.com/priyankasaini3927/QR-Code-Generator-Management-System", // GITHUB_URL_PLACEHOLDER
    liveDemoUrl: "#", // LIVE_DEMO_URL_PLACEHOLDER
    image: "/projects/qr-generator.png",
  }
];

export const JOURNEY_TIMELINE = [
  {
    year: "2025",
    title: "Started Building & AI/ML Exploration",
    subtitle: "Foundations & Core Engineering",
    description: "Started building programming projects and exploring the fundamentals of Artificial Intelligence and Machine Learning through hands-on practice."
  },
  {
    year: "2026",
    title: "AI & Data Science | E-Cell Technical Coordinator",
    subtitle: "Leadership, Web Development & AI Projects",
    description: "Serving as Technical Coordinator at E-Cell while building full-stack web applications, integrating machine learning models, and exploring cloud and DevOps."
  },
  {
    year: "2026",
    title: "AWS, DevOps & Automation",
    subtitle: "Docker, Jenkins & Workflow Automation",
    description: "Expanding technical breadth with containerization (Docker), continuous integration (Jenkins), cloud hosting (AWS), and workflow automation (n8n)."
  },
  {
    year: "NOW / FUTURE",
    title: "AI/ML + Automation Engineering",
    subtitle: "Connecting Intelligence with Software",
    description: "Dedicated to growing as an AI/ML and Automation Engineer who connects AI models with reliable software and automation to build useful products."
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
  }
];

export const TERMINAL_COMMANDS = {
  whoami: {
    command: "whoami",
    output: [
      "Priyanka",
      "Role: AI/ML Engineer (Primary) • Automation Engineer (Secondary)",
      "Background: B.Tech in AI & Data Science",
      "Mission: Building intelligent applications and automated workflows."
    ],
    actionTarget: "about"
  },
  skills: {
    command: "skills",
    output: [
      "Programming: Python, JavaScript, C, Java",
      "AI / ML: NumPy, Pandas, Scikit-learn, Machine Learning",
      "Web Dev: React, FastAPI, Flask, HTML, CSS",
      "Database: MySQL, MongoDB",
      "Cloud & DevOps: AWS, Git, GitHub, Docker, Jenkins",
      "Automation: n8n, APIs"
    ],
    actionTarget: "skills"
  },
  projects: {
    command: "projects",
    output: [
      "1. [Featured] Smart Complaint Analyzer (Python, Scikit-learn, FastAPI, MongoDB, Streamlit)",
      "2. DeployHub (React, Flask, Docker, Jenkins, AWS)",
      "3. QR Code Generator (Python, MySQL, Flask, AWS)"
    ],
    actionTarget: "projects"
  },
  journey: {
    command: "journey",
    output: [
      "2025: Started building projects & exploring AI/ML fundamentals",
      "2026: E-Cell Technical Coordinator, Web & ML projects, AWS/DevOps",
      "NOW: Focused on AI/ML + Automation engineer positioning"
    ],
    actionTarget: "journey"
  },
  focus: {
    command: "focus",
    output: [
      "Core Interests: AI/ML, coding, building AI-powered applications, UI, automation, software engineering",
      "Positioning: Connect AI with software and automation to turn ideas into useful products."
    ],
    actionTarget: "about"
  },
  status: {
    command: "status",
    output: [
      "● Status: Building something new...",
      "● System: Ready & Responsive",
      "● Focus: Available for internships, entry roles, and collaborative projects"
    ],
    actionTarget: "contact"
  },
  contact: {
    command: "contact",
    output: [
      "Email: priyanka.aiml.eng@gmail.com",
      "GitHub: github.com/priyanka-aiml",
      "LinkedIn: linkedin.com/in/priyanka-aiml",
      "Let's build something intelligent."
    ],
    actionTarget: "contact"
  }
};
