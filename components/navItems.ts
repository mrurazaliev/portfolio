// Якоря секций главной страницы. Подписи — в messages/*.json (Nav.*)
export const navItems = [
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
] as const;

export type NavItem = (typeof navItems)[number];
