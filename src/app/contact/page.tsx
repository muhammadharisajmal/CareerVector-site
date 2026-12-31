import Link from "next/link";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { getAbsoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us — CareerVector Support & Inquiries",
  description:
    "Get in touch with the CareerVector team for feedback, support, or partnership inquiries.",
  alternates: {
    canonical: getAbsoluteUrl("/contact"),
  },
};

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const canonicalUrl = getAbsoluteUrl("/contact");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact CareerVector",
    description: "Get in touch with the CareerVector team.",
    url: canonicalUrl,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getAbsoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: canonicalUrl,
      },
    ],
  };

  const breadcrumbItems = [{ label: "Contact" }];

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
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Contact CareerVector
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
          Questions, corrections or partnership ideas are welcome.
        </p>
      </div>

      <div className="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-xl space-y-6">
        {email ? (
          <>
            <p>
              Include the page link and a short description of your question.
              Your email app will open a draft for you to review.
            </p>
            <a className="cv-primary break-all" href={"mailto:" + email}>
              {email}
            </a>
          </>
        ) : (
          <p>
            Direct email is currently unavailable. You can still{" "}
            <Link className="text-sky-300 underline" href="/guides">
              browse the guides
            </Link>{" "}
            or{" "}
            <Link className="text-sky-300 underline" href="/quiz">
              find a career path
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
