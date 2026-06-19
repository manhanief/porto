// ============================================================
// portfolio.ts — Single source of truth for all portfolio content
// Edit this file to update any text, links, or data on the site.
// ============================================================

export const personalInfo = {
  name: "Manhanief",
  title: "System Developer & IT Support Specialist",
  subheadline:
    "Building internal systems for healthcare environments. 2 years experience at KPJ Rawang Specialist Hospital.",
  bio: "I'm a System Developer and IT Support professional with 2 years of experience at KPJ Rawang Specialist Hospital, Malaysia. I build and maintain internal web systems used by hospital staff daily — from staff training management to health screening booking systems. My stack spans Laravel, Flutter, Firebase, and Microsoft 365 tools like Power Apps and Power Automate. I'm currently expanding into cloud deployment and actively looking for new opportunities where I can grow as a developer.",
  email: "placeholder@email.com", // TODO: Replace with real email
  linkedin: "https://linkedin.com/in/placeholder", // TODO: Replace with real LinkedIn URL
  github: "https://github.com/placeholder", // TODO: Replace with real GitHub URL
  resumeUrl: "/resume.pdf", // TODO: Replace with real resume PDF path
};

export const highlightCards = [
  {
    icon: "🏗️",
    number: "8 Systems",
    label: "Built",
    description: "Production systems deployed in healthcare",
  },
  {
    icon: "📅",
    number: "2 Years",
    label: "Experience",
    description: "IT Support + System Development",
  },
  {
    icon: "🏥",
    number: "Healthcare",
    label: "Domain",
    description: "Deep understanding of hospital workflows",
  },
];

export const skillCategories = [
  {
    category: "Backend",
    skills: ["PHP", "Laravel", "MySQL"],
  },
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    category: "Mobile & AI",
    skills: ["Flutter", "Firebase", "HuggingFace"],
  },
  {
    category: "Enterprise Tools",
    skills: [
      "Microsoft Power Apps",
      "Power Automate",
      "Microsoft 365",
      "Macros",
    ],
  },
  {
    category: "Dev Tools",
    skills: ["Git", "GitHub", "XAMPP", "Laragon", "Railway"],
  },
  {
    category: "Domain",
    skills: ["Healthcare IT", "LAN Infrastructure", "IT Support"],
  },
];

export interface Project {
  title: string;
  stack: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "Waste AI Detector",
    stack: "Flutter · Firebase · HuggingFace",
    description:
      "An AI-powered mobile app that classifies waste using HuggingFace machine learning models with Firebase backend integration. Built to promote sustainable waste management practices.",
    tags: ["AI/ML", "Mobile", "Firebase"],
    githubUrl: "https://github.com/placeholder", // TODO: Replace with real GitHub URL
    demoUrl: "https://placeholder.com", // TODO: Replace with real demo URL
    featured: true,
  },
  {
    title: "TSight — Staff Training Management System",
    stack: "Laravel · MySQL · Bootstrap 5",
    description:
      "A comprehensive internal web system managing staff training records, enrollment, and reporting for KPJ Rawang Specialist Hospital. Used by 200+ staff members daily.",
    tags: ["Laravel", "Healthcare", "Web System"],
    githubUrl: "https://github.com/placeholder", // TODO: Replace with real GitHub URL
    demoUrl: "https://placeholder.railway.app", // TODO: Replace with Railway deployment URL
    featured: true,
  },
  {
    title: "IT Portal & Management Tools",
    stack: "PHP · JavaScript · MVC",
    description:
      "Internal IT portal with management tools built for the Technology Services department. Streamlines IT support operations and asset management workflows.",
    tags: ["PHP", "MVC", "Internal Tools"],
    githubUrl: "https://github.com/placeholder", // TODO: Replace with real GitHub URL
    featured: true,
  },
  {
    title: "Health Screening Booking System",
    stack: "PHP · JavaScript",
    description:
      "Web-based booking system for health screening appointments within hospital operations.",
    tags: ["PHP", "JavaScript"],
    featured: false,
  },
  {
    title: "Patient Health Screening System",
    stack: "PHP · JavaScript",
    description:
      "Patient-facing system for health screening records and result management.",
    tags: ["PHP", "JavaScript"],
    featured: false,
  },
  {
    title: "Transport Booking System",
    stack: "PHP · JavaScript",
    description:
      "Internal transport request and booking management system for hospital logistics.",
    tags: ["PHP", "JavaScript"],
    featured: false,
  },
  {
    title: "Event Order System",
    stack: "PHP · JavaScript",
    description:
      "Event catering and order management system for hospital events and functions.",
    tags: ["PHP", "JavaScript"],
    featured: false,
  },
];

export const experience = [
  {
    role: "IT Executive / System Developer",
    company: "KPJ Rawang Specialist Hospital",
    period: "2023 – Present",
    bullets: [
      "Built and maintained 8 internal web systems used by hospital staff daily",
      "Provided IT support in a regulated healthcare environment",
      "Developed automation workflows using Microsoft Power Automate and Power Apps",
      "Managed systems deployed on local LAN/intranet infrastructure",
      "Worked within the Technology Services (IT) department",
    ],
  },
];

export const footerText = "Built by Manhanief · 2026";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
