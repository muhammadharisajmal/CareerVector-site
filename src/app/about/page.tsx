import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'About CareerVector — Career Discovery Platform',
  description: 'Learn about CareerVector mission to simplify career discovery, skill mapping, and structured roadmaps for tech and business professionals.',
  alternates: {
    canonical: getAbsoluteUrl('/about'),
  },
};

export default function AboutPage() {
  const canonicalUrl = getAbsoluteUrl('/about');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About CareerVector',
    description: 'Learn about CareerVector mission to simplify career discovery and skills mapping.',
    url: canonicalUrl,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: getAbsoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About',
        item: canonicalUrl,
      },
    ],
  };

  const breadcrumbItems = [{ label: 'About' }];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4 px-4 sm:px-6">
      {/* Schema.org Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Breadcrumb items={breadcrumbItems} />
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
            OUR MISSION
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            About CareerVector
          </h1>
          <p className="text-base sm:text-xl text-brand-300 font-bold">
            Find your direction. Build your skills. Advance with confidence.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-xl space-y-8 text-slate-300 leading-relaxed">
        <p className="text-lg text-white font-medium">
          CareerVector is a modern career discovery platform engineered to help individuals navigate tech and business career paths with clarity, structure, and actionable direction.
        </p>

        <div className="border-t border-slate-800 pt-6">
          <h2 className="text-2xl font-black text-white tracking-tight">Our Four Core Pillars</h2>
          <p className="text-sm text-slate-400 mt-1">The foundational framework guiding every feature on CareerVector</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-brand-600 text-white font-extrabold flex items-center justify-center text-sm shadow-glow">
                01
              </div>
              <h3 className="font-bold text-white text-base">Career Discovery</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Explore real-world roles, compensation benchmarks, and industry market growth indicators.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-sky-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                02
              </div>
              <h3 className="font-bold text-white text-base">Skill Mapping</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Understand exact tools, frameworks, and programming languages required for every role.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                03
              </div>
              <h3 className="font-bold text-white text-base">Guided Roadmaps</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Follow structured, step-by-step learning pathways from fundamentals to job readiness.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                04
              </div>
              <h3 className="font-bold text-white text-base">Editorial Insights</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Read concise tactical advice, interview strategies, and market analysis.</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link href="/careers" className="px-6 py-3 rounded-xl bg-brand-600 text-white font-bold text-xs hover:bg-brand-500 transition-colors shadow-glow">
            Explore Careers Taxonomy →
          </Link>
          <Link href="/contact" className="text-xs font-bold text-brand-400 hover:underline">
            Get in touch →
          </Link>
        </div>
      </div>
    </div>
  );
}

