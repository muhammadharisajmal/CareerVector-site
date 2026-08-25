import { projects } from '@/data/projects';
import { Metadata } from 'next';
import { ProjectsClient } from './ProjectsClient';

import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Project Ideas Directory for Job Readiness — CareerVector',
  description: 'Hands-on project ideas spanning beginner, intermediate, and advanced levels to build your portfolio and gain real-world experience.',
  alternates: {
    canonical: getAbsoluteUrl('/projects'),
  },
};

export default function ProjectsPage() {
  return <ProjectsClient projects={projects} />;
}
