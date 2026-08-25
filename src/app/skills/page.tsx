import { skills } from '@/data/skills';
import { Metadata } from 'next';
import { SkillsClient } from './SkillsClient';

import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'All Skills — CareerVector',
  description: 'Explore tech and business skills required for modern career paths.',
  alternates: {
    canonical: getAbsoluteUrl('/skills'),
  },
};

export default function SkillsPage() {
  return <SkillsClient skills={skills} />;
}
