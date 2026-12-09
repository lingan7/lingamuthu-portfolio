import { Award, Trophy, Users, LucideIcon } from "lucide-react";

export interface AwardItem {
  icon: LucideIcon;
  title: string;
  organization: string;
  year?: string;
  color: string;
  certificateImage?: string;
  certificateUrl?: string;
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
  },
  {
    icon: Award,
    title: "Lean Six Sigma Yellow Belt",
    organization: "Applied DMAIC to improve OEE and reduce MTTR",
    year: "28 minutes saved per shift",
    color: "text-primary",
    certificateImage: `${import.meta.env.BASE_URL}certificates/lean-six-sigma-yellow-belt-preview.jpg`,
    certificateUrl: `${import.meta.env.BASE_URL}certificates/Lean%20Six%20Sigma%20-%20Yellow%20Belt.pdf`
  },
  {
    icon: Award,
    title: "AI Champion, Zoetis Kalamazoo",
    organization: "Led training and hands-on workshops on Generative AI adoption",
    color: "text-primary"
  },
  {
    icon: Award,
    title: "Zoetis Core Belief Recognition",
    organization: "Recognized for exemplifying Zoetis core beliefs",
    year: "5-time recipient",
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
