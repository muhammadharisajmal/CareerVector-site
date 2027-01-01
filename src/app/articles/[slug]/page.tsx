import {lessonDetails} from "@/config/editorial";
import {LessonAd} from "@/components/Preferences";
import {ReadingLinks} from '@/components/ReadingLinks';
import {CheckAnswer,ProgressLine} from '@/components/Reader';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { articles } from '@/data/articles';
import {
  getArticleBySlug,
  getSkillBySlug,
  getCareerBySlug,
  getRelatedArticles
} from '@/data/knowledgeGraph';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const article = getArticleBySlug((await params).slug);
  if (!article) return { title: 'Article Not Found' };

  const image = getAbsoluteUrl(`/share/articles/${article.slug}`);
  const canonicalUrl = getAbsoluteUrl(`/articles/${article.slug}`);

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      images:[{url:image,width:1200,height:630,alt:article.title}],
      modifiedTime:article.updatedAt,
      title: article.title,
      description: article.summary,
      url: canonicalUrl,
      type: 'article',
      section:article.category,
      publishedTime: article.publishedAt,
    },
    twitter: {
      images:[image],
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
    }
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const article = getArticleBySlug((await params).slug);

  if (!article) {
    notFound();
  }

  const relatedCareers = article.relatedCareerSlugs
    ? article.relatedCareerSlugs.map((slug) => getCareerBySlug(slug)).filter(Boolean)
    : [];

  const relatedSkills = article.relatedSkillSlugs
    ? article.relatedSkillSlugs.map((slug) => getSkillBySlug(slug)).filter(Boolean)
    : [];

  const otherRelatedArticles = getRelatedArticles(article, 3);

  const authorName = 'CareerVector';
  const authorRole = 'How we create lessons →';

  const image = getAbsoluteUrl(`/share/articles/${article.slug}`);
  const canonicalUrl = getAbsoluteUrl(`/articles/${article.slug}`);

  // Schema.org Article JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    ...lessonDetails(article,canonicalUrl),
    image:[image],
    inLanguage:'en',
    url:canonicalUrl,
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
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

  // Schema.org BreadcrumbList JSON-LD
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
        name: 'Articles',
        item: getAbsoluteUrl('/articles'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  // FAQ Schema ONLY if visible FAQs exist
  const faqJsonLd = (article.faqs && article.faqs.length > 0) ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  const breadcrumbItems = [
    { label: 'Articles', href: '/articles' },
    { label: article.category, href: `/articles?category=${encodeURIComponent(article.category)}` },
    { label: article.title },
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
          <span className="px-3.5 py-1 rounded-full bg-brand-900/60 text-brand-300 border border-brand-700/50 uppercase tracking-wider">{article.category}</span>
          <span>•</span>
          <span>⏱ {article.readTime}</span>
          <span>•</span>
          <span>Updated {article.updatedAt || article.publishedAt}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight text-balance">
          {article.title}
        </h1>

        <div className="flex items-center space-x-3 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <div className="w-8 h-8 rounded-full bg-blue-600/30 border border-blue-500/40 text-blue-300 flex items-center justify-center font-bold">
            ART
          </div>
          <div>
            <span className="font-bold text-white block">{authorName}</span>
            <span className="text-[11px] text-slate-400"><Link href="/about" className="underline">{authorRole}</Link></span>
          </div>
        </div>

        {/* Lead Executive Summary Callout */}
        <div className="p-6 rounded-2xl bg-slate-900 border-l-4 border-blue-500 text-slate-200 text-base sm:text-lg font-medium leading-relaxed shadow-lg">
          <span className="block text-sky-300 font-semibold text-xs tracking-widest uppercase mb-2">Question to keep in mind</span>
          <a href="#practice" className="hover:underline">{article.checkpoint.question} <span aria-hidden="true" className="text-sky-300">↓</span></a>
        </div>
      </div>

      {/* Table of Contents */}
      {article.sections && article.sections.length > 0 && (
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest block">ON THIS PAGE</span>
          <ul className="reader-index text-sm font-medium text-slate-300">
            {article.sections.map((sec, idx) => (
              <li key={idx}>
                <a href={`#section-${idx}`} className="hover:text-blue-300 transition-colors">
                  {idx + 1}. {sec.heading}
                </a>
              </li>
            ))}
            {article.faqs && article.faqs.length > 0 && (
              <li>
                <a href="#section-faqs" className="hover:text-blue-300 transition-colors">
                  {article.sections.length + 1}. A closer look
                </a>
              </li>
            )}
            <li><a href="#practice">Check your understanding ↓</a></li>
          </ul>
        </div>
      )}


      <div data-reading className="reader-body bg-slate-900 p-5 sm:p-10 rounded-3xl border border-slate-800 shadow-xl space-y-10">
        {article.sections.map((sec, idx) => (
          <article key={idx} id={`section-${idx}`} className="space-y-4 scroll-mt-20">
            <h2 className="text-2xl font-black text-white tracking-tight pb-2 border-b border-slate-800">
              {sec.heading}
            </h2>
            <div className="text-base text-slate-300 leading-relaxed font-normal whitespace-pre-line space-y-4">
              {sec.body}
            </div>
            {sec.subsections && sec.subsections.length > 0 && (
              <div className="mt-6 space-y-6 pl-4 border-l-2 border-slate-800">
                {sec.subsections.map((sub, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-100">{sub.heading}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{sub.body}</p>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <div id="section-faqs" className="pt-8 border-t border-slate-800 space-y-6 scroll-mt-20">
            <h2 className="text-2xl font-black text-white tracking-tight">
              A closer look
            </h2>
            <div className="space-y-4">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-850 border border-slate-800 space-y-2">
                  <h3 className="text-base font-bold text-white">{faq.question}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <LessonAd kind="articles" key={"ad-"+article.slug}/>
      <CheckAnswer key={article.slug} item={article.checkpoint}/>
      <ReadingLinks item={article} kind="articles"/>
      {relatedSkills.length > 0 && (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white">Related skills</h3>
          <div className="flex flex-wrap gap-2">
            {relatedSkills.map((sk) => sk && (
              <Link
                key={sk.id}
                href={`/skills/${sk.slug}`}
                className="px-3 py-1 rounded-xl bg-slate-800 text-blue-300 hover:bg-blue-600 hover:text-white border border-slate-700 text-xs font-semibold transition-colors"
              >
                {sk.name} →
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related Careers */}
      {relatedCareers.length > 0 && (
        <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-5 border border-slate-800 shadow-xl">
          <div>
            <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest block">
              CAREER ANALYSIS & PATHWAYS
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              Explore Related Tech Careers
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedCareers.map((c) => c && (
              <Link
                key={c.id}
                href={`/careers/${c.slug}`}
                className="group p-4 rounded-2xl bg-slate-800/80 hover:bg-blue-600/90 border border-slate-700/80 transition-all duration-200 flex justify-between items-center"
              >
                <div>
                  <h4 className="font-bold text-white text-sm">{c.title}</h4>
                  <span className="text-[11px] text-slate-400 group-hover:text-blue-100">{c.difficulty}</span>
                </div>
                <span className="text-blue-300 group-hover:text-white font-extrabold text-xs">View Career →</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related Articles */}
      {otherRelatedArticles.length > 0 && (
        <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">Related articles</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherRelatedArticles.map((relArt) => (
              <Link
                key={relArt.id}
                href={`/articles/${relArt.slug}`}
                className="p-4 rounded-2xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all space-y-2 block"
              >
                <span className="text-[10px] font-bold text-blue-400 uppercase">{relArt.category}</span>
                <h4 className="text-xs font-bold text-white line-clamp-2 leading-snug">{relArt.title}</h4>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
