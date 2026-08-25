import { Metadata } from 'next';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Contact Us — CareerVector Support & Inquiries',
  description: 'Get in touch with the CareerVector team for feedback, support, or partnership inquiries.',
  alternates: {
    canonical: getAbsoluteUrl('/contact'),
  },
};

export default function ContactPage() {
  const canonicalUrl = getAbsoluteUrl('/contact');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact CareerVector',
    description: 'Get in touch with the CareerVector team.',
    url: canonicalUrl,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: getAbsoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Contact',
        item: canonicalUrl,
      },
    ],
  };

  const breadcrumbItems = [{ label: 'Contact' }];

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4 px-4 sm:px-6">
      {/* Schema.org Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Breadcrumb items={breadcrumbItems} />
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
          GET IN TOUCH
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Contact CareerVector</h1>
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          Have questions or feedback about our career pathways? Send us a message below.
        </p>
      </div>

      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-xl space-y-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium bg-slate-950 text-white placeholder-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium bg-slate-950 text-white placeholder-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Subject</label>
            <input
              type="text"
              placeholder="Career feedback or question..."
              className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium bg-slate-950 text-white placeholder-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">Message</label>
            <textarea
              rows={5}
              placeholder="How can our team help you?"
              className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm font-medium bg-slate-950 text-white placeholder-slate-500"
            ></textarea>
          </div>

          <button
            type="button"
            className="w-full py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-sm tracking-wide transition-all shadow-glow"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

