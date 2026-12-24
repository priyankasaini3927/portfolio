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
      "1. [Featured] Smart Complaint Analyzer (Python, Scikit-learn, FastAPI, MongoDB, Streamlit)",
      "2. DeployHub (React, Flask, Docker, Jenkins, AWS)",
      "3. QR Code Generator (Python, MySQL, Flask, AWS)"
    ],
    actionTarget: "projects"
  },
  journey: {
    command: "journey",
    output: [
      "2025: Started exploring programming and AI/ML fundamentals.",
      "2026: Built web and machine learning projects; contributed to E-Cell activities.",
      "NOW: Focused on AI/ML engineering, backend development, and automation."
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
      "Email: rajendrasaini77987@gmail.com",
      "GitHub: github.com/priyankasaini3927",
      "LinkedIn: linkedin.com/in/priyanka-saini-460511261",
      "Let's build something intelligent."
    ],
    actionTarget: "contact"
  }
};
