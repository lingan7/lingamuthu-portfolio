import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Western Michigan University",
    location: "Kalamazoo, MI",
    duration: "Aug 2025 - May 2027",
    status: "In Progress",
    coursework: ["Generative AI", "Advanced Big Data", "Algorithms & Data Structures"]
  },
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Anna University",
    location: "Chennai, India",
    duration: "Aug 2017 - Apr 2021",
    gpa: "3.8 / 4.0 GPA",
    coursework: [
      "System Designs and Integration",
      "Object-Oriented Programming",
      "Operating Systems",
      "Machine Learning",
      "Artificial Intelligence",
      "Data Mining and Data Pipelines",
      "Software Engineering Testing",
      "RDBMS",
      "Distributed Systems",
      "Computer Networks"
    ]
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Education</h2>
          <p className="text-muted-foreground text-center mb-12">Academic Background & Qualifications</p>
          
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card 
                key={index} 
                className="border-none shadow-soft hover:shadow-medium transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg mt-1">
                          <GraduationCap className="text-primary" size={24} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-1">{edu.degree}</h3>
                          <p className="text-lg font-medium text-primary">{edu.institution}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-2 ml-14">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          <span>{edu.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>{edu.duration}</span>
                        </div>
                      </div>
                    </div>
                    
                    {(edu.gpa || edu.status) && (
                      <div className="mt-4 md:mt-0">
                        <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full font-semibold">
                          {edu.gpa || edu.status}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-14">
                    <p className="text-sm font-semibold text-foreground mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, i) => (
                        <span 
                          key={i} 
                          className="text-sm px-3 py-1 bg-secondary text-secondary-foreground rounded-md"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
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

export default Education;
