'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Skill } from '@/types';

interface SkillsClientProps {
  skills: Skill[];
}

export function SkillsClient({ skills }: SkillsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(skills.map((s) => s.category)))];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || skill.difficulty === selectedDifficulty;
    const matchesQuery =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesQuery;
  });

  return (
    <div className="space-y-10 py-4">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
            COMPETENCY INDEX
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Skill Taxonomy
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Discover essential tools, programming languages, methodologies, and frameworks powering top tech roles.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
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

        <div className="flex items-center space-x-3">
          {/* Difficulty Dropdown */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-800 bg-slate-950 text-slate-300 focus:outline-none"
          >
            {difficulties.map((diff) => (
              <option key={diff} value={diff}>
                Level: {diff}
              </option>
            ))}
          </select>

          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills..."
              className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-950 text-white placeholder-slate-500"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-3xl border border-slate-800 text-slate-400">
          <p className="font-bold text-lg text-white">No matching skills found</p>
          <p className="text-xs text-slate-500 mt-1">Try broadening your category or search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <Link
              key={skill.id}
              href={`/skills/${skill.slug}`}
              className="group p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold text-brand-300 px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700">
                    {skill.category}
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {skill.difficulty}
                  </span>
                </div>

                <h2 className="text-xl font-black text-white group-hover:text-brand-400 transition-colors mt-2">
                  {skill.name}
                </h2>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 font-semibold flex items-center justify-between">
                <span className="text-slate-400 font-medium">
                  {skill.relatedCareerSlugs?.length || 0} Connected Careers
                </span>
                <span className="text-brand-400 group-hover:underline font-bold">Skill details →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

