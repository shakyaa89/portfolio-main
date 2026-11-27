import { site } from "./site";

export type Project = {
  name: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: "FixLink",
    description:
      "A service marketplace connecting customers with local service providers. Covers service requests, provider offers, messaging, reviews, and administration, with an Expo-based mobile app alongside the web client.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Expo", "React Native"],
    github: `${site.github}/fixlink`,
  },
  {
    name: "MediConnect",
    description:
      "A hospital appointment and staff management system with separate administration, staff, and customer functionality.",
    tech: ["Java", "Jakarta EE", "JSP", "Servlets", "MySQL"],
    github: `${site.github}/mediconnect`,
  },
];
