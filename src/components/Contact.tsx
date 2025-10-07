import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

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
                      href="mailto:muthulingakalyan@gmail.com"
                      className="flex items-center gap-3 hover:translate-x-2 transition-transform"
                    >
                      <div className="p-2 bg-background/10 rounded-lg">
                        <Mail size={20} />
                      </div>
                      <span>muthulingakalyan@gmail.com</span>
                    </a>
                    
                    <a 
                      href="tel:+12692171916"
                      className="flex items-center gap-3 hover:translate-x-2 transition-transform"
                    >
                      <div className="p-2 bg-background/10 rounded-lg">
                        <Phone size={20} />
                      </div>
                      <span>(269) 217-1916</span>
                    </a>
                    
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-background/10 rounded-lg">
                        <MapPin size={20} />
                      </div>
                      <span>Michigan, MI</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mt-8">
                    <a 
                      href="https://linkedin.com/in/lingamuthu-kalyanasundaram" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-background/10 rounded-lg hover:bg-background/20 transition-all hover:scale-110"
                    >
                      <Linkedin size={24} />
                    </a>
                    <a 
                      href="https://github.com/muthulingakalyan" 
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
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
                      <span>Full-time positions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
                      <span>Internships</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
                      <span>Contract work</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-foreground rounded-full"></span>
                      <span>Consulting projects</span>
                    </li>
                  </ul>
                  
                  <Button 
                    size="lg" 
                    className="bg-background text-primary hover:bg-background/90 w-full"
                    asChild
                  >
                    <a href="mailto:muthulingakalyan@gmail.com">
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
