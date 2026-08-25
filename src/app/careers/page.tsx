import { Suspense } from 'react';
import { careers } from '@/data/careers';
import { Metadata } from 'next';
import { CareersClient } from '@/app/careers/CareersClient';

import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'All Careers — CareerVector',
  description: 'Browse modern careers in software development, data science, design, marketing, and product leadership.',
  alternates: {
    canonical: getAbsoluteUrl('/careers'),
  },
};

export default function CareersPage() {
  return (
    <Suspense fallback={
      <div className="py-12 text-center text-slate-400">
        <div className="inline-block w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mb-2" />
        <p className="text-xs font-semibold">Loading careers directory...</p>
      </div>
    }>
      <CareersClient careers={careers} />
    </Suspense>
  );
}

