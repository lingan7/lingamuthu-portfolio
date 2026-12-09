export interface USExperienceItem {
  title: string;
  subtitle?: string;
  organization: string;
  location: string;
  duration: string;
  years?: string;
  highlights: string[];
  logo?: string;
  logos?: { name: string; src: string }[];
  locationsWorked?: string[];
  rolesWorked?: string[];
  shiftsWorked?: string[];
}

const wmuLogo = `${import.meta.env.BASE_URL}logos/wmu-logo.svg`;

export const usExperiences: USExperienceItem[] = [
  {
    title: "IM Sports Official (Referee)",
    organization: "Western Michigan University",
    logo: wmuLogo,
    location: "Kalamazoo, MI",
    duration: "Aug 2026 – Oct 2026",
    years: "3 months",
    highlights: [
      "Officiated intramural flag football, outdoor soccer, basketball, volleyball, and floor hockey games.",
      "Earned a Bronco Star for demonstrating the university value “Be Positive, Be Proud.”",
      "Made real-time judgment calls in fast-paced, high-emotion games, applying sport-specific rules while promoting fair play and player safety."
    ],
  },
  {
    title: "Peer Health Educator",
    subtitle: "Office of Health Promotion and Education",
    organization: "Western Michigan University",
    logo: wmuLogo,
    location: "Kalamazoo, MI",
    duration: "Oct 2025 – Oct 2026",
    years: "1 year, 1 month",
    highlights: [
      "Earned NASPA Certified Peer Educator training to promote healthy behaviors, raise awareness of health issues, and connect students with campus resources.",
      "Completed Title IX/Clery, HIPAA, and FIRE Place training to support sensitive student interactions in accordance with university policy and applicable requirements.",
      "Co-facilitated First Year Experience presentations and campus workshops on sexual health, mental health, substance-use prevention, and sexual-assault prevention and support.",
      "Staffed Common Ground, FIRE Place, and The Spot, providing inclusive, non-judgmental support and connecting students with appropriate resources.",
      "Contributed to weekly team meetings, event planning, program proposals, and campus events representing Health Promotion and Education."
    ],
  },
  {
    title: "Student Administrative Assistant",
    organization: "Western Michigan University Career Services",
    logo: wmuLogo,
    location: "Kalamazoo, MI",
    duration: "Feb 2026 – Apr 2026",
    years: "3 months",
    highlights: [
      "Provided front-desk support by greeting visitors, managing schedules, answering inquiries, and connecting students with career resources and coaching.",
      "Supported office operations through document organization, data entry, and coordination with career coaches and staff.",
      "Used Handshake to help students navigate internship, campus job, and full-time job opportunities."
    ],
  },
  {
    title: "Student Retail Staff – Chef, Cashier & Operations",
    subtitle: "Fuego Verde • Mi Pi • ReFresh Market",
    organization: "Western Michigan University Dining Services",
    logo: wmuLogo,
    location: "Kalamazoo, MI",
    duration: "Aug 2025 – Dec 2025",
    years: "5 months",
    highlights: [
      "Worked across three retail dining locations in the WMU Student Center: Fuego Verde, Mi Pi, and ReFresh Market.",
      "Prepared and assembled meals, handled register transactions, restocked inventory, and maintained clean kitchen and dishwashing areas during busy service periods."
    ],
    logos: [
      { name: "MiPi", src: "/logos/MiPi-Logo.jpg" },
      { name: "Fuego Verde", src: "/logos/Fuego-logo.jpg" },
      { name: "ReFresh Market", src: "/logos/Refresh-logo.jpg" },
    ],
    locationsWorked: ["Fuego Verde", "Mi Pi", "ReFresh Market"],
    rolesWorked: ["Chef", "Cashier", "Operations"],
  },
];
