import { Metadata } from 'next';
import Script from 'next/script';
import GHLRealEstateLeadAssignmentClient from './client';

const SLUG = 'gohighlevel-real-estate-lead-assignment';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel Real Estate Lead Assignment: How to Test It',
  description:
    'Check that each real estate enquiry reaches the right agent in GoHighLevel. Test owners, routes, alerts and fallbacks, then trace leads that went wrong.',
  keywords:
    'gohighlevel real estate lead assignment, real estate lead routing, real estate lead assignment, gohighlevel lead routing, gohighlevel unassigned leads, contact owner and opportunity owner, assign to user, GoHighLevel round robin, GoHighLevel lead distribution, Only Assigned Data, contact assignment, workflow re-entry',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel Real Estate Lead Assignment: How to Test It',
    description:
      'Check that each real estate enquiry reaches the right agent in GoHighLevel. Test owners, routes, alerts and fallbacks, then trace leads that went wrong.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-28T00:00:00Z',
    modifiedTime: '2026-12-28T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Real Estate', 'Lead Assignment', 'Troubleshooting', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Eight checkpoints for tracing a real estate lead in GoHighLevel, from captured to agent can act',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel Real Estate Lead Assignment: How to Test It',
    description:
      'Check that each real estate enquiry reaches the right agent in GoHighLevel. Test owners, routes, alerts and fallbacks, then trace leads that went wrong.',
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
    q: 'Does GoHighLevel assign leads based on agent availability?',
    a: "Not according to the documentation for its main assignment action. Assign to User offers equal and weighted splits, and HighLevel's page does not describe checking working hours, workload or leave. Round robin calendars can use availability, but for booked appointments. Routing new enquiries by availability needs a workaround, which you should test.",
  },
  {
    q: 'Can one lead have two different agents in GoHighLevel?',
    a: "Yes. When your account allows different owners for contacts and opportunities, one agent can own the person and another can own the deal. A person with several deals can have several deal owners. This can be deliberate, such as a buyer's agent keeping the contact while a listing specialist owns the sale. Agree who makes the call.",
  },
  {
    q: 'Why did a returning buyer go to the wrong agent?',
    a: 'Usually because the second enquiry was not treated like a first one. Check whether the contact was updated or duplicated, whether the workflow ran again, and whether an old deal blocked a new one. Then check "Only Apply To Unassigned Contacts". When it is off, a repeat enquiry can hand the contact to a different agent.',
  },
  {
    q: 'How many test leads do I need for round robin?',
    a: "Send enough new contacts to complete at least one full cycle. An equal split between four agents needs four. HighLevel's 3, 3 and 1 example needs seven. Use a new contact each time, because an owned contact may be skipped. One cycle shows the pattern. Judge fairness from several weeks of real leads.",
  },
  {
    q: 'Will test enquiries send real messages?',
    a: 'Yes, they can. A test enquiry starts the same automation as a real one, and HighLevel says its workflow tests perform real actions. Emails, texts, record changes and connected apps can all run. Use contact details your team controls, warn your agents, and pause outside connections that you do not want to trigger.',
  },
  {
    q: 'How often should we test real estate lead routing?',
    a: 'Test after any change to a form, workflow, agent, permission, integration or pipeline, and whenever someone joins or leaves the rotation. Between changes, send a few enquiries on a regular schedule, such as monthly, and include one that should reach the fallback. This is practical advice. HighLevel does not set a testing schedule.',
  },
];

export default function GHLRealEstateLeadAssignmentPage() {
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
                '@type': 'Person',
                '@id': 'https://www.ghlscaleup.com/#radhika-agrawal',
                name: 'Radhika Agrawal',
                jobTitle: 'VP Growth and Marketing',
                worksFor: {
                  '@type': 'Organization',
                  name: 'GHL Scale Up',
                  url: 'https://www.ghlscaleup.com/',
                },
              },
              {
                '@type': 'BlogPosting',
                headline:
                  'How to Check a Real Estate Enquiry Is Assigned to the Right Agent in GoHighLevel',
                description:
                  'Check that each real estate enquiry reaches the right agent in GoHighLevel. Test owners, routes, alerts and fallbacks, then trace leads that went wrong.',
                mainEntityOfPage: CANONICAL,
                url: CANONICAL,
                image: OG_IMAGE,
                datePublished: '2026-12-28',
                dateModified: '2026-12-28',
                author: { '@id': 'https://www.ghlscaleup.com/#radhika-agrawal' },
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
                    name: 'GoHighLevel Real Estate Lead Assignment',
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

      <GHLRealEstateLeadAssignmentClient />
    </>
  );
}