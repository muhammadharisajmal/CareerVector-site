'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ProjectIdea } from '@/types';
import { getSkillBySlug } from '@/data/knowledgeGraph';

interface ProjectsClientProps {
  projects: ProjectIdea[];
}

export function ProjectsClient({ projects }: ProjectsClientProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredProjects = projects.filter((proj) => {
    const matchesDifficulty = selectedDifficulty === 'All' || proj.difficulty === selectedDifficulty;
    const matchesQuery =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDifficulty && matchesQuery;
  });

  return (
    <div className="space-y-10 py-4">
      {/* Header */}
      <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute inset-0 bg-dark-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">
            PORTFOLIO BUILDER
          </span>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Job-Ready Project Ideas & Blueprints
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Stop tutorial hell by building practical projects. Every project idea includes required features, skills practiced, and key learning outcomes.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-sm">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 mr-2">Level:</span>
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
            placeholder="Search projects by tech or title..."
            className="w-full pl-9 pr-4 py-2 text-xs font-semibold rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-950 text-white placeholder-slate-500"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-3xl border border-slate-800 text-slate-400">
          <p className="font-bold text-lg text-white">No projects found</p>
          <p className="text-xs text-slate-500 mt-1">Try broadening your search term or level filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => {
            const skillObjects = proj.skillsPracticed.map((slug) => getSkillBySlug(slug)).filter(Boolean);

            return (
              <div
                key={proj.id}
                className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 hover:shadow-glow transition-all duration-200 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-800 text-brand-300 border border-slate-700">
                      Difficulty: {proj.difficulty}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white leading-tight">
                    <Link href={`/projects/${proj.slug}`} className="hover:text-brand-300 transition-colors">
                      {proj.title}
                    </Link>
                  </h2>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Requirements */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Key Requirements:</span>
                    <ul className="space-y-1">
                      {proj.requirements.map((req, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2">
                          <span className="text-brand-400 font-bold">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {skillObjects.map((sk) => sk && (
                      <Link
                        key={sk.id}
                        href={`/skills/${sk.slug}`}
                        className="text-[10px] font-bold px-2.5 py-1 rounded bg-slate-950 text-slate-300 hover:text-white border border-slate-800"
                      >
                        {sk.name}
                      </Link>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-extrabold transition-all shadow-sm"
                    >
                      View Blueprint →
                    </Link>

                    {proj.careerSlugs && proj.careerSlugs.length > 0 ? (
                      <Link
                        href={`/careers/${proj.careerSlugs[0]}`}
                        className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all border border-slate-700"
                      >
                        Connected Role
                      </Link>
                    ) : (
                      <Link
                        href="/careers"
                        className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all border border-slate-700"
                      >
                        Browse Careers
                      </Link>
                    )}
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
