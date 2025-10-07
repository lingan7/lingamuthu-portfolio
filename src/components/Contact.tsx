import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Let's Connect</h2>
          <p className="text-muted-foreground text-center mb-12">
            I'm actively seeking opportunities in AI/ML and Full Stack Development
          </p>
          
          <Card className="border-none shadow-medium bg-gradient-hero text-primary-foreground">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    <a 
                      href={`mailto:${profile.email}`}
                      className="flex items-center gap-3 hover:translate-x-2 transition-transform"
                    >
                      <div className="p-2 bg-background/10 rounded-lg">
                        <Mail size={20} />
                      </div>
                      <span>{profile.email}</span>
                    </a>
                    
                    <a 
                      href={`tel:${profile.phone.replace(/[^0-9+]/g, '')}`}
                      className="flex items-center gap-3 hover:translate-x-2 transition-transform"
                    >
                      <div className="p-2 bg-background/10 rounded-lg">
                        <Phone size={20} />
                      </div>
                      <span>{profile.phone}</span>
                    </a>
                    
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-background/10 rounded-lg">
                        <MapPin size={20} />
                      </div>
                      <span>{profile.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mt-8">
                    <a 
                      href={profile.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-background/10 rounded-lg hover:bg-background/20 transition-all hover:scale-110"
                    >
                      <Linkedin size={24} />
                    </a>
                    <a 
                      href={profile.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-background/10 rounded-lg hover:bg-background/20 transition-all hover:scale-110"
                    >
                      <Github size={24} />
                    </a>
                  </div>
                </div>
                
                <div className="flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-4">Available For</h3>
                  <ul className="space-y-3 mb-6">
                    {profile.availableFor.map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    size="lg" 
                    className="bg-background text-primary hover:bg-background/90 w-full"
                    asChild
                  >
                    <a href={`mailto:${profile.email}`}>
                      <Mail className="mr-2" size={18} />
                      Send Email
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
