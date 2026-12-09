export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "Java", "C", "C++", "C#", "SQL"]
  },
  {
    category: "Data Analytics",
    skills: ["Databricks", "Ignition", "Tableau", "Power BI", "Zoho Analytics", "Snowflake"]
  },
  {
    category: "AI/ML",
    skills: ["Vector Databases", "Pinecone", "Chroma", "RAG", "MCP", "Prompt Engineering"]
  },
  {
    category: "Web & Application",
    skills: ["React", "Vue.js", "Angular", "Bootstrap", "JavaScript", "TypeScript", "Tailwind CSS"]
  },
  {
    category: "Backend & Fullstack",
    skills: ["Node.js (Express)", "ASP.NET / .NET", "Django", "Flask", "Ruby", "Spring"]
  },
  {
    category: "MLOps & Observability",
    skills: ["Model Versioning", "Drift Monitoring", "AI Tracing", "Structured Logging", "ETL"]
  },
  {
    category: "Cloud & Platform",
    skills: ["AWS", "Azure", "Google Cloud Platform", "Firebase", "Nginx", "Apache"]
  },
  {
    category: "Databases & Storage",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"]
  },
  {
    category: "CI/CD & DevOps",
    skills: ["Git", "GitHub", "Visual Studio Code", "Docker", "Kubernetes", "REST APIs", "Postman"]
  }
];
