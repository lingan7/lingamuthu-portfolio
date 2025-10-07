import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skillCategories = [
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

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Core Skills</h2>
          <p className="text-muted-foreground text-center mb-12">Technical Expertise & Proficiencies</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <Card 
                key={index} 
                className="border-border hover:border-primary/50 transition-all duration-300 shadow-soft hover:shadow-medium animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <Badge 
                        key={i} 
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
