export interface Project {
  title: string;
  category: "Full-Stack & Backend" | "Web Apps" | "Research Publications";
  description: string;
  tags: string[];
  github?: string;
  liveDemo?: string;
  paperLink?: string;
  conference?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  skills: string[];
  highlight?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; iconName: string }[];
}

export const portfolioData = {
  personal: {
    name: "Bhavesh Karapu",
    shortName: "Bhavesh",
    title: "Associate Software Engineer",
    company: "BNP Paribas",
    experienceYears: "2+",
    location: "India",
    email: "bhaveshkarapu.dev@gmail.com", // standard contact alias or mailto fallback
    github: "https://github.com/bhavesh090802",
    linkedin: "https://linkedin.com/in/bhavesh-karapu",
    resumeUrl: "/resume.pdf",
    taglines: [
      "Associate Software Engineer at BNP Paribas",
      "Enterprise Banking Systems Specialist (ISO 20022)",
      "Agentic AI & MCP Workflow Pioneer",
      "Full-Stack Architect & Core Java Engineer",
    ],
    about: {
      intro:
        "I am an Associate Software Engineer at BNP Paribas India Solutions with deep domain expertise in mission-critical financial backend systems, ISO 20022 payment migrations, and enterprise banking architectures.",
      detailed:
        "At BNP Paribas, I spearheaded mission-critical components for MT-to-MX (ISO 20022) payment message transformation, Prowide software upgrades, and Core Banking SDK enhancements for LoanIQ and Risk Atlas Germany. Passionate about engineering acceleration, I pioneered the adoption of Agentic AI workflows utilizing the Model Context Protocol (MCP) and Sweep AI to streamline code refactoring and technical documentation.",
      award: {
        title: "Rising Star Award",
        org: "BNP Paribas India Solutions Pvt Ltd",
        date: "March 2026",
        description:
          "Honored with the prestigious Rising Star Award in recognition of outstanding technical accountability, exemplary problem solving in financial messaging architecture, and cross-functional team collaboration.",
      },
      stats: [
        { label: "Years Experience", value: "2+" },
        { label: "Enterprise Projects", value: "4+" },
        { label: "Research Papers", value: "2" },
        { label: "Production Reliability", value: "99.9%" },
      ],
    },
  },

  experiences: [
    {
      role: "Associate Software Engineer",
      company: "BNP Paribas India Solutions Pvt Ltd",
      location: "Bangalore, Karnataka",
      period: "Jan 2024 – Present",
      type: "Full-Time",
      highlight: "Rising Star Award Recipient (March 2026)",
      description: [
        "Architected Core LoanIQ SDK & APIs: Engineered custom LoanIQ SDK/API extensions, including an automated LoanIQ API to programmatically calculate and manage complex facility Amortization Increase/Decrease schedules, accelerating trade/credit processing velocity.",
        "Accelerated Financial API Delivery via AI: Leveraged AI-assisted engineering practices into the LoanIQ SDK/API development lifecycle, boosting code generation speed, shortening delivery cycles, and ensuring strict financial contract adherence.",
        "Led ISO 20022 (MT-to-MX) Payment Migration: Spearheaded end-to-end MT-to-MX payment migration for Belgium and led downstream integration and testing across international banking territories (France, US/Canada, UK, Germany).",
        "Directed SWIFT Compliance & SR26 Upgrades: Managed cross-regional Prowide software releases for SWIFT compliance, leading the SR26 standard upgrade and hybrid address rollout across global payment channels.",
        "Engineered Banking Risk & Earmark Capabilities: Developed mission-critical credit risk features for Risk Atlas Germany / Project Earmark using Java, Spring Boot, and high-performance REST APIs.",
        "Appointed AI Subject Matter Expert (SPOC): Served as team-wide AI SPOC, pioneering Agentic AI via MCP (connecting IDE and JIRA) to automate technical documentation, routine engineering tasks, and pipeline workflows.",
        "Engineered Automated Testing & Quality Frameworks: Designed a skills-based automation tool (skills.md framework) to programmatically generate JUnit test suites, integrating SonarQube quality gates to enforce high code coverage.",
        "Maintained Global Core Banking Reliability: Resolved critical production incidents affecting international payment flows and LoanIQ downstream integrations, instituting root-cause fixes to maintain uninterrupted business continuity.",
      ],
      skills: [
        "Java",
        "Spring Boot",
        "LoanIQ SDK & APIs",
        "ISO 20022 (MT-to-MX)",
        "SWIFT & SR26",
        "REST APIs",
        "Agentic AI & MCP",
        "JUnit & SonarQube",
        "OracleDB",
      ],
    },
    {
      role: "Software Engineer Intern",
      company: "ConSecure Technologies Pvt. Ltd.",
      location: "India",
      period: "May 2023 – Jun 2023",
      type: "Internship",
      description: [
        "Engineered a Centralized Issue Management & Ticketing platform utilizing FastAPI, asynchronous Python, and Angular.",
        "Built responsive real-time status dashboards, incident categorization pipelines, and role-based access control.",
        "Optimized database queries and API response latencies for high-concurrency ticket routing.",
      ],
      skills: ["Python", "FastAPI", "Angular", "AsyncIO", "REST APIs", "PostgreSQL/MySQL"],
    },
    {
      role: "Software Engineer Intern",
      company: "Prinston Smart Engineers",
      location: "India",
      period: "May 2022 – Jun 2022",
      type: "Internship",
      description: [
        "Developed an end-to-end Event Management platform using PHP and MySQL featuring interactive ticket bookings and schedule tracking.",
        "Designed and implemented a Netflix-style responsive OTT media streaming web interface with rich media cards and dynamic video player views.",
      ],
      skills: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3", "UI/UX Design"],
    },
  ] as Experience[],

  skillCategories: [
    {
      category: "Programming Languages",
      skills: [
        { name: "Java (Core & Enterprise)", level: 95, iconName: "Coffee" },
        { name: "Python", level: 90, iconName: "Terminal" },
        { name: "SQL", level: 90, iconName: "Database" },
        { name: "TypeScript", level: 85, iconName: "Code2" },
        { name: "JavaScript (ES6+)", level: 90, iconName: "FileCode" },
      ],
    },
    {
      category: "Backend & Systems",
      skills: [
        { name: "Spring Boot", level: 95, iconName: "Server" },
        { name: "RESTful APIs", level: 95, iconName: "Globe" },
        { name: "FastAPI", level: 88, iconName: "Zap" },
        { name: "Node.js & Express", level: 85, iconName: "Layers" },
        { name: "ISO 20022 / Financial Protocols", level: 92, iconName: "ShieldCheck" },
      ],
    },
    {
      category: "Frontend & Full-Stack",
      skills: [
        { name: "Angular", level: 88, iconName: "Compass" },
        { name: "Next.js & React", level: 86, iconName: "Atom" },
        { name: "Tailwind CSS", level: 92, iconName: "Palette" },
        { name: "HTML5 & CSS3", level: 95, iconName: "Layout" },
      ],
    },
    {
      category: "Databases & Storage",
      skills: [
        { name: "OracleDB", level: 90, iconName: "Database" },
        { name: "MySQL", level: 90, iconName: "HardDrive" },
        { name: "MongoDB", level: 85, iconName: "Cpu" },
        { name: "OpenSearch", level: 80, iconName: "Search" },
      ],
    },
    {
      category: "AI, Tools & Architecture",
      skills: [
        { name: "Agentic AI & MCP", level: 92, iconName: "Bot" },
        { name: "Sweep AI / AI Workflows", level: 90, iconName: "Sparkles" },
        { name: "Git & GitHub", level: 95, iconName: "GitBranch" },
        { name: "SonarQube & Code Quality", level: 88, iconName: "CheckCircle2" },
        { name: "Agile, Scrum & JIRA", level: 92, iconName: "Workflow" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      title: "Splitwise Clone",
      category: "Full-Stack & Backend",
      featured: true,
      description:
        "Complete enterprise-grade backend for a Splitwise expense-sharing ecosystem. Includes smart debt simplification algorithms, multi-user split calculations, JWT-secured REST APIs, and MongoDB group tracking.",
      tags: ["Node.js", "Express", "MongoDB", "JWT", "REST API", "Debt Simplification"],
      github: "https://github.com/bhavesh090802/splitwise-clone",
    },
    {
      title: "Event Management Web App",
      category: "Web Apps",
      featured: true,
      description:
        "Full-featured modern event management and ticketing platform deployed on Vercel. Features interactive booking pipelines, dynamic seat reservations, event schedules, and responsive UI.",
      tags: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel", "Event API"],
      github: "https://github.com/bhavesh090802/eventManagement",
      liveDemo: "https://event-management-six-topaz.vercel.app",
    },
    {
      title: "Modern E-Commerce Web Store",
      category: "Web Apps",
      featured: true,
      description:
        "High-performance modern e-commerce storefront with dynamic product discovery, interactive shopping bag, checkout flow, and fluid micro-interactions deployed live on Vercel.",
      tags: ["JavaScript", "React", "CSS Modules", "E-Commerce", "Vercel"],
      github: "https://github.com/bhavesh090802/ecommerce-web",
      liveDemo: "https://ecommerce-web-snowy.vercel.app",
    },
    {
      title: "Centralized Ticketing & Issue System",
      category: "Full-Stack & Backend",
      featured: false,
      description:
        "Enterprise issue management platform engineered for ConSecure Technologies. Built with async FastAPI to process high-throughput support tickets, SLA alerts, and Angular dashboard metrics.",
      tags: ["FastAPI", "Python", "Angular", "AsyncIO", "REST API"],
      github: "https://github.com/bhavesh090802/ticketing",
    },
    {
      title: "Handwritten Telugu Character Recognition",
      category: "Research Publications",
      featured: true,
      conference: "ICDCOT-2024 Conference | IEEE",
      description:
        "Published IEEE research paper introducing a high-accuracy ML classification pipeline for handwritten Telugu characters. Leverages contour extraction, morphological filters, and Scikit-learn models.",
      tags: ["Python", "OpenCV", "Scikit-Learn", "Machine Learning", "IEEE Xplore"],
      github: "https://github.com/bhavesh090802/Hanwritten-Telugu-Character-Recognition",
      paperLink: "https://ieeexplore.ieee.org/document/10515646",
    },
    {
      title: "Handwritten Telugu Recognition: A Detailed Survey",
      category: "Research Publications",
      featured: true,
      conference: "IC-CUBE 2023 | STM Journals",
      description:
        "Comprehensive academic literature survey examining state-of-the-art optical character recognition (OCR) and machine learning methodologies for Indic Dravidian handwritten scripts.",
      tags: ["ML Survey", "Indic OCR", "Computer Vision", "STM Journals"],
      paperLink: "https://engineeringjournals.stmjournals.in/index.php/JoITI/article/view/7594",
    },
    {
      title: "Netflix-Style OTT Streaming Platform",
      category: "Web Apps",
      featured: false,
      description:
        "Rich media streaming interface featuring movie/series catalogs, responsive video player integration, categorized recommendation carousels, and watchlist management.",
      tags: ["PHP", "MySQL", "JavaScript", "CSS3", "Media UI"],
      github: "https://github.com/bhavesh090802/OTT",
    },
    {
      title: "Rescue App (Emergency Assistance)",
      category: "Web Apps",
      featured: false,
      description:
        "Real-time emergency assistance and notification system designed to rapidly broadcast user geolocation coordinates and alert primary rescue contacts during distress.",
      tags: ["JavaScript", "Geolocation API", "Emergency UI", "PWA"],
      github: "https://github.com/bhavesh090802/rescue_app",
    },
    {
      title: "FitTrack Gym Management",
      category: "Web Apps",
      featured: false,
      description:
        "Automated gym member management system tracking subscription cycles, trainer assignments, attendance records, and fitness package billing.",
      tags: ["PHP", "MySQL", "Admin Dashboard", "Database Design"],
      github: "https://github.com/bhavesh090802/GYM",
    },
    {
      title: "Rentals Management Platform",
      category: "Web Apps",
      featured: false,
      description:
        "Web platform handling rental inventory cataloging, customer rental agreements, availability schedules, and return timestamp validations.",
      tags: ["PHP", "MySQL", "Inventory Management", "Web App"],
      github: "https://github.com/bhavesh090802/Rentals",
    },
  ] as Project[],
};
