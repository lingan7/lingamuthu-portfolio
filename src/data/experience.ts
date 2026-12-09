export interface Experience {
  title: string;
  subtitle?: string;
  company: string;
  logo?: string;
  location: string;
  duration: string;
  years: string;
  highlights: string[];
  certificate?: {
    title: string;
    image: string;
    url: string;
  };
}

export const experiences: Experience[] = [
  {
    title: "AI & Digital Engineering Intern",
    company: "Zoetis Inc",
    logo: `${import.meta.env.BASE_URL}logos/zoetis-logo.png`,
    location: "Kalamazoo, Michigan, United States",
    duration: "May 2026 - Dec 2026",
    years: "8 months",
    certificate: {
      title: "Lean Six Sigma Yellow Belt",
      image: `${import.meta.env.BASE_URL}certificates/lean-six-sigma-yellow-belt-preview.jpg`,
      url: `${import.meta.env.BASE_URL}certificates/Lean%20Six%20Sigma%20-%20Yellow%20Belt.pdf`
    },
    highlights: [
      "Built and deployed a shop floor AI agent leveraging LLMs, RAG pipelines, MCP, and Azure OpenAI to accelerate troubleshooting of Cartoner equipment and reduce downtime during critical failure events.",
      "Developed a Power BI demand and capacity planning dashboard and AI agent using 10 years of Kalamazoo manufacturing site data to analyze KPIs, long-term demand trends, production capacity, and volume growth.",
      "Automated monthly equipment review reporting with an end-to-end AI workflow that parsed SAP S/4HANA ERP work orders, generated Word reports, and integrated with Veeva Vault via REST APIs.",
      "Collaborated with Supply Chain, Engineering, Operational Excellence, and IT teams to identify manual workflows across production lines, labs, and warehouse operations and drive manufacturing intelligence."
    ]
  },
  {
    title: "Member of Technical Staff",
    subtitle: "Lead Full Stack Developer & AI Research Engineer",
    company: "Zoho Corporation Pvt Ltd",
    logo: `${import.meta.env.BASE_URL}logos/zoho-logo.png`,
    location: "Chennai, India",
    duration: "Jun 2021 - July 2025",
    years: "4 years",
    highlights: [
      "Designed and delivered scalable full-stack product features using Java, Struts, ORM, MySQL, JavaScript, jQuery, REST APIs, and JSON, including reusable frontend and backend components that accelerated development across teams.",
      "Built Case Management feedback tools with configurable autosave, agent ratings, detailed feedback reports, and daily, weekly, and monthly analytics for requested and closed cases.",
      "Expanded case communications with six notification types, ZeptoMail integration, and flexible recipient rules for individual agents and teams.",
      "Enhanced custom-button automation to support up to 10 configurable actions plus a default action, improving flexibility and maintainability.",
      "Served as a core contributor to the Zoho People 4.0-to-5.0 frontend transition: designed navigation and page-layout architecture, built reusable widget, modal, and alert libraries, and migrated the architecture to modular ES6 classes.",
      "Developed Zia Bot from the ground up using BotScript and in-house libraries, with Redis-backed session persistence, API-driven input validation, and extensible JSON-defined actions for leave, tasks, and attendance workflows.",
      "Architected a reusable Java AI agent orchestration SDK with declarative tool registration, dynamic execution, context management, streaming, validation, fallback handling, and response verification.",
      "Established People AI Agent SDK foundations for agent-to-agent interactions, contextual memory, PII protection, secure tool execution, reusable guardrails, and conversation-history summarization."
    ]
  },
  {
    title: "BI Developer Intern",
    company: "Lumel",
    logo: `${import.meta.env.BASE_URL}logos/lumel-logo.svg`,
    location: "Chennai, India",
    duration: "Mar 2021 - May 2021",
    years: "3 months",
    highlights: [
      "Designed and built a PDF scheduler application for Microsoft Power BI products.",
      "Developed web applications for VALQ, a self-service business planning and modeling platform, and custom visuals for XVIZ, an analytics add-on for Microsoft Power BI.",
      "Introduced custom extensions for SAP Lumira Designer and delivered ongoing bug fixes and feature enhancements.",
      "Automated testing for VBX, an analytics enhancement for SAP Lumira Designer, using TestCafe, Cypress, Selenium, and Katalon.",
      "Worked with React, JavaScript, TypeScript, MobX, Redux, Node.js, Express, PostgreSQL, MySQL, and Tailwind."
    ]
  }
];
