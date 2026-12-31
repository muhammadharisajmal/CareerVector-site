import { guides } from '@/data/guides';
import { Metadata } from 'next';
import { GuidesClient } from './GuidesClient';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Practical Career & Skill Guides',
  description: 'Explore tech careers and practice programming, data, design and project planning with worked examples and hands-on workshops.',
  alternates: {
    canonical: getAbsoluteUrl('/guides'),
  },
};

export default function GuidesPage() {
  return <GuidesClient guides={guides.map(g=>({...g,sections:[],faqs:[]}))} />;
}
