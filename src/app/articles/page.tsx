import { articles } from '@/data/articles';
import { Metadata } from 'next';
import { ArticlesClient } from './ArticlesClient';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Tech Career Articles, Comparisons and Interview Practice',
  description: 'Practical exercises for choosing roles, building projects and preparing for interviews.',
  alternates: {
    canonical: getAbsoluteUrl('/articles'),
  },
};

export default function ArticlesPage() {
  return <ArticlesClient articles={articles.map(a=>({...a,sections:[],faqs:[]}))} />;
}
