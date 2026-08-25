import { roadmaps } from '@/data/roadmaps';
import { Metadata } from 'next';
import { RoadmapsClient } from './RoadmapsClient';

import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Career Roadmaps — CareerVector',
  description: 'Step-by-step career progression roadmaps for software engineering, frontend, backend, data science, and cloud development.',
  alternates: {
    canonical: getAbsoluteUrl('/roadmaps'),
  },
};

export default function RoadmapsPage() {
  return <RoadmapsClient roadmaps={roadmaps} />;
}
