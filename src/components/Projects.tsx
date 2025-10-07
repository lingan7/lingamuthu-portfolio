import { ExternalLink, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Aviation Sales Intelligence Tool",
    date: "Sept 2025",
    description: "Built a web application that generates one-page 'Pre-Sales Trip Briefs' by combining aircraft flight history, maintenance files, and rep notes. Designed workflow to fetch and clean flight data (hours, cycles, routes) while ensuring FAA privacy compliance (LADD/PIA).",
    tags: ["Python", "Web Scraping", "Data Analysis", "FAA Compliance"]
  },
  {
    title: "Leukemia Detection (CNN, Deep Learning)",
    date: "Aug 2024",
    description: "Implemented a deep learning pipeline to classify blood smear images into normal vs. abnormal, improving diagnostic prediction accuracy and increasing analysis efficiency by 10%.",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "Deep Learning", "CNN"]
  },
  {
    title: "Vision Atrophy Screening (Glaucoma Prediction)",
    date: "July 2023",
    description: "Built an AI-based glaucoma screening tool, presented findings at the International Conference on Intelligent Computing (2021); improved diagnostic workflows and boosted prediction efficiency by 10%.",
    tags: ["Python", "Scikit-learn", "Matplotlib", "OpenCV", "Machine Learning"]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Featured Projects</h2>
          <p className="text-muted-foreground text-center mb-12">AI/ML & Full Stack Applications</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="border-none shadow-soft hover:shadow-medium transition-all duration-300 group hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-4">
                      <ExternalLink className="text-primary-foreground" size={24} />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={14} />
                      <span>{project.date}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <Badge 
                        key={i} 
                        variant="outline"
                        className="text-xs"
                      >
                        {tag}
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

export default Projects;
