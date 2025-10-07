export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript"]
  },
  {
    category: "Web & Application",
    skills: ["React.js", "Node.js", "Express.js", "Spring Boot", "JSP", "HTML5", "CSS3"]
  },
  {
    category: "AI/ML & Data Science",
    skills: ["PyTorch", "TensorFlow", "SciKit-learn", "Hugging Face", "LangChain", "NumPy", "Pandas", "Matplotlib", "Seaborn", "OpenCV"]
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS", "Google Cloud Platform (GCP)", "Docker", "Kubernetes", "Git", "CI/CD pipelines"]
  },
  {
    category: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"]
  },
  {
    category: "APIs & Tools",
    skills: ["RESTful APIs", "Postman", "FastAPI", "Swagger/OpenAPI", "Power BI", "Streamlit", "Gradio"]
  }
];
