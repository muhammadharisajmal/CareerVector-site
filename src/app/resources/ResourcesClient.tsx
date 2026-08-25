'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Resource } from '@/types';
import { getSkillBySlug } from '@/data/knowledgeGraph';

interface ResourcesClientProps {
  resources: Resource[];
}

export function ResourcesClient({ resources }: ResourcesClientProps) {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const types = ['All', ...Array.from(new Set(resources.map((r) => r.type)))];

  const filteredResources = resources.filter((res) => {
    const matchesType = selectedType === 'All' || res.type === selectedType;
    const matchesQuery =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <div className="space-y-10 py-4">
      {/* Header */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
            100% FREE LEARNING DIRECTORY
          </span>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Verified Free Resources & Documentation
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Curated list of official developer documentation, free courses, practice platforms, interactive guides, and open-source learning resources.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-sm">
        {/* Resource Type Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                selectedType === t
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search free resources..."
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-950 text-white placeholder-slate-500"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Empty State */}
      {filteredResources.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-3xl border border-slate-800 text-slate-400">
          <p className="font-bold text-lg text-white">No resources found</p>
          <p className="text-xs text-slate-500 mt-1">Try selecting another type or clearing your search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((res) => {
            const relatedSkillObjects = res.skillSlugs.map((slug) => getSkillBySlug(slug)).filter(Boolean);

            return (
              <div
                key={res.id}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-200 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-400">{res.type}</span>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
                      Free
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-white leading-snug">
                    <Link href={`/resources/${res.slug}`} className="hover:text-brand-300 transition-colors">
                      {res.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {res.description}
                  </p>

                  <div className="text-[11px] font-mono text-slate-500">
                    Provider: <span className="text-slate-300 font-semibold">{res.provider}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  {relatedSkillObjects.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {relatedSkillObjects.map((sk) => sk && (
                        <Link
                          key={sk.id}
                          href={`/skills/${sk.slug}`}
                          className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-950 text-brand-300 hover:text-white border border-slate-800 transition-colors"
                        >
                          {sk.name}
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/resources/${res.slug}`}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all"
                    >
                      View Details →
                    </Link>

                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-extrabold transition-all shadow-sm"
                    >
                      Access ↗
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
