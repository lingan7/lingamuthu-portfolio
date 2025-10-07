export interface Project {
  title: string;
  date: string;
  description: string;
  tags: string[];
  link?: string; // Optional: add project links later
}

export const projects: Project[] = [
  {
    title: "Aviation Sales Intelligence Tool",
    date: "Sept 2025",
    description: "Built a web application that generates one-page 'Pre-Sales Trip Briefs' by combining aircraft flight history, maintenance files, and rep notes. Designed workflow to fetch and clean flight data (hours, cycles, routes) while ensuring FAA privacy compliance (LADD/PIA).",
    tags: ["Python", "Web Scraping", "Data Analysis", "FAA Compliance"]
  },
  {
    title: "Leukemia Detection (CNN, Deep Learning)",
    date: "Aug 2024",
    description: "Implemented a deep learning pipeline to classify blood smear images into normal vs. abnormal, improving diagnostic prediction accuracy and increasing analysis efficiency by 10%.",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "Deep Learning", "CNN"]
  },
  {
    title: "Vision Atrophy Screening (Glaucoma Prediction)",
    date: "July 2023",
    description: "Built an AI-based glaucoma screening tool, presented findings at the International Conference on Intelligent Computing (2021); improved diagnostic workflows and boosted prediction efficiency by 10%.",
    tags: ["Python", "Scikit-learn", "Matplotlib", "OpenCV", "Machine Learning"]
  }
];
