export interface Education {
  institution: string;
  degree: string;
  duration: string;
  gpa: string;
  logo: string;
  coursework?: string[];
}

export const education: Education[] = [
  {
    institution: "Western Michigan University",
    degree: "Master of Science · Computer Science",
    duration: "Aug 2025 - Apr 2027",
    gpa: "3.92/4.0",
    logo: `${import.meta.env.BASE_URL}logos/wmu-mark.png`,
    coursework: [
      "Generative AI",
      "Big Data",
      "Natural Language Processing",
      "Parallel Computing",
      "Image Processing",
      "Computer Vision"
    ]
  },
  {
    institution: "Centre for Distance Education, Anna University",
    degree: "Master of Business Administration · Technology Management",
    duration: "Aug 2023 - Apr 2025",
    gpa: "3.88/4.0",
    logo: `${import.meta.env.BASE_URL}logos/anna-university-logo.png`
  },
  {
    institution: "Sri Sairam Engineering College, Anna University",
    degree: "Bachelor of Engineering · Computer Science",
    duration: "Aug 2017 - Apr 2021",
    gpa: "3.84/4.0",
    logo: `${import.meta.env.BASE_URL}logos/sairam-mark.png`,
    coursework: [
      "System Designs",
      "Software Engineering",
      "RDBMS",
      "Compilers",
      "Distributed Systems",
      "Networks"
    ]
  }
];
