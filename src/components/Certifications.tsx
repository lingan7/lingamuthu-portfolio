import { Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const certifications = [
  {
    title: "Applied Data Science with Python",
    issuer: "Coursera / University of Michigan",
    category: "Data Science"
  },
  {
    title: "Natural Language Processing with Python",
    issuer: "Coursera / DeepLearning.ai",
    category: "AI/ML"
  },
  {
    title: "Business Intelligence with Power BI",
    issuer: "Microsoft",
    category: "Business Intelligence"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Certifications</h2>
          <p className="text-muted-foreground text-center mb-12">Professional Development & Training</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={index} 
                className="border-none shadow-soft hover:shadow-medium transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Award size={24} className="text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">{cert.issuer}</p>
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        {cert.category}
                      </Badge>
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

export default Certifications;
