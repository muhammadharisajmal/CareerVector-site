import { careers } from './careers';
import { skills } from './skills';
import { roadmaps } from './roadmaps';
import { guides } from './guides';
import { articles } from './articles';
import { resources } from './resources';
import { projects } from './projects';
import { Career, Skill, Roadmap, Guide, Article, Resource, ProjectIdea } from '../types';

export function getAllCareers(): Career[] {
  return careers;
}

export function getAllSkills(): Skill[] {
  return skills;
}

export function getAllRoadmaps(): Roadmap[] {
  return roadmaps;
}

export function getAllGuides(): Guide[] {
  return guides;
}

export function getAllArticles(): Article[] {
  return articles;
}

export function getAllProjects(): ProjectIdea[] {
  return projects;
}

export function getAllResources(): Resource[] {
  return resources;
}

export function getCareerBySlug(slug: string): Career | undefined {
  return careers.find((c) => c.slug === slug);
}

export function getSkillBySlug(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug);
}

export function getRoadmapBySlug(slug: string): Roadmap | undefined {
  return roadmaps.find((r) => r.slug === slug);
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getResourceById(id: string): Resource | undefined {
  return resources.find((res) => res.id === id);
}

export function getResourceBySlug(slug: string): Resource | undefined {
  return resources.find((res) => res.slug === slug || res.id === slug);
}

export function getProjectBySlug(slug: string): ProjectIdea | undefined {
  return projects.find((p) => p.slug === slug);
}

// Relational queries
export function getSkillsForCareer(careerSlug: string): Skill[] {
  const career = getCareerBySlug(careerSlug);
  if (!career) return [];
  return skills.filter((s) => career.skillSlugs.includes(s.slug) || (s.careerSlugs && s.careerSlugs.includes(careerSlug)));
}

export function getCareersForSkill(skillSlug: string): Career[] {
  return careers.filter((c) => c.skillSlugs.includes(skillSlug) || (c.relatedSkillSlugs && c.relatedSkillSlugs.includes(skillSlug)));
}

export function getRoadmapsForCareer(careerSlug: string): Roadmap[] {
  return roadmaps.filter((r) => r.targetCareerSlug === careerSlug || (r.slug && r.slug.includes(careerSlug)));
}

export function getGuidesForCareer(careerSlug: string): Guide[] {
  return guides.filter((g) => g.relatedCareerSlugs?.includes(careerSlug));
}

export function getGuidesForSkill(skillSlug: string): Guide[] {
  return guides.filter((g) => g.relatedSkillSlugs && g.relatedSkillSlugs.includes(skillSlug));
}

export function getArticlesForCareer(careerSlug: string): Article[] {
  return articles.filter((a) => a.relatedCareerSlugs?.includes(careerSlug));
}

export function getArticlesForSkill(skillSlug: string): Article[] {
  return articles.filter((a) => a.relatedSkillSlugs && a.relatedSkillSlugs.includes(skillSlug));
}

export function getArticlesForGuide(guideSlug: string): Article[] {
  return articles.filter((a) => a.relatedGuideSlugs?.includes(guideSlug));
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  if (article.relatedArticleSlugs && article.relatedArticleSlugs.length > 0) {
    const matched = articles.filter((a) => article.relatedArticleSlugs?.includes(a.slug));
    if (matched.length > 0) return matched.slice(0, limit);
  }
  return articles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, limit);
}

export function getResourcesForSkill(skillSlug: string): Resource[] {
  return resources.filter((res) => res.skillSlugs.includes(skillSlug));
}

export function getResourcesForCareer(careerSlug: string): Resource[] {
  return resources.filter((res) => res.careerSlugs && res.careerSlugs.includes(careerSlug));
}

export function getProjectsForCareer(careerSlug: string): ProjectIdea[] {
  return projects.filter((p) => p.careerSlugs && p.careerSlugs.includes(careerSlug));
}

export function getProjectsForSkill(skillSlug: string): ProjectIdea[] {
  return projects.filter((p) => p.skillsPracticed.includes(skillSlug));
}

export function getRelatedCareers(careerSlug: string): Career[] {
  const current = getCareerBySlug(careerSlug);
  if (!current) return [];
  if (current.relatedCareerSlugs && current.relatedCareerSlugs.length > 0) {
    return careers.filter((c) => current.relatedCareerSlugs?.includes(c.slug));
  }
  return careers.filter((c) => c.slug !== careerSlug && c.category === current.category).slice(0, 3);
}

export function getRelatedSkills(skillSlug: string): Skill[] {
  const current = getSkillBySlug(skillSlug);
  if (!current) return [];
  if (current.relatedSkillSlugs && current.relatedSkillSlugs.length > 0) {
    return skills.filter((s) => current.relatedSkillSlugs?.includes(s.slug));
  }
  return skills.filter((s) => s.slug !== skillSlug && s.category === current.category).slice(0, 4);
}
