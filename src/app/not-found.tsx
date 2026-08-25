import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-6 py-12">
      <div className="relative">
        <div className="absolute -inset-4 bg-brand-500/20 rounded-full blur-2xl pointer-events-none" />
        <span className="relative text-7xl sm:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-sky-300 to-indigo-300 font-mono">
          404
        </span>
      </div>

      <div className="space-y-2 max-w-md">
        <h1 className="text-2xl sm:text-3xl font-black text-white">Route Not Found</h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          The requested career vector or page destination could not be located in our directory taxonomy.
        </p>
      </div>

      <div className="pt-4 flex items-center justify-center space-x-4">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs shadow-glow transition-all"
        >
          Return Home
        </Link>
        <Link
          href="/careers"
          className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs transition-all"
        >
          Browse Careers
        </Link>
      </div>
    </div>
  );
}
