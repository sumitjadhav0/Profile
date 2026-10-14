import { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "wings-hackathon",
    title: "Hackathon Competitor & Builder",
    organization: "WINGS 2K26 National Hackathon",
    location: "Govt. College of Engineering, Chh. Sambhajinagar",
    period: "2025 — 2026",
    type: "Competitive Hackathon",
    badge: "National Level",
    description:
      "Selected to compete in an intensive 24-hour hackathon environment focused on solving real-world technological challenges with software and AI solutions.",
    highlights: [
      "Collaborated in a fast-paced agile development team to architect and build a working technology prototype.",
      "Engineered machine learning logic, data pipelines, and responsive presentation dashboards.",
      "Pitched technical implementation, architecture, and feasibility to expert panel judges.",
    ],
    skills: ["Team Leadership", "Rapid Prototyping", "Machine Learning", "System Design"],
  },
  {
    id: "independent-ai-dev",
    title: "AI & Full-Stack Software Developer",
    organization: "Independent Engineering & Open Source",
    location: "Remote / Self-Directed",
    period: "2024 — Present",
    type: "Project Engineering",
    badge: "Continuous Innovation",
    description:
      "Designing and shipping full-stack machine learning applications, autonomous AI agents, and developer tooling with modern web technologies.",
    highlights: [
      "Engineered full-stack applications with Next.js, React, FastAPI, Flask, and Tailwind CSS.",
      "Developed RAG pipelines and multimodal LLM applications leveraging LangChain, ChromaDB, and Whisper.",
      "Maintained structured version-controlled Git repositories adhering to clean architecture standards.",
    ],
    skills: ["Next.js", "Python", "FastAPI", "LangChain", "Git", "REST APIs"],
  },
  {
    id: "linux-sysadmin-learning",
    title: "Systems & Linux Administration",
    organization: "Red Hat & Self-Hosted Labs",
    location: "Virtual Labs",
    period: "2024 — 2025",
    type: "Systems Engineering",
    badge: "Infrastructure",
    description:
      "Deep dive into enterprise Linux administration, permissions, process management, storage configuration, and network security.",
    highlights: [
      "Completed formal curriculum for Red Hat System Administration I (RH124 v9.3).",
      "Configured Linux virtual machines, shell automation scripts, and server environments.",
      "Explored networking, systemd daemon management, and SSH access controls.",
    ],
    skills: ["Linux", "Red Hat Enterprise Linux", "Bash Scripting", "System Administration"],
  },
];
