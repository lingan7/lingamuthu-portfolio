export interface Project {
  title: string;
  logo: "flight" | "storybook" | "wafer" | "blood" | "vision";
  subtitle: string;
  date: string;
  highlights: string[];
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "FlightBriefAI",
    logo: "flight",
    subtitle: "Private Aviation Sales Intelligence Tool",
    date: "Jan 2026",
    highlights: [
      "Built a RAG-powered web app that automates pre-sales research for private aviation representatives, reducing flight-data gathering from 15–60 minutes to under one minute.",
      "Integrated the OpenSky Network API for flight-log retrieval and Nebius AI Studio LLMs for briefing generation, accounting for FAA privacy programs such as LADD and PIA.",
      "Designed a three-step Next.js workflow—enter aircraft ID, retrieve flight logs, and generate a sales briefing—so sales representatives can access client intelligence without manual research.",
      "Named a Top 5 project at the LOCALHOST AI Hackathon in Grand Rapids, Michigan."
    ],
    tags: ["Next.js", "RAG", "OpenSky Network API", "Nebius AI Studio", "LLMs"]
  },
  {
    title: "StoryBook Illustrator",
    logo: "storybook",
    subtitle: "Multimodal Generative AI System",
    date: "Feb 2026",
    highlights: [
      "Built a full-stack story-visualization system that generates multi-scene storyboards from narrative prompts using Stable Diffusion Turbo, a FastAPI backend, and a React + Vite frontend.",
      "Engineered prompt-level content-style blending and a separate image-to-image pipeline, reducing VRAM usage by approximately 35% while maintaining stylistic diversity.",
      "Achieved 6–8 seconds per frame on an NVIDIA RTX 3050 Ti with 4 GB of VRAM using FP16 mixed precision, torch.autocast, and CUDA cache management, preventing out-of-memory errors in test runs."
    ],
    tags: ["Stable Diffusion Turbo", "FastAPI", "React", "Vite", "PyTorch", "CUDA"]
  },
  {
    title: "WaferVision",
    logo: "wafer",
    subtitle: "Semiconductor Wafer Inspection & Metrology System",
    date: "Mar 2026",
    highlights: [
      "Developed a GPU-accelerated wafer-inspection pipeline covering image preprocessing, wafer alignment, defect detection, classification, and visualization.",
      "Implemented three-point wafer alignment with Hough-circle detection and affine transformations to locate the wafer center and reposition wafers before inspection.",
      "Built a large-finding algorithm and edge-reduction techniques using adaptive thresholding, Gaussian filtering, morphological operations, and weighted image blending to reduce simulated false detections.",
      "Developed custom CUDA kernels with CPU fallback, achieving approximately 0.18 ms GPU blur-processing latency and inspecting synthetic 1024×1024 wafer images in under one second."
    ],
    tags: ["CUDA", "Computer Vision", "Image Processing", "OpenCV", "GPU Computing"]
  },
  {
    title: "Leukemia Detection",
    logo: "blood",
    subtitle: "CNN-Based Blood Smear Classification",
    date: "Aug 2024",
    highlights: [
      "Implemented a deep-learning pipeline to classify blood-smear images as normal or abnormal.",
      "Improved diagnostic prediction accuracy and increased analysis efficiency by 10%."
    ],
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "Deep Learning", "CNN"]
  },
  {
    title: "Vision Atrophy Screening",
    logo: "vision",
    subtitle: "Glaucoma Prediction",
    date: "Jul 2023",
    highlights: [
      "Built a machine-learning glaucoma screening tool to support more efficient diagnostic workflows.",
      "Presented the work at the International Conference on Intelligent Computing; improved prediction efficiency by 10%."
    ],
    tags: ["Python", "Scikit-learn", "Matplotlib", "OpenCV", "Machine Learning"]
  }
];
