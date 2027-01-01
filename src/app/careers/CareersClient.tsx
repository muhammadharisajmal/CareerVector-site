'use client';

import { domains } from '@/data/domains';
import { useState, useEffect } from 'react';
import {DomainIcon} from "@/components/common/DomainIcon";
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Career } from '@/types';

interface CareersClientProps {
  careers: Career[];
}

export function CareersClient({ careers }: CareersClientProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const cat = searchParams.get('category');
    setSelectedCategory(cat || 'All');
  }, [searchParams]);

  const categories = ['All', ...Array.from(new Set(careers.map((c) => domains[c.slug])))];

  const filteredCareers = careers.filter((career) => {
    const matchesCategory = selectedCategory === 'All' || domains[career.slug] === selectedCategory;
    const matchesQuery =
      career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      domains[career.slug].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-10 py-4">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
            EXPLORE TAXONOMY
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Tech & Business Careers
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Filter by interest or search for a role to see its skills and learning path.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-sm">
        {/* Category Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Local Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter careers..."
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-950 text-white placeholder-slate-500"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Careers Cards Grid */}
      {filteredCareers.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-3xl border border-slate-800 text-slate-400">
          <p className="font-bold text-lg text-white">No matching careers found</p>
          <p className="text-xs text-slate-500 mt-1">Try selecting another category or clearing your search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career) => (
            <Link
              key={career.id}
              data-role-card href={`/careers/${career.slug}`}
              className="group p-7 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <DomainIcon name={domains[career.slug]}/><span className="ml-3 mr-auto text-xs font-semibold text-slate-300">
                    {domains[career.slug]}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-slate-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                <h2 className="text-xl font-black text-white group-hover:text-brand-400 transition-colors">
                  {career.title}
                </h2>

                <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                  {career.summary}
                </p>

                {/* Skill Pills preview */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {career.skillSlugs.slice(0, 3).map((slug) => (
                    <span key={slug} className="skill-tag text-xs font-semibold px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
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
      )}
    </div>
  );
}

