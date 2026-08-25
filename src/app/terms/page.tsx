import { Metadata } from 'next';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Terms of Service — CareerVector Terms & Conditions',
  description: 'CareerVector terms of service, platform usage terms, and intellectual property notice.',
  alternates: {
    canonical: getAbsoluteUrl('/terms'),
  },
};

export default function TermsPage() {
  const canonicalUrl = getAbsoluteUrl('/terms');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms of Service',
    description: 'CareerVector terms of service.',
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
        name: 'Terms of Service',
        item: canonicalUrl,
      },
    ],
  };

  const breadcrumbItems = [{ label: 'Terms of Service' }];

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
      <div className="space-y-2">
        <span className="text-xs font-extrabold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
          LEGAL DOCUMENTATION
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Terms of Service</h1>
      </div>

      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-xl space-y-6 text-slate-300 text-sm leading-relaxed">
        <p className="text-base text-white font-medium">
          Welcome to CareerVector. By accessing or using our platform, you agree to comply with and be bound by the following terms.
        </p>

        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-extrabold text-white">1. Educational & Informational Purpose</h2>
          <p className="text-slate-400">
            All career data, skill recommendations, roadmaps, and guides provided on CareerVector are for educational and discovery purposes only.
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-800 pt-4">
          <h2 className="text-lg font-extrabold text-white">2. Intellectual Property</h2>
          <p className="text-slate-400">
            All original branding, designs, roadmap layouts, and software interfaces are protected by copyright and intellectual property standards.
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-800 pt-4">
          <h2 className="text-lg font-extrabold text-white">3. Limitation of Liability</h2>
          <p className="text-slate-400">
            CareerVector makes no warranties regarding employment outcomes or exact salary guarantees.
          </p>
        </div>
      </div>
    </div>
  );
}

