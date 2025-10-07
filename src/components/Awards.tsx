import { Award, Trophy, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const awards = [
  {
    icon: Trophy,
    title: "Gold Medalist",
    organization: "Sri Sairam Engineering College, Anna University",
    year: "2021",
    color: "text-yellow-500"
  },
  {
    icon: Award,
    title: "Winner & Best Team Award",
    organization: "Adroit Limbs Presentation and National Hackathon",
    year: "2020",
    color: "text-primary"
  },
  {
    icon: Award,
    title: "Leo Muthu Scholarship Award",
    organization: "Academic Excellence",
    year: "2018, 2019",
    color: "text-accent"
  }
];

const leadership = [
  {
    icon: Users,
    title: "Vice President",
    organization: "Zest Younger Foundation",
    description: "Led student community initiatives"
  },
  {
    icon: Users,
    title: "Chairperson",
    organization: "Computer Society of India (CSI), Student Chapter",
    description: "Organized technical workshops & events"
  }
];

const Awards = () => {
  return (
    <section id="awards" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Awards & Leadership</h2>
          <p className="text-muted-foreground text-center mb-12">Recognition & Community Involvement</p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Trophy className="text-primary" size={28} />
                Awards & Honors
              </h3>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <Card 
                    key={index} 
                    className="border-none shadow-soft hover:shadow-medium transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 bg-secondary rounded-lg ${award.color}`}>
                          <award.icon size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg text-foreground mb-1">{award.title}</h4>
                          <p className="text-sm text-muted-foreground mb-1">{award.organization}</p>
                          <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                            {award.year}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Users className="text-primary" size={28} />
                Leadership
              </h3>
              <div className="space-y-4">
                {leadership.map((role, index) => (
                  <Card 
                    key={index} 
                    className="border-none shadow-soft hover:shadow-medium transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${(index + awards.length) * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-secondary rounded-lg text-primary">
                          <role.icon size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg text-foreground mb-1">{role.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{role.organization}</p>
                          <p className="text-sm text-foreground/80">{role.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
