import { resources } from '@/data/resources';
import { Metadata } from 'next';
import { ResourcesClient } from './ResourcesClient';

import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Free Learning Resource Directory — CareerVector',
  description: 'Verified official documentation, free courses, tutorials, practice platforms, and open-source learning materials for software development and tech skills.',
  alternates: {
    canonical: getAbsoluteUrl('/resources'),
  },
};

export default function ResourcesPage() {
  return <ResourcesClient resources={resources} />;
}
