export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  status?: string;
  gpa?: string;
  coursework: string[];
}

export const education: Education[] = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Western Michigan University",
    location: "Kalamazoo, MI",
    duration: "Aug 2025 - May 2027",
    status: "In Progress",
    coursework: ["Generative AI", "Advanced Big Data", "Algorithms & Data Structures"]
  },
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Anna University",
    location: "Chennai, India",
    duration: "Aug 2017 - Apr 2021",
    gpa: "3.8 / 4.0 GPA",
    coursework: [
      "System Designs and Integration",
      "Object-Oriented Programming",
      "Operating Systems",
      "Machine Learning",
      "Artificial Intelligence",
      "Data Mining and Data Pipelines",
      "Software Engineering Testing",
      "RDBMS",
      "Distributed Systems",
      "Computer Networks"
    ]
  }
];
