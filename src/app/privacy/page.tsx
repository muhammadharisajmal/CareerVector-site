import { Metadata } from 'next';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { getAbsoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy — CareerVector Data Practices',
  description: 'CareerVector privacy policy, analytics principles, and data protection standards.',
  alternates: {
    canonical: getAbsoluteUrl('/privacy'),
  },
};

export default function PrivacyPage() {
  const canonicalUrl = getAbsoluteUrl('/privacy');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy',
    description: 'CareerVector privacy policy and data practices.',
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
        name: 'Privacy Policy',
        item: canonicalUrl,
      },
    ],
  };

  const breadcrumbItems = [{ label: 'Privacy Policy' }];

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
        <h1 className="text-3xl sm:text-4xl font-black text-white">Privacy Policy</h1>
      </div>

      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-xl space-y-6 text-slate-300 text-sm leading-relaxed">
        <p className="text-base text-white font-medium">
          At CareerVector, we value your privacy. This application does not track, sell, or collect personal identifiable data.
        </p>

        <div className="space-y-3 pt-2">
          <h2 className="text-lg font-extrabold text-white">1. Data Collection & Analytics</h2>
          <p className="text-slate-400">
            CareerVector operates as an open discovery platform. No account creation is mandatory, and no cookie-based tracking mechanisms are employed for user profiling.
            Saved roles and completed milestones are stored in this browser. Clear site data to remove them. Quiz answers stay in memory until you leave the quiz.
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-800 pt-4">
          <h2 className="text-lg font-extrabold text-white">2. External Links & Mappings</h2>
          <p className="text-slate-400">
            Our content provides references to technologies, frameworks, and skill guides. We are not responsible for the privacy practices of third-party domains.
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-800 pt-4">
          <h2 className="text-lg font-extrabold text-white">3. Inquiries</h2>
          <p className="text-slate-400">
            If you have questions regarding this privacy policy, please reach out via our contact page.
          </p>
        </div>
      </div>
    </div>
  );
}

