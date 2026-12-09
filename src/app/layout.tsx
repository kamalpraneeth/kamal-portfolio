import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/space-grotesk/wght.css';
import './globals.css';
import { PortfolioPrefsProvider } from '@/components/ThemeProvider';
import { PORTFOLIO_PROFILE, PROJECTS } from '@/data/portfolio';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#02050c' },
    { media: '(prefers-color-scheme: light)', color: '#f4f7fb' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_PROFILE.siteUrl),
  title: 'Batchu Kamal Praneeth — AI/ML & Software Engineer',
  description:
    'Batchu Kamal Praneeth — AI/ML & Software Engineer building intelligent systems and scalable software solutions across PredictIQ, EKIA Hybrid RAG, ServiceNow AIOps, AI Customer Support, and P2P Microservices.',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/assets/favicon.svg',
  },
  openGraph: {
    type: 'website',
    url: PORTFOLIO_PROFILE.siteUrl,
    title: 'Batchu Kamal Praneeth — AI/ML & Software Engineer',
    description: 'Building intelligent systems and scalable software solutions.',
    images: [
      {
        url: '/assets/projects/predictiq/01-executive-overview.webp',
        width: 1280,
        height: 720,
        alt: 'Batchu Kamal Praneeth — PredictIQ & AI Engineering Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Batchu Kamal Praneeth — AI/ML & Software Engineer',
    description:
      'Building intelligent systems and scalable software solutions across PredictIQ, EKIA Hybrid RAG, ServiceNow AIOps, AI Support, and P2P Microservices.',
    images: ['/assets/projects/predictiq/01-executive-overview.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${PORTFOLIO_PROFILE.siteUrl}/#profilepage`,
        url: PORTFOLIO_PROFILE.siteUrl,
        name: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}`,
        mainEntity: { '@id': `${PORTFOLIO_PROFILE.siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${PORTFOLIO_PROFILE.siteUrl}/#person`,
        name: PORTFOLIO_PROFILE.name,
        jobTitle: PORTFOLIO_PROFILE.title,
        url: PORTFOLIO_PROFILE.siteUrl,
        email: PORTFOLIO_PROFILE.email,
        sameAs: [PORTFOLIO_PROFILE.github, PORTFOLIO_PROFILE.linkedin],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: PORTFOLIO_PROFILE.education[0].institution,
        },
        hasCredential: PORTFOLIO_PROFILE.certifications
          .filter((c) => c.kind === 'professional')
          .map((c) => ({
            '@type': 'EducationalOccupationalCredential',
            name: c.title,
            recognizedBy: { '@type': 'Organization', name: c.issuer },
          })),
      },
      {
        '@type': 'WebSite',
        '@id': `${PORTFOLIO_PROFILE.siteUrl}/#website`,
        url: PORTFOLIO_PROFILE.siteUrl,
        name: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}`,
      },
      ...PROJECTS.map((p) => ({
        '@type': 'SoftwareApplication',
        name: p.name,
        description: p.summary,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        url: p.liveDemoUrl,
        codeRepository: p.githubUrl,
        author: { '@id': `${PORTFOLIO_PROFILE.siteUrl}/#person` },
      })),
    ],
  };

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <PortfolioPrefsProvider>{children}</PortfolioPrefsProvider>
      </body>
    </html>
  );
}
