import { Icons, IconProps } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
type CustomIcon = (props: IconProps) => JSX.Element;

interface SocialLink {
  name: string;
  url: string;
  icon: CustomIcon;
  navbar: boolean;
}

interface ContactType {
  email: string;
  tel: string;
  social: Record<string, SocialLink>;
}

interface SkillCategory {
  category: string;
  items: string[];
}

interface DataType {
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  description: string;
  descriptionFull: string;
  summary: string;
  avatarUrl: string;
  skills: SkillCategory[];
  navbar: any[];
  contact: ContactType;
  work: any[];
  education: any[];
  projects: any[];
  resumeUrl: string;
  githubUsername: string;
}

export const DATA: DataType = {
  name: "Ali Sorathiya",
  initials: "AS",
  url: "",
  location: "Gujarat, Junagadh, India",
  locationLink: "https://www.bknmu.edu.in/",
  description: "Backend Developer | Node.js · NestJS · Spring Boot | System Design, Microservices",
  descriptionFull: "Backend Developer | Node.js · NestJS · Spring Boot | System Design, Microservices, Github Actions, CI/CD & Cloud",

  summary:
    "Backend Developer focused on building REST APIs and AI based backend applications using Node.js, NestJS, Express.js, and Spring Boot. I work with PostgreSQL, MongoDB, Redis, and Drizzle, with hands-on experience in authentication, database integration, API development, and backend projects. Familiar with React for connecting frontend applications with backend services. I also explore Generative AI and have worked on projects involving LLMs, RAG pipelines, vector databases, and AI-powered applications. I use Docker and GitHub Actions in my projects, with basic familiarity with CI/CD, AWS, and cloud deployment. Currently, I'm strengthening my backend fundamentals while exploring areas such as system design and microservices.",

  avatarUrl: "/mine2.jpg",
  skills: [
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "NestJS",
        "Spring Boot",
        "REST APIs",
        "System Design(HLD+LLD)",
        "RabbitMQ",
        "Kafka",
        "Drizzle",
        "Prisma"
      ],
    },
    {
  category: "Databases & Caching",
  items: [
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Neon DB",
    "Vector DB",
    "Pinecone",
    "Neon - S3-compatible Storage"
  ],
},
    {
      category: "AI / Gen AI",
      items: ["Gen AI", "RAG", "LangChain", "LangGraph", "MCP", "Tool-calling", "LLM Integration", "Claude"],
    },
    {
      category: "DevOps & Cloud",
      items: ["Docker", "Docker Compose", "AWS", "Nginx","GitHub Actions", "CI/CD"],
    },
     {
      category: "Blockchain",
      items: [
        "viem.js",
        "EVM Event Indexing",
        "Uniswap V3/V4",
        "RPC Resilience",
        "Multi-Provider Failover",
      ],
    },
    {
      category: "Languages",
      items: ["C", "Java", "JavaScript", "TypeScript", "Python", "SQL"],
    },
    {
      category: "API & Docs",
      items: ["Swagger", "Postman"],
    },
    {
      category: "Version Control",
      items: ["Git", "GitHub"],
    },
    {
      category: "Frontend",
      items: ["React.js", "Tailwind CSS", "Shadcn/UI", "Prebuilt UI", "Clerk" ],
    },
  ],
  resumeUrl: "/as-resume.pdf",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "sorathiyaali97@gmail.com",
    tel: "7990363513",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ali-sorathiya64",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ali-sorathiya-882b22397/",
        icon: Icons.linkedin,
        navbar: true,
      },

      X: {
        name: "X",
        url: "https://x.com/ali_sorathiya",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
       url: "mailto:sorathiyaali97@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

   work: [
   {
  company: "Govinix Software Solutions",
  href: "https://govinixsoftwaresolution.com",
  badges: ["Full-Time"],
  location: "Nagercoil, Tamil Nadu / Remote",
  title: "Software Engineer",
  logoUrl: "/govinix-logo.jpg",
  start: "Dec 2026",
  end: "Present",
  description:
    "Working on software development, API integration, and mobile application development. Reviewing existing systems and understanding application workflows while contributing to ongoing development tasks.",
},
    {
      company: "MSMindLabs",
      href: "",
      badges: [],
      location: "Remote",
      title: "Backend Developer — Onarc (Web3 Platform)",
      logoUrl: "/msmindlabs.jpg",
      start: "Sept 2026",
      end: "Oct 2026",
      description:
        "Built a production-ready backend service for Onarc, a Web3 analytics platform that tracks new token launches, liquidity pools, and trading activity on the Arc blockchain. Implemented a data pipeline that listens to platform events, processes them in batches, and stores structured data in PostgreSQL. Built the REST API layer that serves indexed data to the frontend for real-time token and trade feeds. Made the pipeline resilient to unreliable third-party APIs using retries, provider fallbacks, and adaptive batch sizing.",
    },
    {
      company: "Depple",
      href: "",
      badges: [],
      location: "Remote",
      title: "Full Stack Developer Intern",
      logoUrl: "/depple.jpg",
      start: "Dec 2025",
      end: "Feb 2026",
      description:
        "Developed scalable full-stack web applications using MERN stack technologies. Designed and implemented RESTful APIs using Node.js and Express.js. Managed MongoDB databases and optimized CRUD operations. Built responsive React.js interfaces to enhance overall user experience.",
    },
  ],

  education: [
    {
      school: "BKNMU",
      href: "https://www.bknmu.edu.in/",
      degree: "Bachelor of Computer Application",
      logoUrl: "/logo0.png",
      start: "July 2023",
      end: "May 2026",
    },
  ],

  projects: [
    {
      title: "TaskFlow – Event-Driven Microservices Backend",
      dates: "Oct 2026",
      active: true,
      description:
        "An event-driven task-management backend built with six TypeScript microservices (Gateway, Auth, Task, Media, Workflow, AI) in an npm-workspaces monorepo. The API Gateway handles JWT verification, RBAC, and rate limiting, and internal services accept only gateway-verified requests. Kafka producers and a consumer build a per-task activity timeline, Redis cache-aside with invalidation speeds up task reads, and media uploads go to S3-compatible storage. An AI service summarizes tasks from their event timelines using OpenRouter. Containerized with Docker Compose and validated by GitHub Actions CI for type-checks and Docker builds.",
      technologies: [
        "Node.js",
        "TypeScript",
        "Express.js",
        "Kafka",
        "Redis",
        "PostgreSQL",
        "JWT",
        "RBAC",
        "S3-compatible Storage",
        "OpenRouter",
        "Docker",
        "Docker Compose",
        "GitHub Actions",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/nodejs-production-ready-microservices",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/taskflow-microservices.png",
    },
    {
      title: "MCP-Agent – AI-Powered Automation Suite",
      href: "",
      dates: "Nov 2026",
      active: true,
      description:
        "An AI-powered job tracking system that allows users to manage a database using plain English instead of traditional UI forms. Built a custom Model Context Protocol (MCP) server exposing 8 tools (CRUD + Interview scheduling), enabling seamless integration with AI desktop apps like Claude. Engineered a LangGraph agent using Groq (Llama 3.3) with MemorySaver for context-aware natural language processing. Additionally developed autonomous background agents using Cron jobs to trigger external API alerts (Discord) and auto-schedule events (Google Calendar).",
      technologies: [
        "TypeScript",
        "Node.js",
        "MCP",
        "LangGraph",
        "PostgreSQL",
        "Drizzle ORM",
        "Docker",
        "Groq API",
        "Cron",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/job-pilot-mcp",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/mcp.png",
    },
     {
      title: "JoinEazy — Student & Assignment Management",
      href: "",
      dates: "Sept 2026",
      active: true,
      description:
        "Full-stack platform for managing students, groups, and assignments with role-based access for admins and students. Built with JWT authentication, group management, assignment-to-group mapping, two-step submission, and progress tracking. Added an assignment-specific AI assistant using LangChain + Pinecone that indexes assignments and answers questions using their content. Documented APIs with Swagger and set up Docker Compose for consistent local and deployed environments.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Neon DB",
        "JWT",
        "RAG",
        "OpenRouter API",
        "LangChain",
        "Pinecone",
        "Docker",
        "Swagger",
      ],
      links: [
        {
          type: "Link",
          href: "https://joineazy-assignment-system.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/assignment-task",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/joineazy.jpg",
    },
    {
      title: "NestJS Microservices Backend System",
      dates: "2026",
      active: true,
      description:
        "A production-focused microservices backend built with NestJS, featuring an API Gateway, Catalog, Search, and Media services. Implements Clerk JWT authentication, RabbitMQ RPC and asynchronous communication, MongoDB for product data, Elasticsearch for search and indexing, and Cloudinary for media storage. Includes DTO validation, global exception handling, service-to-service communication, health checks, logging, and modular NestJS architecture.",
      technologies: [
        "NestJS",
        "TypeScript",
        "RabbitMQ",
        "MongoDB",
        "Elasticsearch",
        "Cloudinary",
        "Clerk",
        "JWT",
        "Docker",
        "DTO Validation",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/nest-microservices",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/nestjs-microservices.png",
    },
    {
      title: "QuickAi – AI Content Creation Platform",
      href: "https://quick-ai-studio-saas.vercel.app/",
      dates: "2026",
      active: true,
      description:
        "QuickAi is a powerful AI-driven content creation platform that enables users to write articles, generate images, remove backgrounds/objects, and summarize documents in seconds. It includes features like AI Article Writer, Blog Title Generator, Image Generation, Resume Review, Background/Object Removal, and more. The platform also provides testimonials, pricing plans, and newsletter subscription to create a complete SaaS experience.",
      technologies: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "Cloudinary",
        "Clerk",
        "PostgreSQL",
        "Neon DB",
        "Gemini API",
        "Docker",
        "Docker-compose"
      ],
      links: [
        {
          type: "Link",
          href: "https://quick-ai-studio-saas.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/multi-ai-SaaS-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/quick.png",
    },
    {
      title: "AI Resume Reviewer Agent",
      dates: "2026",
      active: true,
      description:
        "A backend RAG (Retrieval-Augmented Generation) service that analyzes resumes and generates recruiter-style feedback instead of a plain summary. Converts resume content into vector embeddings, performs semantic search over Pinecone to retrieve relevant context, then sends it to Google Gemini for detailed evaluation — including ATS optimization suggestions, technical skill analysis, strengths/weaknesses breakdown, and auto-generated interview questions.",
      technologies: [
        "TypeScript",
        "Node.js",
        "Google Gemini API",
        "LangChain",
        "Pinecone",
        "RAG",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/ai-resume-reviewer/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/workflow.jpg",
    },
    {
      title: "AI Refund Agent – Agentic Gmail Automation",
      dates: "2026",
      active: true,
      description:
        "An autonomous AI agent that reads a Gmail inbox, identifies refund-request emails using an LLM, and processes refunds — but never without explicit human approval. Built with LangChain's agent framework and LangGraph's human-in-the-loop interrupt/resume pattern, so every financial action pauses for approve/reject before executing. Rebuilt from a CLI prototype into a session-based Express REST API with multi-user OAuth support.",
      technologies: [
        "Node.js",
        "Express.js",
        "LangChain",
        "LangGraph",
        "Groq",
        "Gmail API",
        "OAuth 2.0",
        "Zod",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/ai-refund-agent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/ai-refund-agent.png",
    },
    {
      title: "TripAI – AI-Powered Travel Itinerary Generator",
      href: "https://travel-itinerary-generator-ai.vercel.app/",
      dates: "2026",
      active: true,
      description:
        "A MERN-based app that lets users upload travel booking documents (flight tickets, hotel bookings) and automatically generates a structured AI-powered itinerary using OCR + LLM extraction. Includes JWT auth with OTP verification, drag-and-drop document upload, OCR (Tesseract.js) + PDF parsing, AI itinerary generation via OpenRouter, shareable public itinerary links, and client-side PDF export.",
      technologies: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "OpenRouter",
        "JWT Auth",
        "Tesseract.js",
        "Cloudinary",
      ],
      links: [
        {
          type: "Link",
          href: "https://travel-itinerary-generator-ai.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/ai-travel-itinerary-generator/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/dashboard.jpg",
    },
    {
      title: "Learning Management System (LMS) Backend",
      dates: "2026",
      active: true,
      description:
        "A modular Learning Management System backend built with NestJS and MongoDB. Implements JWT-based authentication, role-based authorization for admins and users, course management APIs, DTO-based request validation, Mongoose integration, and Dockerized deployment. Designed using NestJS modules, controllers, and services to build a clean and maintainable REST API.",
      technologies: [
        "NestJS",
        "TypeScript",
        "MongoDB",
        "Mongoose",
        "JWT",
        "Docker",
        "DTO",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/nest-js-lms-backend",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/nest-js-lms.png",
    },
    {
      title: "Fitness Tracker – Spring Boot Monolith",
      dates: "2026",
      active: true,
      description:
        "A Spring Boot monolith backend for tracking fitness activities and generating personalized recommendations. Includes user authentication with Spring Security, activity logging (type, duration, calories burned), a recommendation engine tied to logged activities, and PostgreSQL (Neon DB) persistence via Spring Data JPA. Dockerized with Swagger-documented REST endpoints.",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "PostgreSQL",
        "Neon DB",
        "Docker",
        "DTO Validation",
        "Swagger",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/spring-boot-fitness-monolith-backend/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/swagger-api.jpg",
    },
    {
      title: "MediConnect – AI-Powered Healthcare Platform",
      href: "https://medi-connect-ai-powered-healthcare.vercel.app/",
      dates: "2026",
      active: true,
      description:
        "MediConnect is an advanced healthcare platform designed to simplify access to medical services with AI-powered health insights, patient portals, and real-time hospital search. The system offers 24/7 support, predictive analytics, secure data handling, appointment management, and direct communication with healthcare providers.",
      technologies: [
        "Next.js",
        "Supabase",
        "Tailwind CSS",
        "Gemini API",
        "Shadcn UI",
      ],
      links: [
        {
          type: "Link",
          href: "https://medi-connect-ai-powered-healthcare.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/MediConnect-AI-Powered-Healthcare-Platform",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/secondproject.png",
    },
    {
      title: "Real-Time Chat Application",
      href: "https://full-stack-chat-app-i7co.onrender.com/",
      dates: "2025",
      active: true,
      description:
        "A modern, fast and secure real-time chat application featuring one-to-one messaging, group chats, online presence, typing indicators, message editing, and media sharing. Built with a scalable architecture and real-time updates using WebSockets, the app delivers a seamless, WhatsApp-like messaging experience.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "Cloudinary",
        "Tailwind CSS",
        "JWT Auth",
      ],
      links: [
        {
          type: "Link",
          href: "https://full-stack-chat-app-i7co.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ali-sorathiya64/Full_stack_chat_app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/3.jpg",
    },
  ],
  githubUsername: "ali-sorathiya64",
};
