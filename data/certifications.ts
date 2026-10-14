import { CertificationItem } from "@/types/portfolio";

export const certifications: CertificationItem[] = [
  {
    id: "nptel-data-analytics",
    title: "Data Analytics with Python",
    issuer: "NPTEL (Ministry of Education, Govt. of India)",
    period: "2024",
    type: "Technical Certification",
    skills: ["Python", "Data Analytics", "Pandas", "NumPy", "Statistical Modeling", "Matplotlib"],
    featured: true,
  },
  {
    id: "nptel-joy-of-computing",
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL (IIT Madras / Govt. of India)",
    period: "2024",
    type: "12-Week Rigorous Course",
    skills: ["Algorithms", "Problem Solving", "Python Programming", "Computational Thinking"],
    featured: true,
  },
  {
    id: "redhat-rh124",
    title: "Red Hat System Administration I (RH124)",
    issuer: "Red Hat",
    period: "2025",
    type: "Enterprise Linux (RH124 v9.3)",
    skills: ["Linux CLI", "User Administration", "File Permissions", "Process Monitoring", "Storage & Networking"],
    featured: true,
  },
];
