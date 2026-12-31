import type { Project } from "@/types/Project";

// Temporal hasta que el backend envíe el campo `featured`.
const FEATURED_TITLE_PREFIXES = [
  "Portafolio Backend",
  "Protectora Animal",
  "Alexandria",
] as const;

export function getFeaturedProjects(projects: Project[]): Project[] {
  return FEATURED_TITLE_PREFIXES.flatMap((prefix) => {
    const match = projects.find((project) => project.title.startsWith(prefix));
    return match ? [match] : [];
  });
}
