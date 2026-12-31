import { guides } from '@/data/guides';
import { Metadata } from 'next';
import { GuidesClient } from './GuidesClient';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Practical Career & Skill Guides — CareerVector',
  description: 'Step-by-step instructional career guides, skill blueprints, and execution plans.',
  alternates: {
    canonical: getAbsoluteUrl('/guides'),
  },
};

export default function GuidesPage() {
  return <GuidesClient guides={guides.map(g=>({...g,sections:[],faqs:[]}))} />;
}
