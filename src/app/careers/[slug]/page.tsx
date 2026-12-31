import {domains} from '@/data/domains';
import { SaveRole } from '@/components/Progress';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { careers } from '@/data/careers';
import {
  getCareerBySlug,
  getSkillsForCareer,
  getRoadmapsForCareer,
  getGuidesForCareer,
  getResourcesForCareer,
  getProjectsForCareer,
  getRelatedCareers
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return careers.map((career) => ({
    slug: career.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const career = getCareerBySlug((await params).slug);
  if (!career) return { title: 'Career Not Found' };

  const canonicalUrl = getAbsoluteUrl(`/careers/${career.slug}`);
  
  return {
    title: `${career.title} — Career Path, Skills, Projects & Roadmap`,
    description: `${career.summary} Learn required skills, progression paths, and free resources.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${career.title} — Career Path & Skills`,
      description: career.summary,
      url: canonicalUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${career.title} — Career Discovery`,
      description: career.summary,
    }
  };
}

export default async function CareerDetailPage({ params }: PageProps) {
  const career = getCareerBySlug((await params).slug);

  if (!career) {
    notFound();
  }

  const careerSkills = getSkillsForCareer(career.slug);
  const relatedRoadmaps = getRoadmapsForCareer(career.slug);
  const relatedGuides = getGuidesForCareer(career.slug);
  const freeResources = getResourcesForCareer(career.slug);
  const careerProjects = getProjectsForCareer(career.slug);
  const relatedCareersList = getRelatedCareers(career.slug);

  const canonicalUrl = getAbsoluteUrl(`/careers/${career.slug}`);

  // Schema.org Occupation Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Occupation',
    name: career.title,
    description: career.summary,
    occupationalCategory: career.category,
    skills: careerSkills.map((s) => s.name).join(', '),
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
        name: 'Careers',
        item: getAbsoluteUrl('/careers'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: career.title,
        item: canonicalUrl,
      },
    ],
  };

  // FAQ Schema ONLY if visible FAQs exist
  const faqJsonLd = (career.faqs && career.faqs.length > 0) ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: career.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  const breadcrumbItems = [
    { label: 'Careers', href: '/careers' },
    { label: domains[career.slug], href: `/careers?category=${encodeURIComponent(domains[career.slug])}` },
    { label: career.title },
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

      {/* Hero Header Card */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
              {career.category}
            </span>

            {/* Compensation & Growth Badges */}
            <div className="flex items-center space-x-3 bg-slate-950/80 px-4 py-2 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Level</span>
                <span className="text-sm font-black text-white">{career.difficulty}</span>
              </div>
              <div className="h-6 w-px bg-slate-800" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Core skills</span>
                <span className="text-xs font-bold text-emerald-400">{career.skillSlugs.length} skills</span>
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {career.title}
          </h1>

          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl border-t border-slate-800 pt-6">
            {career.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <SaveRole slug={career.slug} />
            <Link className="text-sky-300" href={`/compare?a=${career.slug}`}>Compare this role →</Link>
          </div>
          <p className="text-sm text-slate-300">{career.slug === 'software-developer' && 'U.S. median annual pay in May 2025 was $135,980 across experience levels. '}
            <a className="underline text-sky-300" href={career.slug === 'software-developer' ? 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm' : 'https://www.bls.gov/ooh/'}>Check U.S. pay and outlook by occupation ↗</a>
          </p>
        </div>
      </div>

      {/* 1. What This Professional Actually Does */}
      <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">What a {career.title} Does</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          {career.whatTheyDo || career.longDescription || career.overview}
        </p>
      </section>

      {/* 2. Responsibilities */}
      {career.responsibilities && career.responsibilities.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Core Responsibilities</h2>
          <ul className="space-y-3">
            {career.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-slate-300">
                <span className="text-brand-400 font-bold flex-shrink-0">✓</span>
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Required Skills Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Key Required Skills</h2>
            <p className="text-xs text-slate-400 mt-1">Core proficiencies expected by leading employers for {career.title}</p>
          </div>
          <span className="text-xs font-bold text-brand-300 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
            {careerSkills.length} Required Skills
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {careerSkills.map((skill) => (
            <Link
              key={skill.id}
              href={`/skills/${skill.slug}`}
              className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-400">{skill.category}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {skill.difficulty}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors mt-2">
                  {skill.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-brand-400 group-hover:underline">
                <span>View skill breakdown</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Tools & Technologies */}
      {career.tools && career.tools.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-xl font-extrabold text-white">Tools & Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {career.tools.map((tool, idx) => (
              <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-slate-950 text-slate-200 border border-slate-800 text-xs font-semibold">
                🛠 {tool}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 5. Career Progression Levels */}
      {career.careerProgression && career.careerProgression.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Career Progression Path</h2>
            <p className="text-xs text-slate-400 mt-1">Typical promotion trajectory and expectations at each level</p>
          </div>
          <div className="space-y-4">
            {career.careerProgression.map((lvl, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest">{lvl.level}</span>
                  <span className="text-xs font-mono font-bold text-slate-400">{lvl.experienceYears}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{lvl.title}</h3>
                <p className="text-xs text-slate-300">{lvl.expectations}</p>
                {lvl.responsibilities && (
                  <div className="pt-2 text-xs text-slate-400">
                    <span className="font-semibold text-slate-200">Responsibilities: </span>
                    {lvl.responsibilities.join(' ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Recommended Projects */}
      {careerProjects.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Recommended Projects to Build</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {careerProjects.map((proj) => (
              <div key={proj.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-400">{proj.difficulty}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded">Project</span>
                </div>
                <h3 className="text-base font-bold text-white">{proj.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{proj.description}</p>
                <div className="flex flex-wrap gap-1 pt-2">
                  {proj.technologies.map((tech, i) => (
                    <span key={i} className="text-[10px] bg-slate-950 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Free Resources */}
      {freeResources.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Free Learning Resources</h2>
          <div className="space-y-3">
            {freeResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm group-hover:text-brand-400">{res.title}</span>
                    {res.isOfficial && (
                      <span className="text-[10px] font-semibold bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded border border-brand-500/30">Official</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-1">{res.description}</p>
                </div>
                <span className="text-xs font-bold text-brand-400 ml-4 group-hover:translate-x-1 transition-transform">
                  Visit Resource ↗
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 8. Next Steps / Roadmaps & Guides Callout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {relatedRoadmaps.length > 0 && (
          <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-5 flex flex-col justify-between border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest">STRUCTURED CURRICULUM</span>
              <h3 className="text-2xl font-black text-white">{relatedRoadmaps[0].title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{relatedRoadmaps[0].description}</p>
              <div className="flex items-center space-x-3 text-xs text-slate-400 pt-2 font-mono">
                <span>⏱ Duration: {relatedRoadmaps[0].estimatedTime}</span>
                <span>•</span>
                <span>📌 {relatedRoadmaps[0].steps.length} Steps</span>
              </div>
            </div>

            <Link
              href={`/roadmaps/${relatedRoadmaps[0].slug}`}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-extrabold text-center transition-all shadow-glow"
            >
              Start Step-by-Step Roadmap →
            </Link>
          </div>
        )}

        {relatedGuides.length > 0 && (
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-white space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest">RECOMMENDED READING</span>
              <h3 className="text-2xl font-black text-white">{relatedGuides[0].title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{relatedGuides[0].summary}</p>
              <div className="text-xs text-slate-400 pt-2 font-medium">
                📖 Estimated Read Time: {relatedGuides[0].readTime}
              </div>
            </div>

            <Link
              href={`/guides/${relatedGuides[0].slug}`}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-brand-300 hover:bg-slate-700 text-xs font-extrabold text-center transition-all"
            >
              Read Editorial Guide →
            </Link>
          </div>
        )}
      </div>

      {/* 9. FAQs */}
      {career.faqs && career.faqs.length > 0 && (
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2>
          <div className="space-y-4 pt-2">
            {career.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                <h3 className="font-bold text-white text-sm">Q: {faq.question}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">A: {faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10. Related Careers in Category */}
      {relatedCareersList.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-xl font-bold text-white">Similar Roles in {career.category}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedCareersList.map((c) => (
              <Link
                key={c.id}
                href={`/careers/${c.slug}`}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all group"
              >
                <h4 className="font-bold text-white group-hover:text-brand-400 text-sm">{c.title}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{c.summary}</p>
                <div className="mt-3 text-[11px] font-bold text-slate-300 flex justify-between">
                  <span>{c.difficulty}</span>
                  <span className="text-brand-400 group-hover:underline">Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
