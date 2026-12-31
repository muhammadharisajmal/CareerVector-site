'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { careers } from '@/data/careers';
import { skills } from '@/data/skills';
import { roadmaps } from '@/data/roadmaps';
import { guides } from '@/data/guides';
import { articles } from '@/data/articleIndex';
import { resources } from '@/data/resources';
import { projects } from '@/data/projects';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchTab = 'All' | 'Careers' | 'Skills' | 'Roadmaps' | 'Guides' | 'Articles' | 'Resources' | 'Projects';

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchingCareers = (activeTab === 'All' || activeTab === 'Careers')
    ? (trimmed
        ? careers.filter(
            (c) =>
              c.title.toLowerCase().includes(trimmed) ||
              c.category.toLowerCase().includes(trimmed) ||
              c.summary.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : careers.slice(0, 2))
    : [];

  const matchingSkills = (activeTab === 'All' || activeTab === 'Skills')
    ? (trimmed
        ? skills.filter(
            (s) =>
              s.name.toLowerCase().includes(trimmed) ||
              s.category.toLowerCase().includes(trimmed) ||
              s.description.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : skills.slice(0, 2))
    : [];

  const matchingRoadmaps = (activeTab === 'All' || activeTab === 'Roadmaps')
    ? (trimmed
        ? roadmaps.filter(
            (r) =>
              r.title.toLowerCase().includes(trimmed) ||
              r.description.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : roadmaps.slice(0, 2))
    : [];

  const matchingGuides = (activeTab === 'All' || activeTab === 'Guides')
    ? (trimmed
        ? guides.filter(
            (g) =>
              g.title.toLowerCase().includes(trimmed) ||
              g.category.toLowerCase().includes(trimmed) ||
              g.summary.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : guides.slice(0, 2))
    : [];

  const matchingArticles = (activeTab === 'All' || activeTab === 'Articles')
    ? (trimmed
        ? articles.filter(
            (a) =>
              a.title.toLowerCase().includes(trimmed) ||
              a.category.toLowerCase().includes(trimmed) ||
              a.summary.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : articles.slice(0, 2))
    : [];

  const matchingResources = (activeTab === 'All' || activeTab === 'Resources')
    ? (trimmed
        ? resources.filter(
            (res) =>
              res.title.toLowerCase().includes(trimmed) ||
              res.provider.toLowerCase().includes(trimmed) ||
              res.description.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : resources.slice(0, 2))
    : [];

  const matchingProjects = (activeTab === 'All' || activeTab === 'Projects')
    ? (trimmed
        ? projects.filter(
            (p) =>
              p.title.toLowerCase().includes(trimmed) ||
              p.description.toLowerCase().includes(trimmed)
          ).slice(0, 3)
        : projects.slice(0, 2))
    : [];

  const totalResults =
    matchingCareers.length +
    matchingSkills.length +
    matchingRoadmaps.length +
    matchingGuides.length +
    matchingArticles.length +
    matchingResources.length +
    matchingProjects.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-ink-950/80 backdrop-blur-md transition-opacity">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden flex flex-col max-h-[80vh] z-10 animate-fade-up">
        {/* Search Bar Header */}
        <div className="p-4 border-b border-slate-800 flex items-center space-x-3 bg-slate-950/60">
          <svg className="w-5 h-5 text-brand-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search careers, skills, roadmaps, guides, articles, resources, projects..."
            className="w-full bg-transparent text-white placeholder-slate-500 font-medium text-base focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800"
            >
              Clear
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold text-slate-400 bg-slate-800 border border-slate-700 rounded">
            ESC
          </kbd>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-1 px-4 py-2 bg-slate-950/40 border-b border-slate-800/80 overflow-x-auto">
          {(['All', 'Careers', 'Skills', 'Roadmaps', 'Guides', 'Articles', 'Resources', 'Projects'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Results Container */}
        <div className="overflow-y-auto p-4 space-y-6">
          {totalResults === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p className="font-semibold text-base">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-slate-500 mt-1">Try searching for terms like &ldquo;Frontend&rdquo;, &ldquo;Python&rdquo;, &ldquo;SRE vs DevOps&rdquo;, or &ldquo;Salary&rdquo;.</p>
            </div>
          ) : (
            <>
              {/* Careers */}
              {matchingCareers.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span>Careers</span>
                    <span className="text-[10px] bg-slate-800 text-brand-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingCareers.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingCareers.map((c) => (
                      <Link
                        key={c.id}
                        href={`/careers/${c.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/50 hover:bg-brand-900/30 border border-slate-800/60 hover:border-brand-500/50 transition-all"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-white group-hover:text-brand-300 text-sm">{c.title}</span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">{c.category}</span>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{c.summary}</p>
                        </div>
                        <span className="text-xs font-bold text-brand-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg flex-shrink-0 ml-3">
                          {c.difficulty}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {matchingSkills.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span>Skills</span>
                    <span className="text-[10px] bg-slate-800 text-brand-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingSkills.length}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchingSkills.map((s) => (
                      <Link
                        key={s.id}
                        href={`/skills/${s.slug}`}
                        onClick={onClose}
                        className="group p-3 rounded-2xl bg-slate-950/50 hover:bg-brand-900/30 border border-slate-800/60 hover:border-brand-500/50 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white group-hover:text-brand-300 text-sm">{s.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">{s.category}</span>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-1 mt-1">{s.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Roadmaps */}
              {matchingRoadmaps.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span>Roadmaps</span>
                    <span className="text-[10px] bg-slate-800 text-brand-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingRoadmaps.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingRoadmaps.map((r) => (
                      <Link
                        key={r.id}
                        href={`/roadmaps/${r.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/50 hover:bg-brand-900/30 border border-slate-800/60 hover:border-brand-500/50 transition-all"
                      >
                        <div>
                          <span className="font-bold text-white group-hover:text-brand-300 text-sm">{r.title}</span>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{r.description}</p>
                        </div>
                        <span className="text-xs font-semibold text-brand-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg flex-shrink-0 ml-3">
                          {r.estimatedTime}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Guides */}
              {matchingGuides.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><span className="text-[10px] bg-brand-600/30 text-brand-300 border border-brand-500/40 px-1.5 py-0.5 rounded font-extrabold">GUIDE</span> Practical Guides</span>
                    <span className="text-[10px] bg-slate-800 text-brand-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingGuides.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingGuides.map((g) => (
                      <Link
                        key={g.id}
                        href={`/guides/${g.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/50 hover:bg-brand-900/30 border border-slate-800/60 hover:border-brand-500/50 transition-all"
                      >
                        <div>
                          <span className="font-bold text-white group-hover:text-brand-300 text-sm">{g.title}</span>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{g.summary}</p>
                        </div>
                        <span className="text-xs text-slate-400 flex-shrink-0 ml-3 font-medium">
                          {g.readTime}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Articles */}
              {matchingArticles.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><span className="text-[10px] bg-blue-600/30 text-blue-300 border border-blue-500/40 px-1.5 py-0.5 rounded font-extrabold">ARTICLE</span> Career exercises</span>
                    <span className="text-[10px] bg-slate-800 text-blue-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingArticles.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingArticles.map((a) => (
                      <Link
                        key={a.id}
                        href={`/articles/${a.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/50 hover:bg-blue-900/30 border border-slate-800/60 hover:border-blue-500/50 transition-all"
                      >
                        <div>
                          <span className="font-bold text-white group-hover:text-blue-300 text-sm">{a.title}</span>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{a.summary}</p>
                        </div>
                        <span className="text-xs text-slate-400 flex-shrink-0 ml-3 font-medium">
                          {a.readTime}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Resources */}
              {matchingResources.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span>Free Resources</span>
                    <span className="text-[10px] bg-slate-800 text-brand-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingResources.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingResources.map((res) => (
                      <Link
                        key={res.id}
                        href={`/resources/${res.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/50 hover:bg-brand-900/30 border border-slate-800/60 hover:border-brand-500/50 transition-all"
                      >
                        <div>
                          <span className="font-bold text-white group-hover:text-brand-300 text-sm">{res.title}</span>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{res.description}</p>
                        </div>
                        <span className="text-xs text-brand-400 flex-shrink-0 ml-3 font-semibold">
                          View →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {matchingProjects.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center justify-between">
                    <span>Projects</span>
                    <span className="text-[10px] bg-slate-800 text-brand-300 px-2 py-0.5 rounded-full border border-slate-700">{matchingProjects.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingProjects.map((p) => (
                      <Link
                        key={p.id}
                        href={`/projects/${p.slug}`}
                        onClick={onClose}
                        className="group flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/50 hover:bg-brand-900/30 border border-slate-800/60 hover:border-brand-500/50 transition-all"
                      >
                        <div>
                          <span className="font-bold text-white group-hover:text-brand-300 text-sm">{p.title}</span>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{p.description}</p>
                        </div>
                        <span className="text-xs text-brand-400 flex-shrink-0 ml-3 font-semibold">
                          Blueprint →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/80 text-[11px] text-slate-400 flex justify-between items-center px-4">
          <span>Search across Careers, Skills, Roadmaps, Guides, Articles, Resources & Projects</span>
          <button onClick={onClose} className="hover:text-white font-medium">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
