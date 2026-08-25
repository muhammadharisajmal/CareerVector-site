'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Roadmap } from '@/types';

interface RoadmapsClientProps {
  roadmaps: Roadmap[];
}

export function RoadmapsClient({ roadmaps }: RoadmapsClientProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredRoadmaps = roadmaps.filter((roadmap) => {
    const matchesDifficulty = selectedDifficulty === 'All' || roadmap.difficulty === selectedDifficulty;
    const matchesQuery =
      roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roadmap.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roadmap.targetCareerSlug.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesQuery;
  });

  return (
    <div className="space-y-10 py-4">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
            CURRICULUM PATHWAYS
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Career Roadmaps
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Follow structured, step-by-step pathways designed to take you from beginner fundamentals to job-ready professional.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-sm">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 mr-2">Filter Level:</span>
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                selectedDifficulty === diff
                  ? 'bg-brand-600 text-white shadow-glow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roadmaps..."
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-950 text-white placeholder-slate-500"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Roadmaps Grid */}
      {filteredRoadmaps.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-3xl border border-slate-800 text-slate-400">
          <p className="font-bold text-lg text-white">No roadmaps found</p>
          <p className="text-xs text-slate-500 mt-1">Try another search term or reset filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredRoadmaps.map((roadmap) => (
            <Link
              key={roadmap.id}
              href={`/roadmaps/${roadmap.slug}`}
              className="group relative p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-300 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                    ⏱ Estimated: {roadmap.estimatedTime}
                  </span>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {roadmap.steps.length} Progression Steps
                  </span>
                </div>

                <h2 className="text-2xl font-black text-white group-hover:text-brand-400 transition-colors">
                  {roadmap.title}
                </h2>

                <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                  {roadmap.description}
                </p>

                {/* Steps preview list */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Curriculum Highlights</span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {roadmap.steps.slice(0, 4).map((step) => (
                      <div key={step.stepNumber} className="flex items-center space-x-2 text-slate-300">
                        <span className="w-5 h-5 rounded-full bg-slate-800 text-brand-300 border border-slate-700 font-mono font-bold text-[10px] flex items-center justify-center flex-shrink-0">
                          {step.stepNumber}
                        </span>
                        <span className="truncate font-semibold">{step.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400 font-medium capitalize">Target: {roadmap.targetCareerSlug.replace('-', ' ')}</span>
                <span className="text-brand-400 group-hover:underline flex items-center gap-1">
                  Start Step-by-Step Roadmap →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
