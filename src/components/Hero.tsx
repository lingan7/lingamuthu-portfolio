import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Phone,
  BrainCircuit,
  Laptop,
  Package,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { profile } from "@/data/profile";

const Hero = () => {
  const [showSnapshot, setShowSnapshot] = useState(false);

  return (
    <section className="hero-tech-background relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-scene" aria-hidden="true">
        <div className="scene-orbit scene-orbit-one" />
        <div className="scene-orbit scene-orbit-two" />
        <div className="scene-connector connector-one" />
        <div className="scene-connector connector-two" />
        <div className="scene-card scene-ai"><BrainCircuit /></div>
        <div className="scene-card scene-computer"><Laptop /></div>
        <div className="scene-card scene-package"><Package /></div>
        <div className="scene-spark scene-spark-one"><Sparkles /></div>
        <div className="scene-spark scene-spark-two"><Sparkles /></div>
        <div className="scene-pulse pulse-one" />
        <div className="scene-pulse pulse-two" />
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Profile photo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img
                src={profile.photo}
                alt={`${profile.name} profile photo`}
                className="h-32 w-32 md:h-40 md:w-40 rounded-full object-cover ring-2 ring-amber-300/40 shadow-[0_0_36px_6px_rgba(251,146,60,0.14)] animate-float"
                loading="eager"
              />
              <span className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_40px_8px_rgba(251,146,60,0.14)] opacity-30"></span>
            </div>
          </div>

          <div className="mb-4">
            <span className="hero-status inline-block px-4 py-2 backdrop-blur-md text-primary-foreground rounded-full text-sm font-semibold tracking-wide shadow-soft">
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
          
          <div className="mb-8 min-h-12 animate-slide-up" style={{animationDelay: '140ms'}}>
            <Button
              type="button"
              variant="outline"
              aria-expanded={showSnapshot}
              aria-controls="profile-snapshot"
              onClick={() => setShowSnapshot((shown) => !shown)}
              className="snapshot-button border-amber-200/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
            >
              {showSnapshot ? "Hide my quick intro" : "Get my quick intro"}
              <ChevronDown
                size={17}
                className={`ml-2 transition-transform duration-300 ${showSnapshot ? "rotate-180" : ""}`}
              />
            </Button>
            {showSnapshot && (
              <p
                id="profile-snapshot"
                className="snapshot-content mx-auto mt-5 max-w-2xl text-lg text-primary-foreground/85"
              >
                {profile.subtitle}
              </p>
            )}
          </div>
          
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
            <Button
              asChild
              size="lg"
              className="bg-background text-primary hover:bg-background/90 shadow-lg"
            >
              <a href={`mailto:${profile.email}`}>
                <Mail className="mr-2" size={18} />
                Contact Me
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
