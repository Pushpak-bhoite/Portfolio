import {
  FaXTwitter,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaDiscord,
  FaInstagram,
  FaLink,
  FaDiagramProject,
  FaDatabase,
  FaPlug,
  FaChartLine,
} from "react-icons/fa6";

import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { SiPython, SiFastapi, SiDjango, SiRabbitmq } from "react-icons/si";
import { DiRedis } from "react-icons/di";
import { FaNodeJs } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";

import awardImage from "../assets/projects/angularminds-award.jpeg";

import assetwatchDashboard1 from "../assets/projects/assetwatch-dashboard-1.png";
import assetwatchDashboard2 from "../assets/projects/assetwatch-dashboard-2.png";
import assetwatchMonitorsTable from "../assets/projects/assetwatch-monitors-table-page.png";
import assetwatchMonitorDetails1 from "../assets/projects/assetwatch-monitor-details-page-1.png";
import assetwatchMonitorDetails2 from "../assets/projects/assetwatch-monitor-details-page-2.png";
import assetwatchBeacon from "../assets/projects/assetwatch-beacon-AI-bot.png";
import multiAgent1 from "../assets/projects/multi-agent-1.png";
import multiAgent2 from "../assets/projects/multi-agent-2.png";

import user1 from "../assets/profile-pictures/user1.jpg";
import user2 from "../assets/profile-pictures/user2.jpg";
import user3 from "../assets/profile-pictures/user3.jpg";
import user4 from "../assets/profile-pictures/user4.jpg";

export const NAVIGATION_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Award", href: "#award" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "PUSHPAK BHOITE",
  info: "Software Engineer building scalable backends, web apps and AI-powered solutions.",
};

export const ABOUT = {
  text1: "I build scalable backends and AI-powered products",
  text2:
    "Hello! I'm Pushpak Bhoite, a Software Engineer with 3 years of experience building scalable backend services, web applications, and AI-powered solutions. I work with Python, FastAPI, Django, React.js, PostgreSQL, REST APIs and microservices, along with Generative AI technologies including LLMs, RAG, LangChain, LangGraph and MCP. I enjoy turning complex problems into reliable, well-tested systems that are fast, maintainable, and genuinely useful.",
};

export const EXPERIENCES = [
  {
    year: "July 2024 - Present",
    role: "Software Engineer",
    company: "Angular Minds, Pune",
    points: [
      "Optimized backend APIs in FastAPI, improving response time by 30% and delivering faster data retrieval.",
      "Designed and developed REST APIs using FastAPI for data retrieval, processing, and integration with frontend services.",
      "Integrated GraphQL APIs from Go-based services with Python backend services.",
      "Built a RAG-based AI assistant using LangChain for monitoring data analysis and contextual diagnostics.",
      "Contributed to fine-tuning Vertex AI models for domain-specific use cases, enabling bulk processing of 2,500+ entries.",
      "Built pytest unit and integration suites for FastAPI services, achieving 85%+ coverage and reducing production defects by 40%.",
      "Developed reusable React.js components and shared UI patterns, reducing code duplication by 40%.",
    ],
    technologies: ["Python", "FastAPI", "React.js", "GraphQL", "PostgreSQL", "Vertex AI", "PyTest", "RBAC", "Docker"],
  },
  {
    year: "Jan 2024 - May 2024",
    role: "Software Engineer Intern",
    company: "Abhinav DigiCompSoft Services, Pune",
    points: [
      "Developed real-time communication features for messaging and peer-to-peer audio/video calls.",
      "Implemented JWT authentication and REST APIs while working in an Agile environment.",
      "Collaborated through a Git-based workflow, maintaining high coding standards and best practices.",
    ],
    technologies: ["Node.js", "React.js", "MongoDB", "WebRTC", "Socket.IO", "JWT", "REST APIs"],
  },
];

export const PROJECTS = [
  {
    title: "AssetWatch",
    category: "AI-Powered Infrastructure Monitoring",
    subtitle:
      "Real-time monitoring platform for website uptime and infrastructure health, with live dashboards, analytics and an AI assistant that explains what went wrong.",
    highlights: [
      "Monitors websites, servers and services (HTTP/HTTPS, DNS, TCP/Port, SSL) with failure detection and incident tracking.",
      "Beacon AI assistant built with RAG, LangChain and Qdrant for context-aware diagnostics and remediation tips.",
      "Live updates over WebSockets, role-based access, Celery background checks, fully containerized with Docker.",
    ],
    image: assetwatchDashboard1,
    images: [
      assetwatchDashboard1,
      assetwatchDashboard2,
      assetwatchMonitorsTable,
      assetwatchMonitorDetails2,
      assetwatchMonitorDetails1,
      assetwatchBeacon,
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "LangChain", "Qdrant", "Langfuse", "Celery", "Docker", "React", "TypeScript"],
    demo: "https://assetwatch-frontend.bhoitepushpak6.workers.dev",
    github: "https://github.com/Pushpak-bhoite/assetwatch-frontend",
  },
  {
    title: "Multi-Agent AI Researcher",
    category: "Multi-Agent GenAI System",
    subtitle:
      "Give it a topic and a team of AI agents researches the web, writes a structured report, and critiques its own work.",
    highlights: [
      "3+ specialised agents orchestrated with LangGraph for web search, content analysis and report generation.",
      "Dedicated critic agent scores each report, highlights strengths and suggests improvements.",
      "MCP integration connects the agents to external tools and data sources.",
    ],
    image: multiAgent1,
    images: [multiAgent1, multiAgent2],
    tags: ["Python", "LangGraph", "LangChain", "OpenAI", "MCP", "Langfuse", "FastAPI", "Tavily", "React"],
    demo: "https://multi-agent-research-frontend.bhoitepushpak6.workers.dev",
    github: "https://github.com/Pushpak-bhoite/multi-agent-research-backend",
  },
];

export const SKILLS = [
  {
    icon: <SiPython className="text-4xl lg:text-6xl text-yellow-400" />,
    name: "Python",
    experience: "3+ years",
  },
  {
    icon: <SiFastapi className="text-4xl lg:text-6xl text-teal-500" />,
    name: "FastAPI",
    experience: "3+ years",
  },
    {
    icon: <BiLogoPostgresql className="text-4xl lg:text-6xl text-sky-700" />,
    name: "PostgreSQL",
    experience: "3+ years",
  },
  {
    icon: <SiDjango className="text-4xl lg:text-6xl text-green-700" />,
    name: "Django",
    experience: "1+ year",
  },
    {
    icon: <FaNodeJs className="text-4xl lg:text-6xl text-green-600" />,
    name: "Node.js",
    experience: "2+ years",
  },

    {
    icon: <FaLink className="text-4xl lg:text-6xl text-emerald-400" />,
    name: "LangChain",
    experience: "2+ years",
  },
  {
    icon: <FaDiagramProject className="text-4xl lg:text-6xl text-indigo-400" />,
    name: "LangGraph",
    experience: "2+ years",
  },
  {
    icon: <FaPlug className="text-4xl lg:text-6xl text-stone-900 dark:text-white" />,
    name: "MCP",
    experience: "1+ year",
  },
  {
    icon: <FaChartLine className="text-4xl lg:text-6xl text-pink-500" />,
    name: "Langfuse",
    experience: "1+ year",
  },
  {
    icon: <RiReactjsLine className="text-4xl lg:text-6xl text-cyan-400" />,
    name: "React",
    experience: "2+ years",
  },
  {
    icon: <TbBrandNextjs className="text-4xl lg:text-6xl text-stone-900 dark:text-white" />,
    name: "Next.js",
    experience: "1+ year",
  },

  {
    icon: <DiRedis className="text-4xl lg:text-6xl text-red-600" />,
    name: "Redis",
    experience: "2+ years",
  },
  {
    icon: <FaDatabase className="text-4xl lg:text-6xl text-rose-500" />,
    name: "QdrantDB",
    experience: "1+ year",
  },
  {
    icon: <SiRabbitmq className="text-4xl lg:text-6xl text-orange-500" />,
    name: "RabbitMQ",
    experience: "1+ year",
  }

];

export const ACHIEVEMENT = {
  title: "Standout Performer Award",
  award: "Angular Minds - March 2026",
  image: awardImage,
  description:
    "Recognized at Angular Minds' 15 Years of Innovation celebration for pushing boundaries and raising standards of excellence - for technical contributions, ownership of deliverables, and team leadership.",
};

export const TESTIMONIALS = [
  {
    name: "Emily Johnson",
    title: "CEO, Tech Innovators",
    quote:
      "Working with Robert has been an incredible experience. His design sensibilities and technical expertise are top-notch, making him a valuable asset to any project.",
    image: user1,
  },
  {
    name: "Michael Lee",
    title: "CTO, Creative Minds",
    quote:
      "Robert consistently delivers high-quality work, combining creativity and technical prowess. His ability to solve complex problems with elegant solutions is truly impressive.",
    image: user2,
  },
  {
    name: "Sophia Martinez",
    title: "Lead Developer, Digital Solutions",
    quote:
      "Robert's dedication to his craft is evident in every project he undertakes. His innovative approach and attention to detail set him apart as a leading designer and developer.",
    image: user3,
  },
  {
    name: "Daniel Thompson",
    title: "Project Manager, InnovateX",
    quote:
      "Robert's ability to understand client needs and translate them into beautiful, functional designs is remarkable. He is a true professional who always exceeds expectations.",
    image: user4,
  },
];

export const SOCIAL_MEDIA_LINKS = [
  // {
  //   href: "https://x.com/",
  //   icon: <FaFacebook fontSize={25} className="hover:opacity-80" />,
  // },
  // {
  //   href: "https://x.com/",
  //   icon: <FaDiscord fontSize={25} className="hover:opacity-80" />,
  // },
  {
    href: "https://www.instagram.com/pushpak_bhoite/",
    icon: <FaInstagram fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://x.com/pushpak_bhoite",
    icon: <FaXTwitter fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://github.com/Pushpak-bhoite",
    icon: <FaGithub fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://www.linkedin.com/in/pushpak-bhoite/",
    icon: <FaLinkedin fontSize={25} className="hover:opacity-80" />,
  },
];
