import {referral} from "@/config/referrals";
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { resources } from '@/data/resources';
import {
  getResourceBySlug,
  getSkillBySlug,
  getCareerBySlug,
  getProjectsForSkill
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return resources.map((res) => ({
    slug: res.slug || res.id,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resource = getResourceBySlug((await params).slug);
  if (!resource) return { title: 'Resource Not Found — CareerVector' };

  const canonicalUrl = getAbsoluteUrl(`/resources/${resource.slug}`);

  return {
    title: `${resource.title} — Free Learning Resource | CareerVector`,
    description: `${resource.description} Learn from ${resource.provider} for free. Recommended for ${resource.difficulty} learners.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${resource.title} — CareerVector Resources`,
      description: resource.description,
      url: canonicalUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${resource.title} — Free Directory`,
      description: resource.description,
    },
  };
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const resource = getResourceBySlug((await params).slug);

  if (!resource) {
    notFound();
  }

  const affiliate = referral(resource.slug, resource.url);
  const skillObjects = resource.skillSlugs
    .map((slug) => getSkillBySlug(slug))
    .filter(Boolean);

  const careerObjects = (resource.careerSlugs || [])
    .map((slug) => getCareerBySlug(slug))
    .filter(Boolean);

  // Collect related practice projects via primary skill
  const primarySkillSlug = resource.skillSlugs[0];
  const relatedProjects = primarySkillSlug ? getProjectsForSkill(primarySkillSlug).slice(0, 4) : [];

  // Other resources from same provider or type
  const relatedResources = resources
    .filter((r) => r.id !== resource.id && (r.provider === resource.provider || r.type === resource.type))
    .slice(0, 3);

  // Schema.org LearningResource JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: resource.title,
    description: resource.description,
    learningResourceType: resource.type,
    educationalLevel: resource.difficulty,
    isAccessibleForFree: resource.isFree,
    provider: {
      '@type': 'Organization',
      name: resource.provider,
    },
    url: resource.url,
  };

  const breadcrumbItems = [
    { label: 'Resources', href: '/resources' },
    { label: resource.type, href: `/resources?type=${encodeURIComponent(resource.type)}` },
    { label: resource.title },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-4 px-4 sm:px-6">
      {/* Schema.org Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Hero Header Card */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
              {resource.type}
            </span>
            <div className="flex items-center space-x-2">
              {resource.isOfficial && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-600/30 text-brand-300 border border-brand-500/40">
                  Official Resource
                </span>
              )}
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                100% Free
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {resource.title}
          </h1>

          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
            <span>Provider:</span>
            <span className="text-white font-bold">{resource.provider}</span>
            <span>•</span>
            <span>Difficulty: {resource.difficulty}</span>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed border-t border-slate-800 pt-6">
            {resource.description}
          </p>

          <div className="pt-4">
            {affiliate && <p className="text-sm text-slate-300 mb-3">Affiliate link. CareerVector may earn a commission if you purchase through this link.</p>}
            <a
              href={affiliate || resource.url}
              target="_blank"
              rel={affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-extrabold shadow-glow transition-all transform hover:-translate-y-0.5"
            >
              Access Resource on {resource.provider} ↗
            </a>
          </div>
        </div>
      </div>

      {/* 1. Skill Applications */}
      {skillObjects.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Associated Skills</h2>
            <span className="text-xs font-bold text-slate-400">{skillObjects.length} Skills</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skillObjects.map((sk) => sk && (
              <Link
                key={sk.id}
                href={`/skills/${sk.slug}`}
                className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-brand-400">{sk.category}</span>
                  <h3 className="font-bold text-white group-hover:text-brand-300 text-base mt-1">{sk.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">{sk.description}</p>
                </div>
                <span className="text-xs font-bold text-brand-400 mt-4 group-hover:underline inline-block">
                  Explore Skill Guide →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 2. Connected Career Paths */}
      {careerObjects.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Connected Career Paths</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {careerObjects.map((c) => c && (
              <Link
                key={c.id}
                href={`/careers/${c.slug}`}
                className="group p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all"
              >
                <span className="text-[10px] font-extrabold text-brand-400 uppercase">{c.category}</span>
                <h3 className="font-bold text-white group-hover:text-brand-300 text-sm mt-1">{c.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{c.summary}</p>
                <span className="text-xs font-bold text-brand-400 mt-3 inline-block">View Career →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 3. Related Projects to Put Knowledge to Work */}
      {relatedProjects.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Projects to Apply This Resource</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {relatedProjects.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.slug}`}
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 transition-all group"
              >
                <span className="text-xs font-bold text-brand-400">{p.difficulty}</span>
                <h3 className="font-bold text-white group-hover:text-brand-300 text-sm mt-1">{p.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{p.description}</p>
                <span className="text-xs font-bold text-brand-400 mt-3 inline-block">View Blueprint →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Similar Learning Resources */}
      {relatedResources.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Similar Free Resources</h2>
          <div className="space-y-3">
            {relatedResources.map((res) => (
              <Link
                key={res.id}
                href={`/resources/${res.slug}`}
                className="group flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm group-hover:text-brand-300">{res.title}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({res.provider})</span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-1">{res.description}</p>
                </div>
                <span className="text-xs font-bold text-brand-400 ml-4 group-hover:translate-x-1 transition-transform">
                  View Resource →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
