import { Metadata } from 'next';
import Script from 'next/script';
import GHLConversationAIVsVoiceAIClient from './client';

const SLUG = 'gohighlevel-ai-employee';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;

export const metadata: Metadata = {
  title: 'GoHighLevel AI Employee vs Conversation AI vs Voice AI',
  description:
    'Conversation AI handles messages. Voice AI handles calls. AI Employee is the plan that can cover both. See which you need, what it costs and the limits.',
  keywords:
    'gohighlevel ai employee, gohighlevel conversation ai, gohighlevel ai employee pricing, gohighlevel ai, ghl ai employee, gohighlevel conversational ai pricing, gohighlevel ai employee features, gohighlevel chatbot, what is gohighlevel ai employee, gohighlevel conversation ai vs voice ai',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'GoHighLevel AI Employee vs Conversation AI vs Voice AI',
    description:
      'Conversation AI handles messages. Voice AI handles calls. AI Employee is the plan that can cover both. See which you need, what it costs and the limits.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-06-13T00:00:00Z',
    modifiedTime: '2026-12-29T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'AI', 'Conversation AI', 'Voice AI', 'AI Employee'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Conversation AI and Voice AI shown as two agents that pay-per-use or an AI Employee plan can pay for',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'GoHighLevel AI Employee vs Conversation AI vs Voice AI',
    description:
      'Conversation AI handles messages. Voice AI handles calls. AI Employee is the plan that can cover both. See which you need, what it costs and the limits.',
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
    q: 'Is AI Employee the same as Conversation AI?',
    a: "No. Conversation AI is an agent that handles messages. AI Employee is the offering you can use to pay for it. Growth includes 1,000 Conversation AI responses a month, and Unlimited includes it under fair use.",
  },
  {
    q: 'Do I need an AI Employee plan to use Voice AI?',
    a: 'No. Voice AI works on pay-per-use on every agency plan. Voice AI is also the same product either way. An AI Employee plan changes how its minutes are paid for, not how it answers calls.',
  },
  {
    q: 'Can one GoHighLevel AI agent handle both texts and calls?',
    a: "Not as a single agent. Conversation AI handles messages and Voice AI handles calls. Voice AI can send an SMS during a call, but ongoing text conversations are Conversation AI's job.",
  },
  {
    q: 'Is GoHighLevel AI included in the subscription?',
    a: 'Both agents are available on the $97, $297 and $497 agency plans, but their use is not included. You pay per use, or add an AI Employee plan for each sub-account.',
  },
  {
    q: 'What happens when the Growth allowance runs out?',
    a: 'Extra usage is paused by default, so an agent could stop responding part-way through the month. An agency can turn on Extra Usage, and further use is then charged at pay-per-use rates.',
  },
  {
    q: 'Can GoHighLevel AI replace a receptionist?',
    a: 'It can take on routine work, such as common questions, basic qualification and simple bookings. It should not be the only cover. Calls can still be missed, and complex or sensitive conversations need a person.',
  },
  {
    q: 'Does Conversation AI work on WhatsApp and Instagram?',
    a: "Yes, it can reply on both once they are connected and assigned to your bot. Starting a WhatsApp conversation is newer, and HighLevel's own pages disagree about it, so check your account.",
  },
  {
    q: 'What is the difference between AI Employee and Managed Agents?',
    a: "AI Employee is how you pay. Managed Agents, formerly called Super Agents, are AI agents you describe in plain language. They run on CRM events and suit background tasks. Growth includes 100 runs a month and Unlimited includes 2,500.",
  },
];

export default function GHLConversationAIVsVoiceAIPage() {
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
                  'GoHighLevel Conversation AI vs Voice AI vs AI Employee: Which Do You Need?',
                description:
                  'Conversation AI handles messages. Voice AI handles calls. AI Employee is the plan that can cover both. See which you need, what it costs and the limits.',
                mainEntityOfPage: CANONICAL,
                url: CANONICAL,
                image: OG_IMAGE,
                datePublished: '2026-06-13',
                dateModified: '2026-12-29',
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
                    name: 'GoHighLevel AI Employee vs Conversation AI vs Voice AI',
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

      <GHLConversationAIVsVoiceAIClient />
    </>
  );
}