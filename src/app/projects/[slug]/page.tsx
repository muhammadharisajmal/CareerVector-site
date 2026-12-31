import {checkpoints} from '@/data/checkpoints';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/data/projects';
import {
  getProjectBySlug,
  getSkillBySlug,
  getCareerBySlug,
  getRoadmapBySlug,
  getResourcesForSkill,
  getGuidesForSkill
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const project = getProjectBySlug((await params).slug);
  if (!project) return { title: 'Project Not Found — CareerVector' };

  const canonicalUrl = getAbsoluteUrl(`/projects/${project.slug}`);

  return {
    title: `${project.title} — Portfolio Project Blueprint & Guide | CareerVector`,
    description: `${project.description} Practice skills in ${project.technologies.join(', ')} with step-by-step requirements and learning outcomes.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} — Portfolio Project Blueprint`,
      description: project.description,
      url: canonicalUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — CareerVector Projects`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const project = getProjectBySlug((await params).slug);

  if (!project) {
    notFound();
  }

  const skillObjects = project.skillsPracticed
    .map((slug) => getSkillBySlug(slug))
    .filter(Boolean);

  const careerObjects = (project.careerSlugs || [])
    .map((slug) => getCareerBySlug(slug))
    .filter(Boolean);

  const roadmapObjects = (project.roadmapSlugs || [])
    .map((slug) => getRoadmapBySlug(slug))
    .filter(Boolean);

  // Collect related guides & resources through practiced skills
  const primarySkillSlug = project.skillsPracticed[0];
  const relatedResources = primarySkillSlug ? getResourcesForSkill(primarySkillSlug).slice(0, 4) : [];
  const relatedGuides = primarySkillSlug ? getGuidesForSkill(primarySkillSlug).slice(0, 2) : [];

  // Schema.org CreativeWork JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    educationalLevel: project.difficulty,
    keywords: project.technologies.join(', '),
    author: {
      '@type': 'Organization',
      name: 'CareerVector',
    },
  };

  const breadcrumbItems = [
    { label: 'Projects', href: '/projects' },
    { label: project.difficulty, href: `/projects?difficulty=${encodeURIComponent(project.difficulty)}` },
    { label: project.title },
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

      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
              PORTFOLIO BLUEPRINT
            </span>
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
              Difficulty: {project.difficulty}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed border-t border-slate-800 pt-6">
            {project.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-xl bg-slate-950 text-slate-200 border border-slate-800 text-xs font-mono font-semibold"
              >
                ⚡ {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Requirements & Core Features */}
      <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Project Requirements & Core Specifications</h2>
        <p className="text-xs text-slate-400">Implement these features to consider this portfolio piece feature-complete:</p>
        <ul className="space-y-3 pt-2">
          {project.requirements.map((req, idx) => (
            <li key={idx} className="flex items-start space-x-3 text-sm text-slate-300">
              <span className="text-brand-400 font-bold flex-shrink-0">✓</span>
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-panel space-y-4"><h2 className="text-2xl text-white font-bold">Test your project</h2>
<p className="text-slate-200">{checkpoints[project.slug]}</p>
<p className="text-slate-300">In your portfolio, include the input, the outcome you expected and what actually happened. Show one change you made after the test.</p>
<Link className="inline-block text-sky-300" href="/articles/how-to-build-a-developer-portfolio">Write up your project →</Link></section>
      {project.learningOutcomes && project.learningOutcomes.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Learning Outcomes & Skills Gained</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {project.learningOutcomes.map((outcome, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                <span className="text-xs font-bold text-brand-400">Outcome #{idx + 1}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Skills Practiced */}
      {skillObjects.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Skills Practiced in This Project</h2>
            <span className="text-xs font-bold text-slate-400">{skillObjects.length} Connected Skills</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillObjects.map((sk) => sk && (
              <Link
                key={sk.id}
                href={`/skills/${sk.slug}`}
                className="group p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-brand-400">{sk.category}</span>
                  <h3 className="font-bold text-white group-hover:text-brand-300 text-sm mt-1">{sk.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">{sk.description}</p>
                </div>
                <span className="text-xs font-bold text-brand-400 mt-4 group-hover:underline inline-block">
                  View Skill →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Target Careers & Roadmaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {careerObjects.length > 0 && (
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest block">CAREER APPLICATION</span>
            <h3 className="text-xl font-bold text-white">Target Roles</h3>
            <div className="space-y-3">
              {careerObjects.map((c) => c && (
                <Link
                  key={c.id}
                  href={`/careers/${c.slug}`}
                  className="group flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 transition-all"
                >
                  <div>
                    <h4 className="font-bold text-white text-sm group-hover:text-brand-300">{c.title}</h4>
                    <span className="text-xs text-slate-400">{c.difficulty}</span>
                  </div>
                  <span className="text-xs font-bold text-brand-400 group-hover:underline">Explore →</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {roadmapObjects.length > 0 && (
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest block">LEARNING CURRICULUM</span>
            <h3 className="text-xl font-bold text-white">Associated Roadmaps</h3>
            <div className="space-y-3">
              {roadmapObjects.map((r) => r && (
                <Link
                  key={r.id}
                  href={`/roadmaps/${r.slug}`}
                  className="group flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 transition-all"
                >
                  <div>
                    <h4 className="font-bold text-white text-sm group-hover:text-brand-300">{r.title}</h4>
                    <span className="text-xs text-slate-400">⏱ {r.estimatedTime}</span>
                  </div>
                  <span className="text-xs font-bold text-brand-400 group-hover:underline">Roadmap →</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 5. Recommended Resources for Implementation */}
      {relatedResources.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Recommended Learning Resources</h2>
          <div className="space-y-2">
            {relatedResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all group"
              >
                <div>
                  <span className="font-bold text-white text-xs group-hover:text-brand-300">{res.title}</span>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{res.description}</p>
                </div>
                <span className="text-xs font-bold text-brand-400 ml-4 group-hover:translate-x-1 transition-transform flex-shrink-0">
                  Access Resource ↗
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 6. Related Editorial Guides */}
      {relatedGuides.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-xl font-bold text-white">Relevant Editorial Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedGuides.map((g) => (
              <Link
                key={g.id}
                href={`/guides/${g.slug}`}
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 transition-all group"
              >
                <h3 className="font-bold text-white group-hover:text-brand-300 text-sm">{g.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{g.summary}</p>
                <span className="text-xs font-bold text-brand-400 mt-3 inline-block">Read Article →</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
