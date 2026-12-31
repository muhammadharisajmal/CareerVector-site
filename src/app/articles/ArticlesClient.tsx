'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Article } from '@/types';

interface ArticlesClientProps {
  articles: Article[];
}

export function ArticlesClient({ articles }: ArticlesClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category)))];

  useEffect(()=>{
   function sync(){const filter=new URLSearchParams(location.search).get('category');setSelectedCategory(filter&&articles.some(row=>row.category===filter)?filter:'All')}
   sync();window.addEventListener('popstate',sync);return ()=>window.removeEventListener('popstate',sync);
  },[articles]);
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesQuery =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.slug.replaceAll("-", " ").includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const featuredArticle = filteredArticles.length > 0 ? filteredArticles[0] : null;
  const secondaryArticles = filteredArticles.length > 0 ? filteredArticles.slice(1) : [];

  return (
    <div className="space-y-10 py-4">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            CAREER PRACTICE
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Career articles
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Try a short exercise to compare jobs, build your portfolio or rehearse an interview.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-sm">
        {/* Category Pills */}
        <div className="flex items-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              aria-pressed={cat===selectedCategory} onClick={() => {setSelectedCategory(cat);window.history.pushState(null,'',location.pathname+(cat==='All'?'':'?category='+encodeURIComponent(cat)))}}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-glow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search articles" placeholder="Search articles..."
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-950 text-white placeholder-slate-500"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Empty State */}
      <div className="flex gap-3 flex-wrap justify-between text-sm text-slate-300">
        <span aria-live="polite">{filteredArticles.length} of {articles.length} articles</span>
        {(selectedCategory!=='All'||searchQuery)&&<button type="button" className="text-sky-300 underline" onClick={()=>{setSearchQuery('');setSelectedCategory('All');window.history.pushState(null,'',location.pathname)}}>Clear filters</button>}
      </div>
      {filteredArticles.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-3xl border border-slate-800 text-slate-400">
          <p className="font-bold text-lg text-white">No articles found</p>
          <p className="text-xs text-slate-500 mt-1">Try selecting another category or resetting your search query.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Featured Hero Article */}
          {featuredArticle && (
            <Link
              href={`/articles/${featuredArticle.slug}`}
              className="group relative p-8 sm:p-12 rounded-3xl bg-slate-900 text-white space-y-6 flex flex-col justify-between shadow-2xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-4 max-w-4xl">
                <div className="flex items-center space-x-3 text-xs font-bold">
                  <span className="px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {featuredArticle.category}
                  </span>
                  <span className="text-slate-400">• {featuredArticle.readTime}</span>
                  <span className="text-slate-400">• Updated {featuredArticle.updatedAt || featuredArticle.publishedAt}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white group-hover:text-blue-300 transition-colors leading-tight">
                  {featuredArticle.title}
                </h2>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed line-clamp-3">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400 font-medium">Read time: {featuredArticle.readTime}</span>
                <span className="text-blue-400 group-hover:underline flex items-center gap-1">
                  Read Article →
                </span>
              </div>
            </Link>
          )}

          {/* Secondary Articles Grid */}
          {secondaryArticles.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold text-white">More career articles ({filteredArticles.length})</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {secondaryArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`/articles/${article.slug}`}
                    className="group p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                        <span className="px-3 py-1 rounded-full bg-slate-800 text-blue-300 border border-slate-700">{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="text-xl font-black text-white group-hover:text-blue-400 transition-colors leading-snug line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                      <span>Updated {article.updatedAt || article.publishedAt}</span>
                      <span className="font-bold text-blue-400 group-hover:underline">Read Article →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
