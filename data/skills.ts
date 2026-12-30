export const skills: { category: string; items: string[]; proficiency?: Record<string, number> }[] = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "Python"],
    proficiency: { Java: 70, JavaScript: 90, TypeScript: 85, Python: 70 },
  },
  { category: "Frontend", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "React Native"] },
  { category: "Backend", items: ["Node.js", "Express.js", "Jakarta EE", "REST APIs", "Servlets", "JSP"] },
  { category: "Databases", items: ["MongoDB", "MySQL", "Oracle", "PostgreSQL"] },
  { category: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"] },
];
