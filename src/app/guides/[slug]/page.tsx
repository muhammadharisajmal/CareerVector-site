import {lessonDetails} from "@/config/editorial";
import {LessonAd} from "@/components/Preferences";
import {ReadingLinks} from '@/components/ReadingLinks';
import {CheckAnswer,ProgressLine,Example} from '@/components/Reader';
import {LabVisual} from '@/components/LabVisual';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { guides } from '@/data/guides';
import {
  getGuideBySlug,
  getCareersForSkill,
  getSkillBySlug,
  getCareerBySlug
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const guide = getGuideBySlug((await params).slug);
  if (!guide) return { title: 'Guide Not Found' };

  const image = getAbsoluteUrl(`/share/guides/${guide.slug}`);
  const canonicalUrl = getAbsoluteUrl(`/guides/${guide.slug}`);

  return {
    title: guide.title,
    description: guide.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      images:[{url:image,width:1200,height:630,alt:guide.title}],
      modifiedTime:guide.updatedAt,
      title: guide.title,
      description: guide.summary,
      url: canonicalUrl,
      type: 'article',
      section:guide.category,
      publishedTime: guide.publishedAt,
    },
    twitter: {
      images:[image],
      card: 'summary_large_image',
      title: guide.title,
      description: guide.summary,
    }
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const guide = getGuideBySlug((await params).slug);

  if (!guide) {
    notFound();
  }

  const relatedCareers = guide.relatedCareerSlugs
    ? guide.relatedCareerSlugs.map((slug) => getCareerBySlug(slug)).filter(Boolean)
    : [];

  const relatedSkills = guide.relatedSkillSlugs
    ? guide.relatedSkillSlugs.map((slug) => getSkillBySlug(slug)).filter(Boolean)
    : [];

  const authorName = 'CareerVector';
  const authorRole = 'How we create lessons →';

  const image = getAbsoluteUrl(`/share/guides/${guide.slug}`);
  const canonicalUrl = getAbsoluteUrl(`/guides/${guide.slug}`);

  // Schema.org Article JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    ...lessonDetails(guide,canonicalUrl),
    image:[image],
    inLanguage:'en',
    url:canonicalUrl,
    headline: guide.title,
    description: guide.summary,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt || guide.publishedAt,
    author: {
      '@type': 'Organization',
      name: authorName,
      url:getAbsoluteUrl('/about'),
    },
    publisher: {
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
        name: 'Guides',
        item: getAbsoluteUrl('/guides'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: canonicalUrl,
      },
    ],
  };

  // FAQ Schema ONLY if visible FAQs exist
  const faqJsonLd = (guide.faqs && guide.faqs.length > 0) ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: guide.category, href: `/guides?category=${encodeURIComponent(guide.category)}` },
    { label: guide.title },
  ];

  return (
    <div className="cv-reader max-w-4xl mx-auto space-y-7 py-3"><ProgressLine/>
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

      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Editorial Article Header */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
          <span className="px-3.5 py-1 rounded-full bg-slate-800 text-brand-300 border border-slate-700">{guide.category}</span>
          <span>•</span>
          <span>⏱ {guide.readTime}</span>
          <span>•</span>
          <span>Updated {guide.updatedAt || guide.publishedAt}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight text-balance">
          {guide.title}
        </h1>

        <div className="flex items-center space-x-3 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <div className="w-8 h-8 rounded-full bg-brand-600/30 border border-brand-500/40 text-brand-300 flex items-center justify-center font-bold">
            CV
          </div>
          <div>
            <span className="font-bold text-white block">{authorName}</span>
            <span className="text-[11px] text-slate-400"><Link href="/about" className="underline">{authorRole}</Link></span>
          </div>
        </div>

        {/* Lead Summary Callout */}
        <div className="p-6 rounded-2xl bg-slate-900 border-l-4 border-brand-500 text-slate-200 text-base sm:text-lg font-medium leading-relaxed shadow-lg">
          <span className="block text-sky-300 font-semibold text-xs tracking-widest uppercase mb-2">Question to keep in mind</span>
          <a href="#practice" className="hover:underline">{guide.checkpoint.question} <span aria-hidden="true" className="text-sky-300">↓</span></a>
        </div>
      </div>

      {/* Table of Contents */}
      {guide.sections.length > 0 && (
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest block">ON THIS PAGE</span>
          <ul className="reader-index text-sm font-medium text-slate-300">
            {guide.sections.map((sec, idx) => (
              <li key={idx}>
                <a href={`#section-${idx}`} className="hover:text-brand-300 transition-colors">
                  {idx + 1}. {sec.heading}
                </a>
              </li>
            ))}
            <li><a href="#practice">Check your understanding ↓</a></li>
          </ul>
        </div>
      )}

      {/* Article Content Sections */}
      <div data-reading className="reader-body bg-slate-900 p-5 sm:p-10 rounded-3xl border border-slate-800 shadow-xl space-y-10">
        {guide.sections.map((sec, idx) => (
          <article key={idx} id={`section-${idx}`} className="space-y-4 scroll-mt-20">
            <h2 className="text-2xl font-black text-white tracking-tight pb-2 border-b border-slate-800">
              {sec.heading}
            </h2>
            {sec.heading.includes(' example') && sec.body.includes('\n') ? <><Example text={sec.body}/>{!guide.sections.slice(idx+1).some(s=>s.heading.startsWith("SQL example"))&&<LabVisual slug={guide.slug}/>}</> : <p className="text-slate-300 whitespace-pre-line">{sec.body}</p>}
          </article>
        ))}
      </div>


      {!!guide.faqs?.length&&<section className="cv-panel space-y-4"><h2 className="font-bold text-xl">A closer look</h2>{guide.faqs.map(f=><details open key={f.question}><summary className="cursor-pointer text-sky-300">{f.question}</summary><p className="mt-2">{f.answer}</p></details>)}</section>}
      <LessonAd kind="guides" key={"ad-"+guide.slug}/>
      <CheckAnswer key={guide.slug} item={guide.checkpoint}/>
      <ReadingLinks item={guide} kind="guides"/>
      {relatedSkills.length > 0 && (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white">Related skills</h3>
          <div className="flex flex-wrap gap-2">
            {relatedSkills.map((sk) => sk && (
              <Link
                key={sk.id}
                href={`/skills/${sk.slug}`}
                className="px-3 py-1 rounded-xl bg-slate-800 text-brand-300 hover:bg-brand-600 hover:text-white border border-slate-700 text-xs font-semibold transition-colors"
              >
                {sk.name} →
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related Careers Callout */}
      {relatedCareers.length > 0 && (
        <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-5 border border-slate-800 shadow-xl">
          <div>
            <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest block">
              APPLY THIS KNOWLEDGE
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              Explore Related Careers
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedCareers.map((c) => c && (
              <Link
                key={c.id}
                href={`/careers/${c.slug}`}
                className="group p-4 rounded-2xl bg-slate-800/80 hover:bg-brand-600/90 border border-slate-700/80 transition-all duration-200 flex justify-between items-center"
              >
                <div>
                  <h4 className="font-bold text-white text-sm">{c.title}</h4>
                  <span className="text-[11px] text-slate-400 group-hover:text-blue-100">{c.difficulty}</span>
                </div>
                <span className="text-brand-300 group-hover:text-white font-extrabold text-xs">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
