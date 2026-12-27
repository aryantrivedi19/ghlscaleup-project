// app/blog/freelancer-to-ghl-saas-founder/page.tsx
import { Metadata } from 'next';
import FreelancerToSaaSClient from './client';

const SLUG = 'freelancer-to-ghl-saas-founder';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/freelancer-to-saas-og.jpg`;
const TITLE = 'From Freelancer to GHL SaaS Founder: Recurring Revenue';
const DESCRIPTION =
  'How to move from one-off GHL projects to a scalable SaaS business using white-label pricing, client acquisition and a recurring revenue strategy.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'GoHighLevel SaaS, GHL white-label, freelance to SaaS, recurring revenue, GHL agency, SaaS business model, passive income GHL',
  authors: [{ name: 'GHL Scale Up Team' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-03-25T00:00:00Z',
    modifiedTime: '2026-03-25T00:00:00Z',
    authors: ['GHL Scale Up Team'],
    tags: ['GoHighLevel', 'SaaS', 'Freelance', 'Business Growth'],
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FreelancerToSaaSFounderPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'From Freelancer to GHL SaaS Founder: Recurring Revenue',
    description: DESCRIPTION,
    image: OG_IMAGE,
    datePublished: '2026-03-25',
    dateModified: '2026-03-25',
    author: {
      '@type': 'Organization',
      name: 'GHL Scale Up Team',
      url: 'https://www.ghlscaleup.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'GHL Scale Up',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': CANONICAL,
    },
    articleSection: 'Business · SaaS',
    keywords: [
      'GoHighLevel SaaS',
      'GHL white-label',
      'freelance to SaaS',
      'recurring revenue',
      'GHL agency',
      'SaaS business model',
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
      { '@type': 'ListItem', position: 3, name: TITLE, item: CANONICAL },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <FreelancerToSaaSClient />
    </>
  );
}