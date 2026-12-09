import { BookOpen, Calendar, Cpu, Eye, HeartPulse, Plane, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects, type Project } from "@/data/projects";

const ProjectLogo = ({ type }: { type: Project["logo"] }) => {
  const styles = {
    flight: "from-sky-500/20 to-cyan-400/10 text-sky-500 ring-sky-500/20",
    storybook: "from-violet-500/20 to-fuchsia-400/10 text-violet-500 ring-violet-500/20",
    wafer: "from-amber-500/20 to-orange-400/10 text-amber-600 ring-amber-500/20",
    blood: "from-rose-500/20 to-pink-400/10 text-rose-500 ring-rose-500/20",
    vision: "from-emerald-500/20 to-teal-400/10 text-emerald-600 ring-emerald-500/20"
  };

  return (
    <div
      role="img"
      aria-label={`${type} project logo`}
      className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ring-1 ${styles[type]}`}
    >
      {type === "flight" && (
        <>
          <div className="absolute inset-2 rounded-full border border-current/20" />
          <Plane className="relative -rotate-12" size={30} strokeWidth={1.8} />
          <Sparkles className="absolute right-2 top-2" size={14} strokeWidth={2} />
        </>
      )}
      {type === "storybook" && (
        <>
          <div className="absolute inset-2 rounded-xl border border-current/20" />
          <BookOpen className="relative" size={30} strokeWidth={1.8} />
          <Sparkles className="absolute right-1.5 top-1.5" size={14} strokeWidth={2} />
        </>
      )}
      {type === "wafer" && (
        <>
          <div className="absolute inset-1.5 rounded-full border border-current/30" />
          <div className="absolute inset-3 rounded-full border border-dashed border-current/40" />
          <Cpu className="relative" size={25} strokeWidth={1.8} />
        </>
      )}
      {type === "blood" && <HeartPulse className="relative" size={30} strokeWidth={1.8} />}
      {type === "vision" && <Eye className="relative" size={30} strokeWidth={1.8} />}
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Projects</h2>
          <p className="text-muted-foreground text-center mb-12">AI/ML & Full Stack Applications</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="border-none shadow-soft hover:shadow-medium transition-all duration-300 group hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <ProjectLogo type={project.logo} />
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={14} />
                      <span>{project.date}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{project.subtitle}</p>
                </CardHeader>
                <CardContent>
                  <ul className="mb-5 space-y-3 text-foreground/80 leading-relaxed">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary mt-0.5 flex-shrink-0">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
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
