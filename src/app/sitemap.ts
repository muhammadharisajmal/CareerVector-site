import { MetadataRoute } from 'next';
import { careers } from '@/data/careers';
import { skills } from '@/data/skills';
import { roadmaps } from '@/data/roadmaps';
import { guides } from '@/data/guides';
import { articles } from '@/data/articles';
import { resources } from '@/data/resources';
import { projects } from '@/data/projects';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl + '/quiz' },
    { url: baseUrl + '/compare' },
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/careers`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/skills`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/roadmaps`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/guides`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const careerRoutes: MetadataRoute.Sitemap = careers.map((c) => ({
    url: `${baseUrl}/careers/${c.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const skillRoutes: MetadataRoute.Sitemap = skills.map((s) => ({
    url: `${baseUrl}/skills/${s.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const roadmapRoutes: MetadataRoute.Sitemap = roadmaps.map((r) => ({
    url: `${baseUrl}/roadmaps/${r.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified:g.updatedAt || g.publishedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    lastModified:a.updatedAt || a.publishedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = resources.map((res) => ({
    url: `${baseUrl}/resources/${res.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...careerRoutes,
    ...skillRoutes,
    ...roadmapRoutes,
    ...guideRoutes,
    ...articleRoutes,
    ...resourceRoutes,
    ...projectRoutes,
  ];
}
