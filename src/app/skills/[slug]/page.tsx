import {guides} from '@/data/guides';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { skills } from '@/data/skills';
import {
  getSkillBySlug,
  getCareersForSkill,
  getRoadmapsForCareer,
  getGuidesForSkill,
  getResourcesForSkill,
  getProjectsForSkill,
  getRelatedSkills
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return skills.map((skill) => ({
    slug: skill.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const skill = getSkillBySlug((await params).slug);
  if (!skill) return { title: 'Skill Not Found' };

  const canonicalUrl = getAbsoluteUrl(`/skills/${skill.slug}`);

  return {
    title: `${skill.name} — Complete Learning Guide & Career Applications`,
    description: `${skill.description} Explore concepts, free resources, projects, and careers utilizing ${skill.name}.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${skill.name} — Skill Guide & Applications`,
      description: skill.description,
      url: canonicalUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${skill.name} — Skill Discovery`,
      description: skill.description,
    }
  };
}

export default async function SkillDetailPage({ params }: PageProps) {
  const skill = getSkillBySlug((await params).slug);

  if (!skill) {
    notFound();
  }

  const matchingCareers = getCareersForSkill(skill.slug);
  const skillResources = getResourcesForSkill(skill.slug);
  const skillProjects = getProjectsForSkill(skill.slug);
  const relatedGuides = getGuidesForSkill(skill.slug);
  const relatedSkillsList = getRelatedSkills(skill.slug);

  const canonicalUrl = getAbsoluteUrl(`/skills/${skill.slug}`);

  // Schema.org TechArticle Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${skill.name} Learning Reference`,
    description: skill.description,
    proficiencyLevel: skill.difficulty,
    dependencies: skill.prerequisites ? skill.prerequisites.join(', ') : '',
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
        name: 'Skills',
        item: getAbsoluteUrl('/skills'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: skill.name,
        item: canonicalUrl,
      },
    ],
  };

  // FAQ Schema ONLY if visible FAQs exist
  const faqJsonLd = (skill.faqs && skill.faqs.length > 0) ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: skill.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  const breadcrumbItems = [
    { label: 'Skills', href: '/skills' },
    { label: skill.category, href: `/skills?category=${encodeURIComponent(skill.category)}` },
    { label: skill.name },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-4 px-4 sm:px-6">
      {/* Schema.org Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Skill Hero Card */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
              {skill.category}
            </span>
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
              Proficiency Level: {skill.difficulty}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            {skill.name}
          </h1>

          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl border-t border-slate-800 pt-6">
            {skill.detailedExplanation || skill.description}
          </p>
        </div>
      </div>

      {guides.filter(g=>g.slug.startsWith('how-to-learn-')&&g.relatedSkillSlugs?.includes(skill.slug)).slice(0,1).map(g=><Link key={g.slug} className="cv-primary" href={'/guides/'+g.slug}>Try the {skill.name} workshop →</Link>)}
      {skill.whyItMatters && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Why Learn {skill.name}?</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{skill.whyItMatters}</p>
        </section>
      )}

      {/* 2. Prerequisites */}
      {skill.prerequisites && skill.prerequisites.length > 0 && (
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-base font-bold text-white">Recommended Prerequisites</h3>
          <div className="flex flex-wrap gap-2">
            {skill.prerequisites.map((pre, idx) => (
              <span key={idx} className="px-3 py-1 bg-slate-950 text-slate-300 border border-slate-800 rounded-lg text-xs font-medium">
                📌 {pre}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 3. Structured Concept Breakdown */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Core Learning Concepts</h2>
          <p className="text-xs text-slate-400 mt-1">Key milestones to master {skill.name} from beginner to advanced level</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Beginner */}
          {skill.beginnerConcepts && skill.beginnerConcepts.length > 0 && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest block">BEGINNER</span>
              <ul className="space-y-2">
                {skill.beginnerConcepts.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300">
                    <span className="font-bold text-white block">
                      • {typeof item === 'string' ? item : item.title}
                    </span>
                    {typeof item !== 'string' && (
                      <span className="text-slate-400 block text-[11px] mt-0.5">{item.description}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Intermediate */}
          {skill.intermediateConcepts && skill.intermediateConcepts.length > 0 && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest block">INTERMEDIATE</span>
              <ul className="space-y-2">
                {skill.intermediateConcepts.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300">
                    <span className="font-bold text-white block">
                      • {typeof item === 'string' ? item : item.title}
                    </span>
                    {typeof item !== 'string' && (
                      <span className="text-slate-400 block text-[11px] mt-0.5">{item.description}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Advanced */}
          {skill.advancedConcepts && skill.advancedConcepts.length > 0 && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-extrabold text-violet-400 uppercase tracking-widest block">ADVANCED</span>
              <ul className="space-y-2">
                {skill.advancedConcepts.map((item, i) => (
                  <li key={i} className="text-xs text-slate-300">
                    <span className="font-bold text-white block">
                      • {typeof item === 'string' ? item : item.title}
                    </span>
                    {typeof item !== 'string' && (
                      <span className="text-slate-400 block text-[11px] mt-0.5">{item.description}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 4. Common Mistakes */}
      {skill.commonMistakes && skill.commonMistakes.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Common Beginner Pitfalls</h2>
          <ul className="space-y-2">
            {skill.commonMistakes.map((mistake, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-xs text-slate-300">
                <span className="text-amber-400 font-bold flex-shrink-0">⚠️</span>
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 5. Projects to Build */}
      {skillProjects.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Practical Projects to Master {skill.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skillProjects.map((p) => (
              <div key={p.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold text-brand-400 uppercase">{p.difficulty} Project</span>
                <h3 className="font-bold text-white text-sm">{p.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Free External Resources */}
      {skillResources.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Verified Learning Resources</h2>
          <div className="space-y-2">
            {skillResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all group"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-xs group-hover:text-brand-300">{res.title}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({res.provider})</span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{res.description}</p>
                </div>
                <span className="text-xs font-bold text-brand-400 ml-4 group-hover:translate-x-1 transition-transform flex-shrink-0">
                  Open ↗
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 7. Careers Utilizing This Skill */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Careers Utilizing {skill.name}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Top industry roles where proficiency in {skill.name} is a required core competency
            </p>
          </div>
          <span className="text-xs font-bold text-brand-300 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
            {matchingCareers.length} Connected Roles
          </span>
        </div>

        {matchingCareers.length === 0 ? (
          <div className="p-8 bg-slate-900 rounded-2xl border border-slate-800 text-slate-400 text-sm text-center">
            No direct career mappings registered for this skill yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {matchingCareers.map((career) => (
              <Link
                key={career.id}
                href={`/careers/${career.slug}`}
                className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400">{career.category}</span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">
                      {career.skillSlugs.length} skills
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors mt-2">
                    {career.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {career.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="font-bold text-white">{career.difficulty}</span>
                  <span className="text-brand-400 font-extrabold group-hover:underline">Explore Career →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 8. FAQs */}
      {skill.faqs && skill.faqs.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2>
          <div className="space-y-4 pt-2">
            {skill.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                <h3 className="font-bold text-white text-sm">Q: {faq.question}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">A: {faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. Related Skills */}
      {relatedSkillsList.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-xl font-bold text-white">Related Skills in {skill.category}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {relatedSkillsList.map((s) => (
              <Link
                key={s.id}
                href={`/skills/${s.slug}`}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all group"
              >
                <h4 className="font-bold text-white group-hover:text-brand-400 text-sm">{s.name}</h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{s.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
