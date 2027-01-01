import { Preferences } from "@/components/Preferences";
import Link from 'next/link';
import { VectorIcon } from '@/components/common/VectorIcon';

export function Footer() {
  return (
    <footer className="bg-ink-950 text-slate-400 border-t border-slate-800 mt-24 relative overflow-hidden">
      {/* Decorative gradient blur background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-7 pb-12 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center space-x-3 group inline-flex">
              <VectorIcon className="w-8 h-8" />
              <span className="font-black text-2xl tracking-tight text-white group-hover:text-brand-400 transition-colors">
                CareerVector
              </span>
            </Link>
            <p className="text-sm text-slate-300 font-semibold max-w-sm">
              Find your direction. Build your skills. Advance your career.
            </p>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              CareerVector is the intelligent career discovery platform mapping modern tech roles, essential skills, structured roadmaps, educational guides, free resources, and project ideas.
            </p>
          </div>

          {/* Platform Links */}
          <div className="col-span-2 md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Platform
            </h3>
            <ul className="space-y-2 text-sm font-medium">
              <li><Link href="/articles">Articles</Link></li>
              <li><Link href="/quiz">Career quiz</Link></li>
              <li><Link href="/compare">Compare careers</Link></li>
              <li><Link href="/plan">My plan</Link></li>
              <li>
                <Link href="/careers" className="hover:text-brand-400 transition-colors flex items-center gap-1.5">
                  <span>Careers</span>
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-brand-400 transition-colors">
                  Skills Database
                </Link>
              </li>
              <li>
                <Link href="/roadmaps" className="hover:text-brand-400 transition-colors">
                  Career Roadmaps
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-brand-400 transition-colors">
                  Editorial Guides
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-brand-400 transition-colors">
                  Free Resources
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-brand-400 transition-colors">
                  Project Ideas
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Company
            </h3>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/about" className="hover:text-brand-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              Legal
            </h3>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/privacy" className="hover:text-brand-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>


        <Preferences />
        {/* Bottom copyright */}
        <div className="pt-4 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CareerVector. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-slate-400">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-400">Terms</Link>
            <Link href="/contact" className="hover:text-slate-400">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
