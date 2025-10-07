import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, MapPin, Phone, Download } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-background/10 backdrop-blur-sm text-primary-foreground rounded-full text-sm font-medium mb-4">
              Open to Opportunities
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 tracking-tight">
            Lingamuthu Kalyanasundaram
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-medium">
            AI Developer & Full Stack Engineer
          </p>
          
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            MS in Computer Science @ Western Michigan University | Ex-Zoho | 4+ Years Experience
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-primary-foreground/90">
            <a href="tel:+12692171916" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone size={18} />
              <span>(269) 217-1916</span>
            </a>
            <span className="hidden md:inline">•</span>
            <a href="mailto:muthulingakalyan@gmail.com" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail size={18} />
              <span>muthulingakalyan@gmail.com</span>
            </a>
            <span className="hidden md:inline">•</span>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Michigan, MI</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-background text-primary hover:bg-background/90 shadow-lg">
              <Mail className="mr-2" size={18} />
              Contact Me
            </Button>
            <Button size="lg" variant="outline" className="bg-background/10 text-primary-foreground border-primary-foreground/30 hover:bg-background/20 backdrop-blur-sm">
              <Download className="mr-2" size={18} />
              Download Resume
            </Button>
          </div>
          
          <div className="flex justify-center gap-6 mt-10">
            <a 
              href="https://linkedin.com/in/lingamuthu-kalyanasundaram" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-background/10 backdrop-blur-sm rounded-full hover:bg-background/20 transition-all hover:scale-110 text-primary-foreground"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="https://github.com/muthulingakalyan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-background/10 backdrop-blur-sm rounded-full hover:bg-background/20 transition-all hover:scale-110 text-primary-foreground"
            >
              <Github size={24} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
