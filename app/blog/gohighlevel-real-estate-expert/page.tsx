import { Metadata } from 'next';
import Script from 'next/script';
import GHLRealEstateExpertClient from './client';

const SLUG = 'gohighlevel-real-estate-expert';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Real Estate Expert: How to Compare Providers',
  description:
    'Who can set up GoHighLevel for a real estate team? Compare provider types, test them with five lead scenarios and see what to ask before you hire.',
  keywords:
    'gohighlevel real estate expert, gohighlevel consultant, gohighlevel specialist, gohighlevel setup for real estate, gohighlevel real estate setup, gohighlevel real estate crm, gohighlevel real estate automation, gohighlevel implementation, crm implementation consultant, real estate crm implementation, real estate crm setup, real estate crm with mls integration, gohighlevel virtual assistant, gohighlevel setup cost',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Real Estate Expert: How to Compare Providers',
    description:
      'Who can set up GoHighLevel for a real estate team? Compare provider types, test them with five lead scenarios and see what to ask before you hire.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-26T00:00:00Z',
    modifiedTime: '2026-12-26T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Real Estate', 'Hire Guide', 'Providers', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Five situations to ask a GoHighLevel provider to demonstrate for a real estate team: new enquiry, no rule match, no agent response, returning client and changed viewing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Real Estate Expert: How to Compare Providers',
    description:
      'Who can set up GoHighLevel for a real estate team? Compare provider types, test them with five lead scenarios and see what to ask before you hire.',
    images: [OG_IMAGE],
  },
  alternates: { canonical: CANONICAL },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

const FAQS = [
  {
    q: 'Can a GoHighLevel VA set up a real estate CRM?',
    a: 'Yes, a skilled GoHighLevel VA can set up a real estate CRM when the scope is clear. Before hiring, ask to see a workflow they built without help, and agree who approves the routing design and tests the finished account.',
  },
  {
    q: 'Does GoHighLevel include MLS or IDX listings?',
    a: 'No native MLS or IDX property search is documented in the HighLevel pages we checked on 24 December 2026. Third-party products and custom connections may add it, and they can need their own subscription and an MLS or IDX agreement.',
  },
  {
    q: 'What does a properly built GoHighLevel setup look like for a real estate team?',
    a: 'Every lead source has been tested, every lead has an owner, and a fallback catches anything the rules miss. Stages match how you sell, follow-up stops when it should, agents see what they need, and someone other than the builder can follow the documentation.',
  },
  {
    q: 'How long does GoHighLevel setup take?',
    a: 'It depends on scope, so be cautious of a fixed date given before discovery. Lead sources, routing rules, data migration, messaging registration and the time your team takes to approve content all affect it. Ask for a timeline by phase, including what the provider needs from you.',
  },
  {
    q: 'Can we move from Follow Up Boss or another real estate CRM?',
    a: "Often you can, but don't assume everything will transfer. It depends on what the old system can export and how it maps to HighLevel. Ask the provider to move a small sample first, then confirm in writing what happens to notes, tasks, files, message history and automations.",
  },
  {
    q: 'Who should own the GoHighLevel account?',
    a: "Your business should have clear written ownership of the account, or written exit terms if it sits inside a provider's agency. Cover the data, domain, phone numbers and connected services too. A sub-account can be moved between agencies, but the transfer has conditions and needs both sides to act.",
  },
  {
    q: 'Do we need one account or one for each office?',
    a: 'One sub-account can work when offices share leads, agents and reporting. Separate sub-accounts may suit offices that need their own data, users, phone numbers or branding, but they make combined reporting and shared contacts harder. Decide before the build, because changing it later is disruptive.',
  },
];

export default function GHLRealEstateExpertPage() {
  return (
    <>
      <Script
        id="schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': 'https://www.ghlscaleup.com/#website',
                url: 'https://www.ghlscaleup.com/',
                name: 'GHL Scale Up',
                publisher: { '@id': 'https://www.ghlscaleup.com/#organization' },
              },
              {
                '@type': 'Organization',
                '@id': 'https://www.ghlscaleup.com/#organization',
                name: 'GHL Scale Up',
                url: 'https://www.ghlscaleup.com/',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
                },
              },
              {
                '@type': 'BlogPosting',
                headline:
                  'Who Can Set Up GoHighLevel for a Real Estate Team? How to Compare Providers',
                description:
                  'Who can set up GoHighLevel for a real estate team? Compare provider types, test them with five lead scenarios and see what to ask before you hire.',
                mainEntityOfPage: CANONICAL,
                url: CANONICAL,
                image: OG_IMAGE,
                datePublished: '2026-12-26',
                dateModified: '2026-12-26',
                author: {
                  '@type': 'Person',
                  name: 'Radhika Agrawal',
                  jobTitle: 'VP Growth and Marketing',
                  worksFor: {
                    '@type': 'Organization',
                    name: 'GHL Scale Up',
                    url: 'https://www.ghlscaleup.com/',
                  },
                },
                publisher: { '@id': 'https://www.ghlscaleup.com/#organization' },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ghlscaleup.com/' },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ghlscaleup.com/blog' },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'GoHighLevel Real Estate Expert: How to Compare Providers',
                    item: CANONICAL,
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              },
            ],
          }),
        }}
      />

      <GHLRealEstateExpertClient />
    </>
  );
}