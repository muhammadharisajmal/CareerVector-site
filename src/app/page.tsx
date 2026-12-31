import { articles } from "@/data/articles";
import Link from 'next/link';
import { careers } from '@/data/careers';
import { skills } from '@/data/skills';
import { roadmaps } from '@/data/roadmaps';
import { guides } from '@/data/guides';
import { projects } from '@/data/projects';
import { resources } from '@/data/resources';
import { HeroMotionGraphic } from '@/components/home/HeroMotionGraphic';
import { siteConfig } from '@/config/site';

export default function HomePage() {
  const totalCareers = careers.length;
  const totalSkills = skills.length;
  const totalRoadmaps = roadmaps.length;
  const totalGuides = guides.length;
  const totalProjects = projects.length;
  const totalResources = resources.length;

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,

  };

  const featuredCareers = careers.slice(0, 6);

  // Categorize skills into clusters for a distinctive dark composition
  const techSkills = skills.filter((s) => s.category === 'Technical' || s.category === 'Data').slice(0, 6);
  const profSkills = skills.filter((s) => s.category === 'Product' || s.category === 'Design' || s.category === 'Management').slice(0, 6);

  const featuredGuide = guides[0];
  const secondaryGuides = guides.filter(g=>['how-to-learn-sql','how-to-learn-python'].includes(g.slug));
  const featuredProjects = projects.slice(0, 4);
  const featuredResources = resources.slice(0, 4);

  const discoveryDomains = [
    { title: 'Technology & Software', category: 'Software', icon: '⚡', desc: 'Web, mobile, software testing' },
    { title: 'Data & AI', category: 'Data & AI', icon: '📊', desc: 'Analytics, machine learning and AI' },
    { title: 'Design & UX', category: 'Design', icon: '🎨', desc: 'Product Design & User Experience' },
    { title: 'Product & Leadership', category: 'Product & Leadership', icon: '🎯', desc: 'Product Management & Agile Sprints' },
    { title: 'Cybersecurity & Defense', category: 'Security', icon: '🛡️', desc: 'SecOps, AppSec & Threat Defense' },
    { title: 'Cloud & Infrastructure', category: 'Cloud & Infrastructure', icon: '☁️', desc: 'AWS, DevOps & Systems Architecture' },
    { title: 'Digital Marketing & SEO', category: 'Marketing & Content', icon: '📈', desc: 'Growth, Content Strategy & Technical SEO' },
    { title: 'IT & Business Analysis', category: 'IT & Business', icon: '💼', desc: 'Requirements, IT Support & Systems' },
  ];

  return (
    <div className="flex flex-col gap-16">
      {/* Schema.org WebSite & Organization Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      {/* ================= SECTION 1: HERO ================= */}
      <section className="relative rounded-3xl bg-slate-900/90 text-white overflow-hidden p-8 sm:p-12 lg:p-16 border border-slate-800/80 shadow-2xl">
        {/* Hero Ambient Background Layer */}
        <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-600/25 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent-violet/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-ping" />
              <span>CAREER DISCOVERY PLATFORM</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              Find a tech career <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-sky-300 to-indigo-300">
                that fits you.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-xl font-normal leading-relaxed">
              Compare roles, find the skills you need and track your progress from your first lesson to a portfolio project.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/quiz"
                className="group inline-flex items-center justify-center space-x-2 px-7 py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-sm tracking-wide transition-all duration-200 transform hover:-translate-y-0.5 shadow-glow"
              >
                <span>Find my career</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              
              <Link
                href="/compare"
                className="inline-flex items-center justify-center px-7 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm border border-slate-700 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                Compare careers
              </Link>
            </div>

            {/* REAL DYNAMIC PLATFORM STATISTICS */}
            <div className="home-counts pt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 border-t border-slate-800 text-left">
              <Link href="/careers">
                <div className="text-2xl font-black text-white font-mono">{totalCareers}</div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">Careers</div>
              </Link>
              <Link href="/skills">
                <div className="text-2xl font-black text-white font-mono">{totalSkills}</div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">Skills</div>
              </Link>
              <Link href="/roadmaps">
                <div className="text-2xl font-black text-white font-mono">{totalRoadmaps}</div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">Roadmaps</div>
              </Link>
              <Link href="/guides">
                <div className="text-2xl font-black text-white font-mono">{totalGuides + articles.length}</div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">Guides & Articles</div>
              </Link>
              <Link href="/projects">
                <div className="text-2xl font-black text-white font-mono">{totalProjects}</div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">Projects</div>
              </Link>
              <Link href="/resources">
                <div className="text-2xl font-black text-white font-mono">{totalResources}</div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">Free Resources</div>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Motion Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroMotionGraphic />
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: CAREER DISCOVERY (NOT SURE WHERE TO START?) ================= */}
      <section className="space-y-6 reveal-on-scroll">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">NOT SURE WHERE TO START?</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Explore by Interest & Domain
            </h2>
          </div>
          <Link href="/careers" className="text-xs font-bold text-brand-400 hover:text-brand-300">
            Browse all categories →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {discoveryDomains.map((cat) => (
            <Link
              key={cat.title}
              href={`/careers?category=${encodeURIComponent(cat.category)}`}
              className="group p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-brand-500/50 hover:bg-slate-900 transition-all duration-200 space-y-3"
            >
              <div className="text-3xl">{cat.icon}</div>
              <div>
                <div className="font-bold text-base text-white group-hover:text-brand-400 transition-colors">{cat.title}</div>
                <div className="text-xs text-slate-400 mt-1 font-medium">{cat.desc}</div>
              </div>
              <div className="text-xs font-extrabold text-brand-400 group-hover:translate-x-1 transition-transform inline-block pt-2">
                Explore careers →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= SECTION 3: POPULAR CAREERS ================= */}
      <section className="space-y-8 reveal-on-scroll">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">POPULAR CAREERS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              Careers worth understanding.
            </h2>
            <p className="text-slate-400 text-base mt-2">
              See what people do in each role and what to learn first.
            </p>
          </div>

          <Link
            href="/careers"
            className="inline-flex items-center space-x-1.5 text-sm font-extrabold text-brand-400 hover:text-brand-300 group flex-shrink-0"
          >
            <span>View all {totalCareers} careers</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Career Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCareers.map((career) => (
            <Link
              key={career.id}
              href={`/careers/${career.slug}`}
              className="group relative p-7 rounded-3xl bg-slate-900/90 border border-slate-800/80 hover:border-brand-500/50 hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-slate-800 text-brand-300 border border-slate-700">
                    {career.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-slate-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-xl font-black text-white group-hover:text-brand-400 transition-colors">
                  {career.title}
                </h3>

                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                  {career.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {career.skillSlugs.slice(0, 3).map((slug) => (
                    <span key={slug} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700/60">
                      {slug.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 font-medium block text-[10px] uppercase">Level</span>
                  <span className="font-bold text-white text-sm">{career.difficulty}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 font-medium block text-[10px] uppercase">Core skills</span>
                  <span className="text-emerald-400 font-extrabold text-xs bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">{career.skillSlugs.length} skills</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= SECTION 4: EXPLORE SKILLS ================= */}
      <section className="space-y-8 reveal-on-scroll">
        <div className="border-b border-slate-800 pb-6">
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">EXPLORE SKILLS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
            What will you need to learn?
          </h2>
          <p className="text-slate-400 text-base mt-2">
            Explore {totalSkills} technical proficiencies, frameworks, and analytical tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-slate-900/90 text-white space-y-6 relative overflow-hidden shadow-xl border border-slate-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">CORE ENGINE</span>
                <h3 className="text-2xl font-black text-white mt-1">Technical & Data Stack</h3>
              </div>
              <span className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center font-bold text-sm border border-brand-500/30">
                01
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Languages, databases, frameworks, and infrastructure required to build modern systems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {techSkills.map((sk) => (
                <Link
                  key={sk.id}
                  href={`/skills/${sk.slug}`}
                  className="group p-4 rounded-2xl bg-slate-800/80 hover:bg-brand-600/90 border border-slate-700/80 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white group-hover:text-white">{sk.name}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-700 text-slate-300 group-hover:bg-brand-700 group-hover:text-white">
                      {sk.difficulty}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 group-hover:text-blue-100 mt-2 line-clamp-1">
                    {sk.description}
                  </span>
                </Link>
              ))}
            </div>

            <div className="pt-2 text-right">
              <Link href="/skills" className="text-xs font-bold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1">
                <span>Explore technical skills →</span>
              </Link>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/90 text-white space-y-6 relative overflow-hidden shadow-xl border border-slate-800">
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-brand-400 uppercase tracking-wider">STRATEGY & EXECUTION</span>
                <h3 className="text-2xl font-black text-white mt-1">Product, Design & Leadership</h3>
              </div>
              <span className="w-10 h-10 rounded-xl bg-slate-800 text-brand-300 flex items-center justify-center font-bold text-sm border border-slate-700">
                02
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Design thinking, user research, agile frameworks, and strategic leadership.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {profSkills.map((sk) => (
                <Link
                  key={sk.id}
                  href={`/skills/${sk.slug}`}
                  className="group p-4 rounded-2xl bg-slate-800/80 hover:bg-brand-600/90 border border-slate-700/80 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white group-hover:text-white">{sk.name}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-700 text-slate-300 group-hover:bg-brand-700 group-hover:text-white">
                      {sk.difficulty}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 group-hover:text-blue-100 mt-2 line-clamp-1">
                    {sk.description}
                  </span>
                </Link>
              ))}
            </div>

            <div className="pt-2 text-right">
              <Link href="/skills" className="text-xs font-bold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1">
                <span>Browse all {totalSkills} skills →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: FEATURED PROJECTS ================= */}
      <section className="space-y-8 reveal-on-scroll">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">PORTFOLIO BUILDER</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              Featured Project Ideas
            </h2>
            <p className="text-slate-400 text-base mt-2">
              Practice with {totalProjects} portfolio projects.
            </p>
          </div>

          <Link href="/projects" className="text-sm font-extrabold text-brand-400 hover:text-brand-300">
            View all {totalProjects} projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((proj) => (
            <div key={proj.id} className="p-7 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-300 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                    Difficulty: {proj.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  <Link href={`/projects/${proj.slug}`} className="hover:text-brand-300 transition-colors">
                    {proj.title}
                  </Link>
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{proj.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {proj.technologies.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
                <Link href={`/projects/${proj.slug}`} className="text-xs font-bold text-brand-400 hover:underline">
                  View project details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 6: FREE RESOURCES ================= */}
      <section className="space-y-8 reveal-on-scroll">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">FREE DIRECTORY</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              Verified Free Resources
            </h2>
            <p className="text-slate-400 text-base mt-2">
              Official docs, interactive courses, and tutorials ({totalResources}+ collections).
            </p>
          </div>

          <Link href="/resources" className="text-sm font-extrabold text-brand-400 hover:text-brand-300">
            View all {totalResources} resources →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredResources.map((res) => (
            <div key={res.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider">{res.type}</span>
                <h3 className="text-base font-bold text-white line-clamp-2">
                  <Link href={`/resources/${res.slug}`} className="hover:text-brand-300 transition-colors">
                    {res.title}
                  </Link>
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{res.description}</p>
              </div>
              <div className="flex items-center justify-between pt-2 text-xs">
                <Link href={`/resources/${res.slug}`} className="font-bold text-brand-400 hover:underline">
                  View Guide →
                </Link>
                <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white font-medium">
                  Access ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 7: EDITORIAL GUIDES ================= */}
      <section className="space-y-8 reveal-on-scroll">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">EDITORIAL INSIGHTS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              Learn with worked examples.
            </h2>
            <p className="text-slate-400 text-base mt-2">
              {totalGuides} guides and {articles.length} practical articles for choosing a path and preparing for interviews.
            </p>
          </div>

          <Link href="/guides" className="text-sm font-extrabold text-brand-400 hover:text-brand-300 flex-shrink-0">
            <span>All {totalGuides} guides →</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {featuredGuide && (
            <Link
              href={`/guides/${featuredGuide.slug}`}
              className="lg:col-span-7 group p-8 sm:p-10 rounded-3xl bg-slate-900 text-white space-y-6 flex flex-col justify-between shadow-xl hover:shadow-2xl border border-slate-800 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center space-x-3 text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
                    FEATURED EDITORIAL
                  </span>
                  <span className="text-slate-400">• {featuredGuide.readTime}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-brand-300 transition-colors leading-snug">
                  {featuredGuide.title}
                </h3>

                <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                  {featuredGuide.summary}
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Updated {featuredGuide.updatedAt || featuredGuide.publishedAt}</span>
                <span className="font-extrabold text-brand-400 group-hover:underline flex items-center gap-1">
                  Read Full Guide →
                </span>
              </div>
            </Link>
          )}

          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {secondaryGuides.map((guide) => (
              <Link
                key={guide.id}
                href={`/guides/${guide.slug}`}
                className="group p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all duration-200 flex flex-col justify-between h-full"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="px-2.5 py-0.5 rounded bg-slate-800 text-brand-300 border border-slate-700">{guide.category}</span>
                    <span className="text-slate-400">{guide.readTime}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors leading-snug">
                    {guide.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>{guide.publishedAt}</span>
                  <span className="text-brand-400 font-bold group-hover:underline">Read Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 8: FINAL CTA ================= */}
      <section className="relative rounded-3xl bg-slate-950 text-white overflow-hidden p-10 sm:p-16 border border-slate-800 shadow-2xl text-center space-y-6 reveal-on-scroll">
        <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
            START YOUR DISCOVERY
          </span>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Your next career move starts here.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Explore {totalCareers} tech roles, master {totalSkills} essential skills, and follow {totalRoadmaps} structured roadmaps.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/careers"
              className="px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-sm tracking-wide transition-all transform hover:-translate-y-0.5 shadow-glow"
            >
              Explore Careers
            </Link>
            <Link
              href="/roadmaps"
              className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-100 font-bold text-sm border border-slate-700 transition-all transform hover:-translate-y-0.5"
            >
              Browse Roadmaps
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
