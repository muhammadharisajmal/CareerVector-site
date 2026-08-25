import { articles } from '@/data/articles';
import { Metadata } from 'next';
import { ArticlesClient } from './ArticlesClient';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'In-Depth Tech Articles & Strategy Analysis — CareerVector',
  description: 'Long-form editorial articles, technology comparisons, career strategies, and industry analysis.',
  alternates: {
    canonical: getAbsoluteUrl('/articles'),
  },
};

export default function ArticlesPage() {
  return <ArticlesClient articles={articles} />;
}
