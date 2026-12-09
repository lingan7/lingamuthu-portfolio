export interface Certification {
  title: string;
  issuer: string;
  category: string;
  date?: string; // Optional: add dates if needed
  credentialUrl?: string; // Optional: add credential links
}

export const certifications: Certification[] = [
  {
    title: "IT Service Management (ITSM) Professional Certificate",
    issuer: "Atlassian",
    category: "IT Service Management",
  },
  {
    title: "Certified Peer Educator (CPE)",
    issuer: "NASPA",
    category: "Health Promotion & Education",
  },
  {
    title: "Applied Data Science with Python",
    issuer: "Coursera / University of Michigan",
    category: "Data Science"
  },
  {
    title: "Natural Language Processing with Python",
    issuer: "Coursera / DeepLearning.ai",
    category: "AI/ML"
  },
  {
    title: "Business Intelligence with Power BI",
    issuer: "Microsoft",
    category: "Business Intelligence"
  }
];
