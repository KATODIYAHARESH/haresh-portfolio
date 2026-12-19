export const profile = {
  name: "Haresh Katodiya",
  displayName: "HARESH KATODIYA",
  role: "AI & ML Engineer",
  tagline: "AI & ML Engineer · Full-Stack Developer · Azure Fundamentals Certified",
  intro: "I build complete, working AI products end to end, not isolated notebooks.",
  location: "Wankaner, Morbi, Gujarat, India",
  email: "hareshkatodiya089@gmail.com",
  phone: "9773106368",
  phoneHref: "+919773106368",
  github: "https://github.com/hareshkatodiya",
  linkedin: "https://www.linkedin.com/in/hareshkatodiya",
  resume: "/resume.txt",
  availability: "Open to internships & placements",
};

export const navLinks = [
  { label: "Work", href: "#work", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Skills", href: "#skills", index: "03" },
  { label: "Contact", href: "#contact", index: "04" },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  description: string;
  tags: string[];
  year: string;
  github: string;
  flag?: string;
  feature?: boolean;
  visual: "rag" | "radar" | "assistant" | "checker" | "drop" | "stock";
};

export const featuredProjects: Project[] = [
  {
    id: "ai-research-agent",
    index: "01",
    title: "AI Research Agent",
    blurb: "One question in. A cited, structured report out.",
    description:
      "Autonomous research pipeline: one question → multiple search queries → fetch & clean live pages → score sources. RAG layer with ChromaDB produces a structured, cited report with limitations and confidence level. Streamlit UI, PDF export, pytest suite.",
    tags: ["Python", "OpenAI API", "ChromaDB", "Streamlit", "Pydantic"],
    year: "2025",
    github: "https://github.com/hareshkatodiya",
    flag: "Featured",
    feature: true,
    visual: "rag",
  },
  {
    id: "tvb-prospecting",
    index: "02",
    title: "TVB Autonomous Startup Prospecting Engine",
    blurb: "Venture intelligence that finds and qualifies itself.",
    description:
      "Venture-intelligence agent for The Venture Build that discovers and qualifies non-US Seed–Series A startups; Gemini evaluates criteria, founder emails validated via DNS MX checks. Tags: Python, Gemini, Streamlit, DNS MX.",
    tags: ["Python", "Gemini", "Streamlit", "DNS MX"],
    year: "2025",
    github: "https://github.com/hareshkatodiya",
    flag: "Client work",
    feature: true,
    visual: "radar",
  },
  {
    id: "jarvis",
    index: "03",
    title: "JARVIS, Personal AI Assistant",
    blurb: "Iron Man-inspired, running in the browser.",
    description:
      "Iron Man-inspired browser assistant with voice recognition, text-to-speech, knowledge base and a Gmail tool-calling agent via Claude API.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind", "Claude API"],
    year: "2026",
    github: "https://github.com/hareshkatodiya",
    visual: "assistant",
  },
  {
    id: "internship-checker",
    index: "04",
    title: "AI Internship Readiness Checker",
    blurb: "Know exactly where you stand. Then fix it.",
    description:
      "AI-powered readiness assessment for students and placement teams. Scores skills, gaps and interview preparedness with a shareable report.",
    tags: ["Next.js", "TypeScript", "Drizzle ORM"],
    year: "2026",
    github: "https://github.com/hareshkatodiya",
    visual: "checker",
  },
  {
    id: "dropwatch",
    index: "05",
    title: "DropWatch",
    blurb: "Idempotent alerts. Zero duplicate pings.",
    description:
      "Price-drop notification platform with idempotent alerts, scheduled checks and a live price ticker.",
    tags: ["Flask", "SQLAlchemy", "APScheduler"],
    year: "2025",
    github: "https://github.com/hareshkatodiya",
    visual: "drop",
  },
  {
    id: "stock-predictor",
    index: "06",
    title: "AI Stock Market Predictor",
    blurb: "Forecasts with an exportable paper trail.",
    description:
      "Bloomberg-terminal-style dashboard with LSTM + Random Forest forecasts, email/Telegram alerts, PDF/Excel export.",
    tags: ["Streamlit", "LSTM", "Random Forest"],
    year: "2025",
    github: "https://github.com/hareshkatodiya",
    visual: "stock",
  },
];

export const moreProjects = [
  {
    title: "AI Lead Generation Agent",
    description: "Automated prospect discovery & qualification pipeline.",
    tags: ["n8n", "Webhooks"],
  },
  {
    title: "Email & Ticket Automation Agent",
    description: "Inbox triage, drafting and ticket routing on autopilot.",
    tags: ["n8n", "LLM"],
  },
  {
    title: "AI Face Detection",
    description: "Real-time detection and recognition with OpenCV.",
    tags: ["OpenCV", "Python"],
  },
  {
    title: "3D Interactive Resume",
    description: "A resume you can fly through in WebGL.",
    tags: ["Three.js", "GSAP"],
  },
  {
    title: "CareerPilot AI",
    description: "Concept: an AI career co-pilot for students.",
    tags: ["Concept", "AI"],
  },
];

export const counters = [
  { value: 10, suffix: "+", label: "GitHub Repos" },
  { value: 100, suffix: "+", label: "Coding Problems Solved" },
  { value: 12, suffix: "+", label: "Projects Built" },
  { value: 4, suffix: "", label: "Certifications" },
];

export const aboutCopy =
  "Motivated B.Tech CSE (AI & ML) student at Marwadi University (2024–2028) who builds complete, working products end to end: RAG-based research agents, autonomous lead-generation engines, voice-enabled assistants, ML dashboards, and modern web frontends. Comfortable across the stack: model training, LLM orchestration, backend services, and polished animated UI. Eager to apply knowledge through internships, placements and collaborative projects.";

export const skillGroups = [
  {
    title: "Languages",
    index: "01",
    skills: ["Python", "TypeScript", "Java", "C", "C++", "SQL", "HTML/CSS/JS"],
  },
  {
    title: "AI / ML / DL",
    index: "02",
    skills: [
      "ML",
      "NLP",
      "LLMs",
      "RAG",
      "AI Agents",
      "ChromaDB",
      "Prompt Engineering",
      "TensorFlow",
      "Scikit-Learn",
      "OpenCV",
      "OpenAI / Gemini / Claude APIs",
    ],
  },
  {
    title: "Frontend",
    index: "03",
    skills: ["React", "Next.js", "Vite", "Tailwind", "Streamlit", "Three.js", "GSAP"],
  },
  {
    title: "Backend & Automation",
    index: "04",
    skills: ["Flask", "SQLAlchemy", "Drizzle ORM", "Pydantic", "APScheduler", "n8n", "Webhooks"],
  },
  {
    title: "Database & Tools",
    index: "05",
    skills: ["MySQL", "SQLite", "Git", "GitHub", "pytest", "Google Colab", "Microsoft Azure"],
  },
];

export const marqueeSkills = [
  "Python",
  "RAG",
  "LLM Agents",
  "React",
  "TypeScript",
  "ChromaDB",
  "Next.js",
  "TensorFlow",
  "n8n",
  "GSAP",
  "Three.js",
  "Flask",
  "Pydantic",
  "Azure",
  "OpenCV",
  "Scikit-Learn",
  "SQLAlchemy",
  "Streamlit",
  "Gemini",
  "Claude API",
];

export const education = [
  {
    period: "2024 — 2028",
    title: "B.Tech CSE (AI & ML)",
    org: "Marwadi University, Rajkot",
    detail:
      "Core computer science with a specialisation in artificial intelligence and machine learning. Building production-grade AI systems alongside coursework.",
    type: "Education",
    status: "Pursuing",
  },
  {
    period: "2025",
    title: "Microsoft Certified: Azure Fundamentals",
    org: "Microsoft",
    detail: "Cloud fundamentals, Azure services, governance and pricing — verified credential.",
    type: "Certification",
    status: "Verified",
  },
  {
    period: "2025",
    title: "Cisco Certificate",
    org: "Cisco Networking Academy",
    detail: "Networking and cybersecurity fundamentals.",
    type: "Certification",
    status: "Completed",
  },
  {
    period: "2024",
    title: "Database Programming with SQL",
    org: "GeeksforGeeks",
    detail: "Relational modelling, joins, subqueries and query optimisation.",
    type: "Certification",
    status: "Completed",
  },
  {
    period: "2024",
    title: "Linux Essentials",
    org: "Linux Professional Institute",
    detail: "Shell, file systems, permissions and command-line workflows.",
    type: "Certification",
    status: "Completed",
  },
];
