import { FaLayerGroup, FaServer, FaTools } from "react-icons/fa";

export const skillCategories = [
  {
    id: "frontend",
    title: "Interfaces Web",
    Icon: FaLayerGroup,
    skills: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend & Datos",
    Icon: FaServer,
    skills: ["Node.js", "Express", "Java", "Spring Boot", "MySQL", "MongoDB"],
  },
  {
    id: "herramientas",
    title: "Metodología & Calidad",
    Icon: FaTools,
    skills: ["Git & GitHub", "APIs REST", "SEO Técnico", "Scrum"],
  },
];
