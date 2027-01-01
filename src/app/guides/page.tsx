import {directory} from '@/config/editorial';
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
  const schema = directory("guides",String(metadata.title),guides);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><GuidesClient guides={guides.map(g=>({...g,sections:[],faqs:[]}))} /></>;
}
