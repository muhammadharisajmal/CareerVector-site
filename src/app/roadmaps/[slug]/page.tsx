import { Milestone, Meter } from '@/components/Progress';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { roadmaps } from '@/data/roadmaps';
import {
  getRoadmapBySlug,
  getCareerBySlug,
  getSkillBySlug,
  getGuideBySlug,
  getResourcesForSkill
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return roadmaps.map((roadmap) => ({
    slug: roadmap.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const roadmap = getRoadmapBySlug((await params).slug);
  if (!roadmap) return { title: 'Roadmap Not Found' };

  const canonicalUrl = getAbsoluteUrl(`/roadmaps/${roadmap.slug}`);
  
  return {
    title: `${roadmap.title} — Step-by-Step Learning & Career Path`,
    description: `${roadmap.description} Follow this structured curriculum to achieve job readiness.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${roadmap.title} — Career Learning Path`,
      description: roadmap.description,
      url: canonicalUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${roadmap.title} — Career Path`,
      description: roadmap.description,
    }
  };
}

export default async function RoadmapDetailPage({ params }: PageProps) {
  const roadmap = getRoadmapBySlug((await params).slug);

  if (!roadmap) {
    notFound();
  }

  const targetCareer = getCareerBySlug(roadmap.targetCareerSlug);
  const canonicalUrl = getAbsoluteUrl(`/roadmaps/${roadmap.slug}`);

  // Schema.org Course Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: roadmap.title,
    description: roadmap.description,
    provider: {
      '@type': 'Organization',
      name: 'CareerVector',
    },
  };

  // Schema.org BreadcrumbList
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
        name: 'Roadmaps',
        item: getAbsoluteUrl('/roadmaps'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: roadmap.title,
        item: canonicalUrl,
      },
    ],
  };

  const breadcrumbItems = [
    { label: 'Roadmaps', href: '/roadmaps' },
    { label: roadmap.title },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-4 px-4 sm:px-6">
      {/* Schema.org Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
              ⏱ Estimated Time: {roadmap.estimatedTime}
            </span>
            {targetCareer && (
              <Link
                href={`/careers/${targetCareer.slug}`}
                className="text-xs font-extrabold text-brand-300 hover:text-brand-200 bg-slate-800 px-3.5 py-1.5 rounded-full border border-slate-700 transition-colors"
              >
                Target Career: {targetCareer.title} →
              </Link>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {roadmap.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed border-t border-slate-800 pt-6">
            {roadmap.description}
          </p>
        </div>
      </div>

      {/* Stages or Step Progression */}
      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Learning milestones</h2>
            <p className="text-xs text-slate-400 mt-1">Finish each milestone and test your skills with the final assignment.</p>
          </div>
          <span className="text-xs font-bold text-brand-300 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
            {roadmap.steps.length} Milestones
          </span>
        </div>

        {/* If stages exist */}
        <Meter resume slug={roadmap.slug} count={roadmap.steps.length} />
        {roadmap.stages && roadmap.stages.length > 0 ? (
          <div className="space-y-10">
            {roadmap.stages.map((stage, idx) => (
              <div key={idx} className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <h3 className="text-lg font-bold text-brand-400">{stage.stageName}</h3>
                  {stage.description && <p className="text-xs text-slate-400">{stage.description}</p>}
                </div>

                <div className="relative border-l-2 border-brand-600/60 ml-4 sm:ml-6 space-y-6">
                  {stage.steps.map((step) => {
                    const stepSkills = step.skillSlugs.map((sSlug) => getSkillBySlug(sSlug)).filter(Boolean);

                    return (
                      <div key={step.stepNumber} id={`step-${step.stepNumber}`} className="timeline-step relative pl-8 sm:pl-10">
                        <div className="absolute -left-[19px] top-0 w-9 h-9 rounded-full bg-brand-600 text-white font-extrabold text-xs flex items-center justify-center border-4 border-slate-950 shadow-glow">
                          {step.stepNumber}
                        </div>

                        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                          <h4 className="text-base font-bold text-white">{step.title}</h4><Milestone slug={roadmap.slug} number={step.stepNumber} />
                          <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>

                          {step.topics && step.topics.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {step.topics.map((t, ti) => (
                                <span key={ti} className="text-[10px] bg-slate-950 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                                  • {t}
                                </span>
                              ))}
                            </div>
                          )}

                          {stepSkills.length > 0 && (
                            <div className="pt-2 flex flex-wrap gap-2">
                              {stepSkills.map((sk) => sk && (
                                <Link
                                  key={sk.id}
                                  href={`/skills/${sk.slug}`}
                                  className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-brand-300 hover:bg-brand-600 hover:text-white transition-colors"
                                >
                                  {sk.name} →
                                </Link>
                              ))}
                            </div>
                          )}

                          {step.projectIdea && (
                            <div className="p-3 rounded-xl bg-slate-950 border border-brand-500/30 text-xs text-brand-300 font-medium">
                              💡 Hands-on Project: {step.projectIdea}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Fallback linear list */
          <div className="relative border-l-2 border-brand-600/60 ml-4 sm:ml-6 space-y-8 py-4">
            {roadmap.steps.map((step) => {
              const stepSkills = step.skillSlugs.map((sSlug) => getSkillBySlug(sSlug)).filter(Boolean);

              return (
                <div key={step.stepNumber} id={`step-${step.stepNumber}`} className="timeline-step relative pl-8 sm:pl-10">
                  <div className="absolute -left-[19px] top-0 w-9 h-9 rounded-full bg-brand-600 text-white font-extrabold text-xs flex items-center justify-center border-4 border-slate-950 shadow-glow">
                    {step.stepNumber}
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                    <h3 className="text-lg font-bold text-white">{step.title}</h3><Milestone slug={roadmap.slug} number={step.stepNumber} />
                    <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>

                    {stepSkills.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {stepSkills.map((sk) => sk && (
                          <Link
                            key={sk.id}
                            href={`/skills/${sk.slug}`}
                            className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-brand-300 hover:bg-brand-600 hover:text-white transition-colors"
                          >
                            {sk.name} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
