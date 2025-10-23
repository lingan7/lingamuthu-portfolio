export interface USExperienceItem {
  title: string;
  subtitle?: string;
  organization: string;
  location: string;
  duration: string;
  years?: string;
  highlights: string[];
  logos?: { name: string; src: string }[];
  locationsWorked?: string[];
  rolesWorked?: string[];
  shiftsWorked?: string[];
}

export const usExperiences: USExperienceItem[] = [
  {
    title: "Peer Health Educator",
    subtitle: "Office of Health Promotion and Education",
    organization: "Western Michigan University",
    location: "Kalamazoo, MI",
    duration: "Aug 2025 – May 2026",
    years: "Academic Year 2025–2026",
    highlights: [
      "Facilitated peer-led workshops and outreach on wellness topics across campus.",
      "Collaborated with campus stakeholders to plan and execute health campaigns and events.",
      "Provided students with resources and referrals while promoting evidence-based health practices.",
      "Tracked outreach activities and feedback to inform continuous program improvements.",
    ],
  },
  {
    title: "Dining Services Associate",
    subtitle: "MiPi • Fuego Verde • ReFresh Market",
    organization: "Western Michigan University (Dining Services)",
    location: "Kalamazoo, MI",
    duration: "Aug 2025 – Present",
    years: "Student Employment",
    highlights: [],
    logos: [
      // Place logo files at /public/logos/
      { name: "MiPi", src: "/logos/MiPi-Logo.jpg" },
      { name: "Fuego Verde", src: "/logos/Fuego-logo.jpg" },
      { name: "ReFresh Market", src: "/logos/Refresh-logo.jpg" },
    ],
    locationsWorked: ["MiPi", "Fuego Verde", "ReFresh Market"],
    rolesWorked: ["Cashier", "Serving", "Cooking", "Prep", "Dish", "Pepsi/McConnell Stock"],
    shiftsWorked: ["Opening", "Midday shift", "Closing"],
  },
];
