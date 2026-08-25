import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollRevealProvider } from '@/components/common/ScrollReveal';
import { siteConfig } from '@/config/site';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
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
    <html lang="en" className={`${inter.variable} font-sans dark`}>
      <body className="min-h-screen flex flex-col antialiased bg-ink-950 text-slate-100 selection:bg-brand-500 selection:text-white">
        <ScrollRevealProvider>
          <Navbar />
          <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            {children}
          </main>
          <Footer />
        </ScrollRevealProvider>
      </body>
    </html>
  );
}
