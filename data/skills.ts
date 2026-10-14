export interface SkillItem {
  name: string;
  level?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export const skillGroups: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages for systems, algorithms, AI pipelines, and application logic.",
    iconName: "Code2",
    skills: [
      { name: "Python", level: "Advanced", highlight: true },
      { name: "C / C++", level: "Proficient", highlight: true },
      { name: "JavaScript (ES6+)", level: "Proficient", highlight: true },
      { name: "TypeScript", level: "Intermediate", highlight: true },
      { name: "SQL", level: "Proficient", highlight: true },
      { name: "Bash / Shell", level: "Intermediate" },
    ],
  },
  {
    title: "Artificial Intelligence & ML",
    description: "Machine learning algorithms, data engineering pipelines, NLP, and agentic systems.",
    iconName: "BrainCircuit",
    skills: [
      { name: "Machine Learning", level: "Advanced", highlight: true },
      { name: "Pandas & NumPy", level: "Advanced", highlight: true },
      { name: "Scikit-Learn", level: "Advanced", highlight: true },
      { name: "XGBoost", level: "Proficient", highlight: true },
      { name: "LangChain", level: "Intermediate", highlight: true },
      { name: "Data Analysis & EDA", level: "Advanced", highlight: true },
      { name: "Feature Engineering", level: "Proficient" },
      { name: "Model Evaluation", level: "Proficient" },
    ],
  },
  {
    title: "Web & Full-Stack Development",
    description: "Modern component-driven web frameworks, responsive design, and backend REST APIs.",
    iconName: "Globe",
    skills: [
      { name: "React", level: "Proficient", highlight: true },
      { name: "Next.js", level: "Proficient", highlight: true },
      { name: "FastAPI", level: "Proficient", highlight: true },
      { name: "Flask", level: "Advanced", highlight: true },
      { name: "Tailwind CSS", level: "Advanced", highlight: true },
      { name: "RESTful APIs", level: "Advanced", highlight: true },
      { name: "HTML5 & CSS3", level: "Advanced" },
      { name: "Streamlit", level: "Advanced" },
    ],
  },
  {
    title: "Databases & Storage",
    description: "Relational database modeling, query optimization, and vector stores for AI.",
    iconName: "Database",
    skills: [
      { name: "MySQL", level: "Proficient", highlight: true },
      { name: "SQLite", level: "Advanced", highlight: true },
      { name: "MongoDB", level: "Intermediate" },
      { name: "ChromaDB (Vector)", level: "Intermediate", highlight: true },
      { name: "Database Schema Design", level: "Proficient" },
    ],
  },
  {
    title: "Developer Tools & Systems",
    description: "System administration, version control, development environments, and embedded platforms.",
    iconName: "Terminal",
    skills: [
      { name: "Linux / Red Hat Enterprise", level: "Proficient", highlight: true },
      { name: "Git & GitHub", level: "Advanced", highlight: true },
      { name: "VS Code", level: "Advanced" },
      { name: "Jupyter Notebooks", level: "Advanced" },
      { name: "Arduino IDE", level: "Proficient" },
      { name: "VirtualBox / Virtualization", level: "Proficient" },
    ],
  },
  {
    title: "Core Engineering Principles",
    description: "Foundational computer science principles that guarantee scalable and maintainable software.",
    iconName: "Cpu",
    skills: [
      { name: "Data Structures & Algorithms", level: "Proficient", highlight: true },
      { name: "Object-Oriented Programming (OOP)", level: "Advanced", highlight: true },
      { name: "System Architecture", level: "Intermediate" },
      { name: "Problem Solving", level: "Advanced", highlight: true },
      { name: "Operating System Concepts", level: "Proficient" },
    ],
  },
];