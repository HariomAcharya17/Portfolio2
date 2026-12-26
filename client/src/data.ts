export const EMAIL = "charmi.padh030206@gmail.com";
export const RESUME = "/resume/Charmi_Padh_Resume.pdf";

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/charmi-padh" },
  { label: "GitHub", href: "https://github.com/CharmiPadh03" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=v6bOJ5wAAAAJ" },
  { label: "ORCID", href: "https://orcid.org/0009-0009-0701-955X" },
];

/** Pictures drawn in Cover.tsx. */
export type CoverName = "call" | "atom" | "face" | "pill" | "shield" | "road" | "voice" | "outlier" | "hexes" | "windows";

export interface Paper {
  title: string;
  full: string;
  summary: string;
  authors?: string[];
  /** Where it was published, in a few words. */
  short?: string;
  doi?: string;
  photo?: Photo;
  /** Used when there is no photo. */
  cover?: CoverName;
}

/** A paper with a `doi` is published; without one it is under review. */
export const papers: Paper[] = [
  {
    title: "SecurePark",
    full: "Real Time Edge AI and IoT Based Vehicle Parking Ecosystem",
    summary: "Vehicle detection and parking space management that runs on edge devices.",
    authors: ["Parva Kumar", "Charmi Padh", "Prem Raichura", "Dhairya Darji", "Hetarth Bhatt", "Kunj Darji", "Himani Trivedi"],
    short: "IEEE CICON, 2026",
    doi: "10.1109/CICON71191.2026.11823076",
    photo: { src: "/achievements/securepark/securepark4.jpg", alt: "The SecurePark team with their research grant letter" },
  },
  {
    title: "TrafficEye",
    full: "Intelligent Traffic Optimization Using Deep Learning Approach",
    summary: "Compares YOLO models on Indian road footage to support adaptive traffic signals.",
    authors: ["Zalak Vachhani", "Rohan Thakar", "Charmi Padh", "Prem Raichura", "Himani Trivedi"],
    short: "IEEE AIMV, 2025",
    doi: "10.1109/AIMV66517.2025.11203522",
    photo: { src: "/achievements/aimv2025/conference3.jpg", alt: "Charmi receiving the TrafficEye presentation certificate at AIMV 2025" },
  },
  {
    title: "SecureSamvaad",
    cover: "call",
    full: "A Multimodal Fusion Approach for Real-Time Telecom Fraud Detection",
    summary: "Combines audio, text and call metadata to spot fraud calls as they happen.",
    authors: ["Prem Raichura", "Charmi Padh", "Himani Trivedi"],
    short: "IEEE CICON, 2026",
    doi: "10.1109/CICON71191.2026.11822839",
  },
  {
    title: "Quantum Simulation Tools",
    cover: "atom",
    full: "A Comprehensive Survey",
    summary: "Compares platforms such as Qiskit, Cirq and Azure Quantum on architecture, performance and limits.",
    authors: ["Zenisha Devani", "Zeel Kanudawala", "Rohan Thakar", "Charmi Padh", "Himani Trivedi"],
    short: "Springer, 2026",
    doi: "10.1007/978-981-95-6276-3_7",
  },
  {
    title: "Deepfake Detection",
    cover: "face",
    full: "A Survey and Case-Based Analysis of Face-Swapping Detection Models",
    summary: "Where face-swap detectors work, and where they break down in practice.",
  },
  {
    title: "PharmaADR-AI",
    cover: "pill",
    full: "Explainable Ensemble Learning for Opioid Adverse Drug Reactions",
    summary: "Predicts adverse reactions from pharmacovigilance data and explains each prediction.",
  },
];

export interface Project {
  title: string;
  summary: string;
  tech: string;
  cover: CoverName;
  link?: { label: string; href: string };
}

const GH = "https://github.com/CharmiPadh03";

export const projects: Project[] = [
  {
    title: "Prompt-Injection Guard",
    cover: "shield",
    summary: "A trained guard model checks every prompt and blocks injection attempts before they reach the LLM.",
    tech: "DistilBERT, FastAPI, Node.js, React",
    link: { label: "View code", href: `${GH}/Prompt-Injection-Prevention-Application` },
  },
  {
    title: "Traffic density",
    cover: "road",
    summary: "Detects vehicles on Indian roads in real time and estimates how congested each road is.",
    tech: "YOLOv5, FastAPI, React",
    link: { label: "View code", href: `${GH}/TrafficEye` },
  },
  {
    title: "VoiceScript Studio",
    cover: "voice",
    summary: "Turns audio and video from YouTube, Drive or a file into structured transcripts and translations.",
    tech: "FastAPI, React",
    link: { label: "Open live app", href: "https://voicescript-studio.vercel.app" },
  },
  {
    title: "Entropy",
    cover: "outlier",
    summary: "A multi-step pipeline that flags fraudulent transactions in real time. Built for InnovAItion.",
    tech: "XGBoost, LSTM",
  },
  {
    title: "ParkVue",
    cover: "hexes",
    summary: "Parking analysis on a hexagonal map grid, with predictions that explain themselves.",
    tech: "Python, Uber H3, explainable AI",
  },
  {
    title: "PortOS",
    cover: "windows",
    summary: "A portfolio platform with its own admin dashboard, API keys and analytics.",
    tech: "Node.js, React",
    link: { label: "View code", href: `${GH}/Portfolio.admin` },
  },
];

export const experience = [
  {
    period: "2025 to present",
    org: "Students Research Lab, KSV",
    role: "Student researcher",
    detail: "Interdisciplinary AI and machine learning research with faculty and fellow students.",
  },
  {
    period: "Dec 2025 to May 2026",
    org: "Institute for Plasma Research",
    role: "AI/ML project intern",
    detail: "Built offline reinforcement learning algorithms that learn from data already collected, without live trial and error. Improved training stability when data is scarce.",
  },
  {
    period: "May to June 2025",
    org: "Reliance Industries",
    role: "AI/ML intern",
    detail: "Predicted the remaining life of gasifier refractory bricks from plant and lab data, using CNN-LSTM models with attention.",
  },
  {
    period: "Aug 2024 to Jan 2025",
    org: "IEEE LDRP-ITR Student Branch",
    role: "Digital and design committee",
    detail: "Designed digital and print material for student branch events.",
  },
  {
    period: "2023 to 2027",
    org: "LDRP Institute of Technology and Research, KSV",
    role: "B.E. in Computer Engineering",
    detail: "Gandhinagar, Gujarat.",
  },
];

export interface Photo {
  src: string;
  alt: string;
}

export interface Award {
  title: string;
  detail: string;
  photos?: Photo[];
}

const A = "/achievements";

export const awards: Award[] = [
  {
    title: "Fourth runner-up among 185 teams",
    detail: "InnovAItion hackathon, Dhirubhai Ambani University, for the fraud detection system Entropy.",
  },
  {
    title: "Finalist, ANRF AISE Hack 2026",
    detail: "Organised by IBM and IIIT Hyderabad. Fine-tuned the Prithvi-100M model.",
  },
  {
    title: "Finalist, Tic-Tech-Toe 2024",
    detail: "Dhirubhai Ambani University, for the classroom app EduMate.",
  },
  {
    title: "₹69,017 research grant",
    detail: "From KSV’s student research project cell, for SecurePark.",
    photos: [
      { src: `${A}/securepark/securepark.jpg`, alt: "The SecurePark team receiving the grant letter at KSV" },
      { src: `${A}/securepark/securepark3.jpg`, alt: "The SecurePark team with their faculty guide" },
      { src: `${A}/securepark/letter.jpg`, alt: "SecurePark grant letter" },
    ],
  },
  {
    title: "Paper presented at AIMV 2025",
    detail: "Presented TrafficEye at the 2nd IEEE AIMV conference, supported by a ₹2,500 grant.",
    photos: [
      { src: `${A}/aimv2025/aimvcertificate.jpg`, alt: "AIMV 2025 presentation certificate" },
      { src: `${A}/aimv2025/conference3.jpg`, alt: "Charmi receiving the presentation certificate at AIMV 2025" },
      { src: `${A}/conferencegrant/conferencegrant.jpg`, alt: "Announcement of the conference grant" },
    ],
  },
  {
    title: "NPTEL Elite certificate",
    detail: "Introduction to Algorithms and Analysis, IIT Kharagpur, 2025.",
    photos: [{ src: `${A}/nptel/nptelcertificate.jpg`, alt: "NPTEL Elite certificate" }],
  },
  {
    title: "Reliance internship completed",
    detail: "Project on predicting gasifier refractory lifespan, June 2025.",
    photos: [
      { src: `${A}/reliance/internship.jpg`, alt: "Charmi receiving the internship certificate at Reliance Industries" },
      { src: `${A}/reliance/certificate.jpg`, alt: "Reliance Industries internship certificate" },
    ],
  },
];

export const tools = [
  { group: "Machine learning", items: "PyTorch, TensorFlow, Keras, scikit-learn, OpenCV, YOLO, XGBoost, Pandas, NumPy" },
  { group: "Languages", items: "Python, C++, C, Java, TypeScript, JavaScript, SQL" },
  { group: "Web", items: "FastAPI, Flask, Django, Node.js, React, Tailwind CSS" },
  { group: "Data and workflow", items: "PostgreSQL, MySQL, Power BI, Git, GitHub" },
];
