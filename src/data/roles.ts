import { careers } from "./careers";
import { roadmaps } from "./roadmaps";
import { skills } from "./skills";
import type { Role } from "@/components/Progress";
export const roles: Role[] = careers.map((c) => {
  const m = roadmaps.find((x) => x.targetCareerSlug === c.slug);
  if (!m) throw Error("Missing roadmap: " + c.slug);
  return {
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    level: c.difficulty || "Flexible",
    skills: c.skillSlugs.map(
      (s) => skills.find((x) => x.slug === s)?.name || s.replaceAll("-", " "),
    ),
    map: m.slug,
    time: m.estimatedTime || "Self-paced",
    count: m.steps.length,
    first: m.steps[0].title,
    task: c.responsibilities?.[0] || c.summary,
  };
});
