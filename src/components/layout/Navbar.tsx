'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VectorIcon } from '@/components/common/VectorIcon';
import dynamic from 'next/dynamic';
const SearchModal=dynamic(()=>import('@/components/search/SearchModal').then(m=>m.SearchModal),{ssr:false});

export function Navbar() {
  useEffect(()=>{
    const shortcut=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault(); setSearchOpen(true)}};
    window.addEventListener('keydown',shortcut);
    return ()=>window.removeEventListener('keydown',shortcut);
  },[]);
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: '/careers', label: 'Careers' },
    { href: '/skills', label: 'Skills' },
    { href: '/roadmaps', label: 'Roadmaps' },
    { href: '/guides', label: 'Guides' },
    { href: '/articles', label: 'Articles' },
    { href: '/projects', label: 'Projects' },
    { href: '/resources', label: 'Resources' },
  ];

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  return (
    <>
      <header className="sticky top-0 z-40 bg-ink-950/85 backdrop-blur-xl border-b border-slate-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Wordmark */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                <VectorIcon className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl tracking-tight text-white group-hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  CareerVector
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-400 inline-block animate-pulse" />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
                  Discovery Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-1 lg:space-x-1.5 bg-slate-900/80 p-1.5 rounded-full border border-slate-800/80">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3 py-1.5 text-xs font-bold rounded-full transition-all duration-200 ${
                      active
                        ? 'bg-brand-600 text-white shadow-glow'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Search & Primary CTA */}
            <div className="hidden xl:flex items-center space-x-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                aria-label="Search site"
              >
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search...</span>
                <kbd className="px-1.5 py-0.5 text-[10px] font-bold text-slate-400 bg-slate-800 rounded border border-slate-700">
                  ⌘K
                </kbd>
              </button>

              <Link
                href="/plan"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs tracking-wide transition-all duration-200 shadow-glow hover:-translate-y-0.5"
              >
                My plan
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 xl:hidden">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                aria-label="Toggle mobile menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slideout Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-fade-down">
            <Link href="/plan" onClick={() => setMobileMenuOpen(false)} className="block p-3 text-sky-300">My plan</Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  isActive(link.href)
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen&&<SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />}
    </>
  );
}
