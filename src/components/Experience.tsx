import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { experiences } from "@/data/experience";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Professional Experience</h2>
          <p className="text-muted-foreground text-center mb-12">Nearly 5 Years in Software Development, Data & AI</p>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="border-none shadow-soft hover:shadow-medium transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      {exp.logo ? (
                        <>
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            className={`mb-2 h-10 object-center ${
                              exp.company.startsWith("Zoho")
                                ? "w-24 object-cover"
                                : exp.company === "Lumel"
                                  ? "w-24 object-contain object-left"
                                  : "w-16 object-contain object-left"
                            }`}
                          />
                          <h3 className="mb-1 text-2xl font-bold text-foreground">{exp.title}</h3>
                          {exp.subtitle && (
                            <p className="mb-2 text-lg font-medium text-primary">{exp.subtitle}</p>
                          )}
                          <p className="mb-2 text-muted-foreground">{exp.location}</p>
                        </>
                      ) : (
                        <>
                          <h3 className="mb-1 text-2xl font-bold text-foreground">{exp.title}</h3>
                          {exp.subtitle && (
                            <p className="mb-2 text-lg font-medium text-primary">{exp.subtitle}</p>
                          )}
                        </>
                      )}
                      {!exp.logo && (
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Briefcase size={18} />
                          <span className="font-medium">{exp.company}</span>
                          <span>•</span>
                          <span>{exp.location}</span>
                        </div>
                      )}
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

                  {exp.certificate && (
                    <a
                      href={exp.certificate.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-4 rounded-xl bg-secondary/60 p-3 transition-colors hover:bg-secondary"
                      aria-label={`View ${exp.certificate.title} certificate`}
                    >
                      <img
                        src={exp.certificate.image}
                        alt={`${exp.certificate.title} certificate`}
                        className="h-16 w-24 rounded-md object-cover"
                      />
                      <span>
                        <span className="block font-semibold text-foreground">{exp.certificate.title}</span>
                        <span className="mt-1 block text-sm text-primary">View certificate</span>
                      </span>
                    </a>
                  )}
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
