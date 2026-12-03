import classicShopImg from "../assets/classic-online-shop.png";
import healthcareProImg from "../assets/healthcarepro.png";
import aiAssistantImg from "../assets/intelligent-ai-assistant.png";

export const projects = [
  {
    id: "classic-online-shop",
    title: "Classic Online Shop",
    category: "E-Commerce Web Application",
    image: classicShopImg,
    imagePublicPath: "classic-online-shop.png",
    overview:
      "A responsive e-commerce web application with a clean, user-friendly interface, structured navigation, and complete shopping cart capabilities.",
    features: [
      "Developed a responsive e-commerce web application with a clean and user-friendly interface.",
      "Implemented React Router for navigation across product, cart and other application pages.",
      "Built product search, filtering, price comparison and shopping cart features using React state management.",
      "Used Git and GitHub for version control and maintained a structured and reusable codebase.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "React Router",
      "HTML5",
      "CSS3",
      "Git",
      "GitHub",
    ],
    github: "https://github.com/Sunilsuni7/classic-online-shop",
    liveDemo: "https://classic-online-shop.vercel.app/",
  },
  {
    id: "intelligent-ai-productivity-assistant",
    title: "Intelligent AI Productivity Assistant",
    category: "AI & Backend Development",
    image: aiAssistantImg,
    imagePublicPath: "intelligent-ai-assistant.png",
    overview:
      "An AI-powered productivity assistant for managing tasks, reminders, and natural-language user queries using FastAPI and Gemini LLM.",
    features: [
      "Developed an AI-powered productivity assistant for managing tasks, reminders and natural-language user queries.",
      "Built RESTful APIs using FastAPI to support task management, reminder scheduling and application functionality.",
      "Integrated Gemini LLM to interpret user queries and generate context-aware responses through a conversational interface.",
      "Implemented document search to retrieve relevant information and provide responses based on stored documents.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Gemini LLM",
      "SQLite",
      "REST APIs",
      "Streamlit",
    ],
    github: "https://github.com/Sunilsuni7/Gen-AI-Lab",
    liveDemo: "https://intelligent-ai-productivity-assistant.vercel.app/",
  },
  {
    id: "patient-care-management-system",
    title: "Patient Care Management System for Healthcare Services",
    category: "Healthcare Full Stack Platform",
    image: healthcareProImg,
    imagePublicPath: "healthcarepro.png",
    overview:
      "A healthcare web application designed to streamline doctor discovery, appointment booking, role-based dashboards, and appointment status tracking.",
    features: [
      "Developed a healthcare web application to streamline doctor discovery, appointment booking and appointment status tracking.",
      "Implemented role-based access control for Patient, Doctor and Admin accounts, including protected routes and role-specific dashboards.",
      "Worked with REST APIs and MongoDB to support doctor management, appointment workflows and data handling.",
      "Designed and tested end-to-end scenarios covering authentication, access permissions, input validation, appointment booking and error handling.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Role-Based Access Control",
    ],
    github: "https://github.com/Sunilsuni7",
    liveDemo: "https://healthcarepro-mu.vercel.app/",
  },
];
