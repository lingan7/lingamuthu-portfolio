import { Trophy, Award, Users, LucideIcon } from "lucide-react";

export interface AwardItem {
  icon: LucideIcon;
  title: string;
  organization: string;
  year: string;
  color: string;
}

export interface LeadershipRole {
  icon: LucideIcon;
  title: string;
  organization: string;
  description: string;
}

export const awards: AwardItem[] = [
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

export const leadership: LeadershipRole[] = [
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
