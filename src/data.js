export const profile = {
  name: "Madana GS",
  role: "Full-Stack & AI Engineer",
  location: "Based in Bengaluru, India",
  badgeTop: "MG.",
  badgeBottom: "Hackathon Winner",
  email: "madangsnaik@gmail.com",
  phone: "+91-8904026092",
  linkedin: "https://linkedin.com/in/madangs89",
  github: "https://github.com/madangs89",
};

export const stats = [
  { value: "8.6", label: "CGPA / 10" },
  { value: "700+", label: "Beat solo at CosmoHack 1.0" },
  { value: "4", label: "Production-grade systems shipped" },
  { value: "3", label: "Hackathons placed in" },
];

export const badgeDetail = {
  title: "CosmoHack 1.0 — 1st Place",
  body: "Took 1st place at CosmoHack 1.0 as a solo participant, competing against 700+ entrants across teams.",
  link: "#",
};

export const projects = [
  {
    slug: "overthink",
    year: "2026",
    name: "Overthink",
    icon: "🧠",
    tag: "AI · LEARNING PLATFORM",
    meta: "AI PIPELINE | SPACED REPETITION",
    description:
      "AI-powered spaced-repetition learning platform that turns rich-text notes into adaptive quizzes.",
    longDescription:
      "Overthink transforms rich-text notes into adaptive quizzes and personalized revision schedules, so retention is driven by what you actually forget — not a fixed calendar.",
    highlights: [
      "Built an offline-first rich-text editor using IndexedDB with timestamp-based reconciliation between local and server copies, allowing users to continue editing seamlessly during network interruptions while preserving data consistency.",
      "Engineered an LLM-driven revision engine that performs word-level diff analysis on updated notes, generates structured quizzes, evaluates learner responses, measures knowledge retention, and continuously adapts future revision schedules.",
      "Designed an event-driven AI pipeline powered by BullMQ and Redis to execute long-running quiz generation, OCR processing, document indexing, and embedding creation asynchronously without blocking user interactions.",
      "Implemented a Retrieval-Augmented Generation (RAG) pipeline (OCR → Embeddings → Supabase pgvector → Semantic Retrieval) to enable context-aware chatbot responses, intelligent document search, and AI-powered quiz generation from uploaded study material.",
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "React",
      "Prisma",
      "Redis",
      "BullMQ",
      "RAG",
      "Google Gemini API",
      "Supabase pgvector",
      "IndexedDB",
      "Express.js",
      "JWT",
      "Tailwind CSS",
      "SQL",
      "Docker",
      "Postman",
      "Vercel",
    ],
    image:
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782824337/overthnk2_m7drbt.png",
    gallery: [
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830196/Screenshot_2026-06-30_194513_pdyjx3.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830198/Screenshot_2026-06-30_194527_bnxwzb.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830202/Screenshot_2026-06-30_195713_tinowg.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830197/Screenshot_2026-06-30_195729_coaiyv.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830195/Screenshot_2026-06-30_195804_kbhcga.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830195/Screenshot_2026-06-30_195820_belmtr.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830197/Screenshot_2026-06-30_195852_yedu6s.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830198/Screenshot_2026-06-30_200109_q0xyp3.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782830198/Screenshot_2026-06-30_200127_rrhn0e.png",
    ],
    github: "https://github.com/madangs89/Dreaming",
    video: [
      "https://res.cloudinary.com/dyl1hpkdx/video/upload/v1782826605/herovedio_lqx7iz.mp4",
    ],
  },
  {
    slug: "ai-career-platform",
    year: "2025",
    name: "AI Career Platform",
    icon: "◆",
    tag: "RESUME · INTERVIEW PREP",
    meta: "ASYNC JOB PROCESSING",
    description:
      "Resume, LinkedIn & interview-prep platform with async LLM pipelines and credit-based AI quotas.",
    longDescription:
      "An end-to-end career toolkit: upload a resume, get it parsed, rewritten section-by-section by an LLM, published to LinkedIn, and paired with a structured interview-prep tracker.",
    highlights: [
      "AI resume pipeline that parses PDF/DOCX into structured data and rewrites skills, projects, and experience using LLM APIs with schema-enforced output validation.",
      "Async AI job processing with Redis + BullMQ worker queues, streaming real-time progress over Socket.IO to decouple LLM tasks from the request lifecycle.",
      "Write-behind Redis caching for resume edits with scheduled MongoDB bulk flushes, plus credit-based AI quota enforcement integrated with Razorpay payments and LinkedIn OAuth publishing.",
      "Interview-prep module (DSA, OOPS, DBMS, OS, CN) with per-topic progress tracking, bookmarks, and difficulty analytics.",
    ],
    techStack: [
      "Node.js",
      "React",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "MongoDB",
      "Express.js",
      "JWT",
      "Razorpay",
      "LinkedIn OAuth",
      "REST APIs",
      "Tailwind CSS",
      "Redux",
      "Cloudinary",
      "Postman",
      "Vercel",
    ],
    image:
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782825965/ai_carrer_vhipa1.webp",
    gallery: [],
    video: [
      "https://res.cloudinary.com/dyl1hpkdx/video/upload/v1782827288/ai_carreer_rndrjs.mp4",
    ],
    github: "https://github.com/madangs89/CoPolish",

  },
  {
    slug: "schema-genius",
    year: "2025",
    name: "Schema Genius",
    icon: "⌬",
    tag: "BACKEND AUTOMATION",
    meta: "MULTI-DB CODE GENERATION",
    description:
      "Converts natural language prompts into structured schemas and production-ready backend codebases.",
    longDescription:
      "Describe your data model in plain English — Schema Genius generates the schema, the CRUD APIs, auth setup, dummy data, and a README, across five different database engines.",
    highlights: [
      "AI system that converts natural language prompts into structured JSON schemas and production-ready backend codebases with schema-enforced output validation.",
      "Multi-database schema generation across PostgreSQL, MySQL, MongoDB, DynamoDB, and Neo4j — auto-generates CRUD APIs, auth setup, dummy data, and README.",
      "Real-time event-driven architecture using Socket.IO + Redis Pub/Sub for live schema-editing updates.",
      "GitHub OAuth + REST API for one-click repo creation and automated code push, with Redis-based prompt and data caching for scalable design.",
    ],
    techStack: [
      "Node.js",
      "Redis",
      "Socket.IO",
      "PUB/SUB",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "DynamoDB",
      "Neo4j",
      "REST APIs",
      "GitHub OAuth",
      "JWT",
      "Docker",
      "Postman",
      "Render",
    ],
    image:
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782825964/schema_geniums_k3cmsz.webp",
    gallery: [
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782827767/Screenshot_2025-10-28_113310_gii8hw.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782827767/Screenshot_2025-10-28_113334_lixbm8.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782827766/Screenshot_2025-10-28_113411_iknxrn.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782827766/Screenshot_2025-10-28_113531_ihluap.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782827767/Screenshot_2025-10-28_113557_muaa03.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782827767/Screenshot_2025-10-28_113638_pokx4c.png",
    ],
    github: "https://github.com/madangs89/DatabaseAi",
    live: "https://database-ai-five.vercel.app/",
    video: [
      "https://res.cloudinary.com/dyl1hpkdx/video/upload/v1782827241/Schema_Genius_vedio_xjn803.mp4",
    ],
    honor:
      "Honorable Mention — recognized for innovation and system-level engineering design.",
  },
  {
    slug: "instaclone",
    year: "2024",
    name: "InstaClone",
    icon: "▣",
    tag: "REAL-TIME SOCIAL PLATFORM",
    meta: "MICROSERVICES ARCHITECTURE",
    description:
      "Microservices social platform with real-time messaging, reels, stories and a personal chatbot.",
    longDescription:
      "A from-scratch Instagram-style platform built as independent microservices, with real-time messaging and notifications running across service boundaries.",
    highlights: [
      "Microservices backend with independent services for Users, Posts, Stories, and Messaging, keeping clear service boundaries and modularity.",
      "Distributed real-time messaging and notifications using Socket.IO + Redis Pub/Sub across services.",
      "JWT-based authentication with protected routes enforcing secure inter-service and client-server communication; Cloudinary integration for media uploads.",
      "Reels, stories with view tracking, likes, comments, follow/unfollow system, and an integrated personal chatbot.",
    ],
    techStack: [
      "Node.js",
      "Microservices",
      "Socket.IO",
      "Redis Pub/Sub",
      "MongoDB",
      "Express.js",
      "JWT",
      "React",
      "Cloudinary",
      "REST APIs",
      "Tailwind CSS",
      "Redux",
      "Docker",
      "Postman",
      "Render",
    ],
    image:
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782825964/clone_vaffhj.webp",
    gallery: [
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828308/Screenshot_2026-06-30_193210_zgxyly.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828309/Screenshot_2026-06-30_193234_xzbsfr.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828308/Screenshot_2026-06-30_193248_alrl42.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828310/Screenshot_2026-06-30_193304_o0cveo.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828309/Screenshot_2026-06-30_193352_sbkqjr.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828310/Screenshot_2026-06-30_193328_g4smjs.png",
      "https://res.cloudinary.com/dyl1hpkdx/image/upload/v1782828311/Screenshot_2026-06-30_193409_bqqfhu.png",
    ],
    video: [
      "https://res.cloudinary.com/dyl1hpkdx/video/upload/v1782827235/insta_clone_vedio_hoocyg.mp4",
    ],
    github: "https://github.com/madangs89/Instagram-Clone-Mern",
    live: "https://instagram-eight-peach.vercel.app/auth",
  },
];

export const skillGroups = [
  {
    category: "Languages",
    icon: "{ }",
    items: ["JavaScript", "TypeScript", "C++"],
  },
  {
    category: "Backend",
    icon: "◧",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "OAuth2",
      "BullMQ",
      "Socket.IO",
      "Prisma",
    ],
  },
  {
    category: "Frontend",
    icon: "▢",
    items: ["React.js", "Redux", "Context API", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Databases",
    icon: "▤",
    items: ["SQL", "MongoDB", "Redis"],
  },
  {
    category: "AI / LLM",
    icon: "✦",
    items: ["Gemini API", "RAG Systems", "LangChain", "Prompt Engineering"],
  },
  {
    category: "Tools",
    icon: "⚙",
    items: ["Git", "Docker", "Postman", "Vercel", "Supabase", "Razorpay"],
  },
];

export const achievements = [
  {
    place: "1st",
    title: "CosmoHack 1.0 Hackathon",
    detail: "Solo participant among 700+ entrants",
  },
  {
    place: "2nd",
    title: "Battle of Bytes Hackathon",
    detail: "Among 36 teams — AI-powered resume analysis system",
  },
  {
    place: "★",
    title: "Schema Genius",
    detail: "Honorable mention for system-level engineering design",
  },
];

export const experience = {
  role: "AI for Sustainability Virtual Intern",
  org: "1M1B × IBM SkillsBuild (AICTE-supported)",
  period: "DEC 2025 – JAN 2026",
  location: "Remote · Bengaluru, India",
  points: [
    "Completed a structured internship on responsible AI and UN SDG-aligned sustainability concepts.",
    "Designed AI and RAG systems to address real-world sustainability problems.",
  ],
};

export const education = {
  school: "Alliance University",
  degree: "B.Tech, Computer Science and Engineering",
  cgpa: "CGPA 8.6 / 10",
  period: "JUN 2023 – MAY 2027",
  location: "Bengaluru, India",
};

export const certifications = [
  "Oracle Cloud Infrastructure 2025 — Certified AI Foundations Associate",
  "Introduction to Machine Learning — NPTEL",
  "Introduction to Database Management Systems — NPTEL",
];
