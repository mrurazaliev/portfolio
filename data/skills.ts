import type { SkillGroup } from "./types";

// Названия групп переводятся в messages/*.json (Skills.groups.*)
export const skills: Record<SkillGroup, string[]> = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Redux Toolkit",
    "RTK Query",
    "TanStack Query",
    "Tailwind CSS",
  ],
  backend: ["Node.js", "Express", "PostgreSQL"],
  tools: ["Git", "GitHub", "Pull Requests & Merge", "Debugging"],
};
