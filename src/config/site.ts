export const siteConfig = {
  name: 'CareerVector',
  description: 'Intelligent career discovery platform mapping modern tech & business roles, essential skills, structured roadmaps, educational guides, free resources, and project ideas.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://career-vector-site.vercel.app',
  ogImage: '/og-image.png',
  author: 'CareerVector Team',
  links: {
    github: 'https://github.com',
    twitter: 'https://twitter.com',
  },
};

export function getAbsoluteUrl(path: string): string {
  const base = siteConfig.url.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
