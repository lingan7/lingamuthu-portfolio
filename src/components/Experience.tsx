import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const experiences = [
  {
    title: "Member Technical Staff",
    subtitle: "AI Developer & Lead Full Stack Developer",
    company: "Zoho Corporation Pvt Ltd",
    location: "Chennai, India",
    duration: "Jun 2021 - July 2025",
    years: "4 years",
    highlights: [
      "Integrated LLMs (GPT, Claude, Gemini, Llama) into Zoho People (HR Tech product) to automate workflows for real-time HR data reporting, enhancing performance, reliability and improving decision-making.",
      "Lead the team of 3 members for Onboarding & Case Management modules, reducing employee query resolution time by 30%."
    ]
  },
  {
    title: "BI Developer Intern",
    company: "Visual BI Solutions Inc",
    location: "Chennai, India",
    duration: "Mar 2021 - May 2021",
    years: "3 months",
    highlights: [
      "Designed and created a PDF scheduler application for MICROSOFT PowerBI products.",
      "Developed web apps for VALQ, a self-service business planning and modelling software.",
      "Worked on custom visuals for XVIZ, an analytics addition for MICROSOFT PowerBI.",
      "Relied on: ReactJS, Javascript, Typescript, Mobx, Redux, NodeJS, Express, Postgres, MySql and Tailwind."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Professional Experience</h2>
          <p className="text-muted-foreground text-center mb-12">4+ Years in Software Development & AI</p>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="border-none shadow-soft hover:shadow-medium transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground mb-1">{exp.title}</h3>
                      {exp.subtitle && (
                        <p className="text-lg text-primary font-medium mb-2">{exp.subtitle}</p>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Briefcase size={18} />
                        <span className="font-medium">{exp.company}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 mt-2 md:mt-0">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>
                      <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                        {exp.years}
                      </span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mt-6">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-3 text-foreground/90">
                        <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
