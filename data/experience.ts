export type Entry = {
  period: string;
  title: string;
  organisation: string;
  location: string;
  points?: string[];
};

// Add new entries at the top; the layout adapts automatically.
export const experience: Entry[] = [
  {
    period: "Nov 2025 – Feb 2026",
    title: "Frontend Developer Intern",
    organisation: "Inficare Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    points: [
      "Built and deployed ExpedNepal, a tourism expedition platform, with Next.js, using server-side rendering to improve page load speed.",
      "Designed responsive interface components with React and Tailwind CSS.",
      "Integrated client interfaces with backend services through secure REST APIs.",
    ],
  },
];

export const education: Entry[] = [
  { period: "Aug 2023 – Jun 2026", title: "BSc (Hons) Computing", organisation: "Islington College", location: "Kamalpokhari, Kathmandu" },
  { period: "2020 – 2022", title: "A-Level", organisation: "Global College International", location: "Mid Baneshwor, Kathmandu" },
  { period: "2020", title: "SEE", organisation: "Shuvatara School", location: "Lamatar, Kathmandu" },
];
