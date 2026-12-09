import { Building2, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { usExperiences } from "@/data/us_experience";

const USExperience = () => {
  return (
    <section id="us-experience" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">On-Campus Experience</h2>
          <p className="text-muted-foreground text-center mb-12">
            Roles and contributions in the United States during my master's
          </p>

          <div className="space-y-8">
            {usExperiences.map((exp, index) => (
              <Card
                key={index}
                className="border-none shadow-soft hover:shadow-medium transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      {exp.logo && (
                        <img
                          src={exp.logo}
                          alt="Western Michigan University"
                          className="mb-2 h-10 w-24 object-contain object-left"
                        />
                      )}
                      <h3 className="text-2xl font-bold text-foreground mb-1">{exp.title}</h3>
                      {exp.subtitle && (
                        <p className="text-lg text-primary font-medium mb-2">{exp.subtitle}</p>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Building2 size={18} />
                        <span className="font-medium">{exp.organization}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 mt-2 md:mt-0">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={16} />
                        <span>{exp.duration}</span>
                      </div>
                      {exp.years && (
                        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                          {exp.years}
                        </span>
                      )}
                    </div>
                  </div>

                  {exp.logos && exp.logos.length > 0 && (
                    <div className="flex flex-wrap items-center gap-6 mt-4">
                      {exp.logos.map((logo, i) => {
                        const finalSrc = logo.src.startsWith('http')
                          ? logo.src
                          : `${import.meta.env.BASE_URL}${logo.src.startsWith('/') ? logo.src.slice(1) : logo.src}`;
                        return (
                        <div
                          key={logo.name}
                          className="flex items-center gap-2 animate-fade-in"
                          style={{ animationDelay: `${i * 80}ms` }}
                          title={logo.name}
                        >
                          <img
                            src={finalSrc}
                            alt={`${logo.name} logo`}
                            className="h-8 w-auto opacity-80 hover:opacity-100 transition-opacity duration-200 hover:scale-105"
                          />
                        </div>
                        );
                      })}
                    </div>
                  )}

                  {(exp.locationsWorked || exp.rolesWorked || exp.shiftsWorked) && (
                    <div className="mt-6 space-y-4">
                      {exp.locationsWorked && exp.locationsWorked.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-muted-foreground mb-2">Locations Worked In</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.locationsWorked.map((loc) => (
                              <span key={loc} className="px-3 py-1 rounded-full text-xs bg-background/30 border border-border text-foreground/90">
                                {loc}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {exp.rolesWorked && exp.rolesWorked.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-muted-foreground mb-2">Roles Worked</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.rolesWorked.map((role) => (
                              <span key={role} className="px-3 py-1 rounded-full text-xs bg-background/30 border border-border text-foreground/90">
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {exp.shiftsWorked && exp.shiftsWorked.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-muted-foreground mb-2">Shifts Worked</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.shiftsWorked.map((shift) => (
                              <span key={shift} className="px-3 py-1 rounded-full text-xs bg-background/30 border border-border text-foreground/90">
                                {shift}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-3 mt-6">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex gap-3 text-foreground/90">
                          <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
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

export default USExperience;
