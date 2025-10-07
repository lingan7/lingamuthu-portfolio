export interface Experience {
  title: string;
  subtitle?: string;
  company: string;
  location: string;
  duration: string;
  years: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    title: "Member Technical Staff",
    subtitle: "AI Developer & Lead Full Stack Developer",
    company: "Zoho Corporation Pvt Ltd",
    location: "Chennai, India",
    duration: "Jun 2021 - July 2025",
    years: "4 years",
    highlights: [
      "Integrated LLMs (GPT, Claude, Gemini, Llama) into Zoho People (HR Tech product) to automate workflows for real-time HR data reporting, enhancing performance, reliability and improving decision-making.",
      "Lead the team of 3 members for Onboarding & Case Management modules, reducing employee query resolution time by 30%."
    ]
  },
  {
    title: "BI Developer Intern",
    company: "Visual BI Solutions Inc",
    location: "Chennai, India",
    duration: "Mar 2021 - May 2021",
    years: "3 months",
    highlights: [
      "Designed and created a PDF scheduler application for MICROSOFT PowerBI products.",
      "Developed web apps for VALQ, a self-service business planning and modelling software.",
      "Worked on custom visuals for XVIZ, an analytics addition for MICROSOFT PowerBI.",
      "Relied on: ReactJS, Javascript, Typescript, Mobx, Redux, NodeJS, Express, Postgres, MySql and Tailwind."
    ]
  }
];
