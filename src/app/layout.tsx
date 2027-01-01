import Script from "next/script";
import {publisher} from "@/config/publishing";
import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollRevealProvider } from '@/components/common/ScrollReveal';
import { siteConfig } from '@/config/site';


export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  verification: {google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION||undefined},
  other:publisher?{"google-adsense-account":publisher}:{},
  title: {
    default: 'CareerVector — Find your direction. Build your skills.',
    template: '%s | CareerVector',
  },
  description: siteConfig.description,
  keywords: [
    'career discovery',
    'software engineering roadmap',
    'tech skills',
    'data science careers',
    'product manager career path',
    'free learning resources',
    'portfolio project ideas',
  ],
  authors: [{ name: siteConfig.author }],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: 'CareerVector — Modern Career Discovery & Skill Mapping',
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CareerVector — Modern Career Discovery & Skill Mapping',
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`font-sans dark`}>
      <head>{process.env.NEXT_PUBLIC_CMP_SCRIPT_URL?.startsWith("https://") && <Script id="cv-consent" src={process.env.NEXT_PUBLIC_CMP_SCRIPT_URL} strategy="beforeInteractive"/>}</head>
      <body className="min-h-screen flex flex-col antialiased bg-ink-950 text-slate-100 selection:bg-brand-500 selection:text-white">
        <ScrollRevealProvider>
          <a className="skip" href="#main">Skip to content</a><Navbar />
          <main id="main" className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <Footer />
        </ScrollRevealProvider>
      </body>
    </html>
  );
}
