import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, MapPin, Phone, Download } from "lucide-react";
import { profile } from "@/data/profile";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      {/* Animated background blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Profile photo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img
                src={profile.photo}
                alt={`${profile.name} profile photo`}
                className="h-32 w-32 md:h-40 md:w-40 rounded-full object-cover ring-2 ring-primary/40 shadow-medium animate-float"
                loading="eager"
              />
              <span className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_40px_8px_var(--primary-glow)] opacity-20"></span>
            </div>
          </div>

          <div className="mb-4">
            <span className="inline-block px-4 py-2 bg-background/20 backdrop-blur-md text-primary-foreground rounded-full text-sm font-semibold tracking-wide ring-1 ring-primary/40 shadow-soft animate-glow-pulse">
              {profile.status}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-2 tracking-tight animate-slide-up">
            Hello, I'm Linga
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-6 animate-slide-up" style={{animationDelay: '60ms'}}>
            ({profile.name})
          </p>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-medium animate-slide-up" style={{animationDelay: '80ms'}}>
            {profile.title}
          </p>
          
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-slide-up" style={{animationDelay: '140ms'}}>
            {profile.subtitle}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-primary-foreground/90 animate-slide-up" style={{animationDelay: '200ms'}}>
            <a href={`tel:${profile.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone size={18} />
              <span>{profile.phone}</span>
            </a>
            <span className="hidden md:inline">•</span>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail size={18} />
              <span>{profile.email}</span>
            </a>
            <span className="hidden md:inline">•</span>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>{profile.location}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{animationDelay: '260ms'}}>
            <Button size="lg" className="bg-background text-primary hover:bg-background/90 shadow-lg">
              <Mail className="mr-2" size={18} />
              Contact Me
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-background/10 text-primary-foreground border-primary-foreground/30 hover:bg-background/20 backdrop-blur-sm">
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                <Download className="mr-2" size={18} />
                View Resume
              </a>
            </Button>
          </div>
          
          <div className="flex justify-center gap-6 mt-10 animate-slide-up" style={{animationDelay: '320ms'}}>
            <a 
              href={profile.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-background/10 backdrop-blur-sm rounded-full hover:bg-background/20 transition-all hover:scale-110 text-primary-foreground"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href={profile.github} 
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
