'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Copy,
  Linkedin,
  Twitter,
  BookOpen,
  Zap,
  MessageCircle,
  Phone,
  Rocket,
  Image as ImageIcon,
} from 'lucide-react';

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

export default function GHLConversationAIVsVoiceAIClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'which-task',
      'conversation-or-voice',
      'missed-calls',
      'what-is-ai-employee',
      'plan-includes',
      'payment-options',
      'conversation-ai',
      'conversation-ai-outbound',
      'voice-ai',
      'voice-ai-outbound',
      'compared',
      'pricing',
      'additional-costs',
      'using-both',
    ];
    const handleScroll = () => {
      let currentSection = sections[0];
      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 180) currentSection = id;
        else break;
      }
      setActiveId(currentSection);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const tocItems = [
    { id: 'which-task', title: 'Which GoHighLevel AI do you need for each task?' },
    { id: 'conversation-or-voice', title: 'Conversation AI or Voice AI for new leads?' },
    { id: 'missed-calls', title: 'What should you use for missed calls?' },
    { id: 'what-is-ai-employee', title: 'What is GoHighLevel AI Employee?' },
    { id: 'plan-includes', title: 'What does each AI Employee plan include?' },
    { id: 'payment-options', title: 'What each AI payment option covers' },
    { id: 'conversation-ai', title: 'What does GoHighLevel Conversation AI do?' },
    { id: 'conversation-ai-outbound', title: 'Can Conversation AI message leads first?' },
    { id: 'voice-ai', title: 'What does GoHighLevel Voice AI do?' },
    { id: 'voice-ai-outbound', title: 'Can Voice AI make outbound calls?' },
    { id: 'compared', title: 'Conversation AI vs Voice AI vs AI Employee' },
    { id: 'pricing', title: 'How much do they cost, and is AI Employee worth it?' },
    { id: 'additional-costs', title: 'What additional costs should you consider?' },
    { id: 'using-both', title: 'When should you use both agents together?' },
  ];

  const taskTable = [
    { task: 'Answer website enquiries', use: 'Conversation AI', can: 'Answer questions and collect details in web chat', setup: 'Chat widget, Knowledge Base, automatic replies', limit: 'Details must be mapped to contact fields' },
    { task: 'Reply to SMS messages', use: 'Conversation AI', can: 'Answer, qualify and book by text', setup: 'An SMS-ready number and a live bot', limit: 'SMS charges are extra' },
    { task: 'Answer after-hours calls', use: 'Voice AI', can: 'Answer on a schedule you choose', setup: 'LC Phone or Twilio number, hours, call routing', limit: 'Voicemail or forwarding can pick up first' },
    { task: 'Qualify new leads', use: "The agent on the lead's channel", can: 'Ask your questions and save the answers', setup: 'A contact field for each answer', limit: 'An answer in a transcript is not automatically in a field' },
    { task: 'Book appointments', use: 'Either agent', can: 'Offer times and book into a HighLevel calendar', setup: 'A calendar with correct availability', limit: 'The two agents support different booking features' },
    { task: 'Follow up a missed call', use: 'Depends on the goal, see below', can: 'Send a text, hold a chat, or answer the call', setup: 'Depends on the option', limit: 'Two options at once can send two messages' },
    { task: 'Answer repeated questions', use: 'Conversation AI, plus Voice AI if people call', can: 'Use approved answers from a Knowledge Base', setup: 'Clear, current source content', limit: 'Sensitive issues still need a person' },
    { task: 'Pass someone to a person', use: 'The agent already in the conversation', can: 'Chat: assign a team member. Phone: transfer the call', setup: 'A named person, or a number someone answers', limit: 'Someone has to be available' },
    { task: 'Follow up existing contacts', use: 'Conversation AI by SMS first', can: 'Message a chosen list or segment', setup: 'Outbound settings, permission to text', limit: 'AI phone calls have stricter limits' },
    { task: 'Run background CRM tasks', use: 'Neither: look at Managed Agents or workflows', can: 'Act on CRM events without a chat', setup: 'Clear instructions and triggers', limit: 'Not mainly a customer chat tool' },
  ];

  const planTable = [
    { feature: 'Price', starter: '$20', growth: '$50', unlimited: '$97' },
    { feature: 'Who can buy it', starter: 'Only agencies on the $497 Founder plan', growth: 'All agency plans', unlimited: 'All agency plans' },
    { feature: 'Conversation AI', starter: 'Not included, pay-per-use', growth: '1,000 responses', unlimited: 'Unlimited, fair use' },
    { feature: 'Voice AI', starter: 'Not included, pay-per-use', growth: '100 minutes', unlimited: 'Unlimited, fair use' },
    { feature: 'Reviews AI', starter: 'Not included, pay-per-use', growth: 'Unlimited, fair use', unlimited: 'Unlimited, fair use' },
    { feature: 'Content AI', starter: 'Unlimited, fair use', growth: 'Unlimited, fair use', unlimited: 'Unlimited, fair use' },
    { feature: 'Managed Agents', starter: 'Not included, pay-per-use', growth: '100 runs', unlimited: '2,500 runs' },
    { feature: 'Ask AI, AI Studio and Creator Studio', starter: 'Base usage', growth: '2 times base usage', unlimited: '5 times base usage' },
    { feature: 'Phone and SMS charges', starter: 'Extra', growth: 'Extra', unlimited: 'Extra' },
  ];

  const comparedTable = [
    { point: 'Purpose', convo: 'Handle customer messages', voice: 'Handle phone conversations', emp: 'Pay for and manage AI in a sub-account' },
    { point: 'Channels', convo: 'SMS, email, Facebook, Instagram, WhatsApp, web chat', voice: 'Phone, plus a browser voice widget', emp: 'None of its own' },
    { point: 'Customer makes contact', convo: 'Yes', voice: 'Yes', emp: 'Through the agents' },
    { point: 'You make contact', convo: 'Yes, by SMS triggers and campaigns', voice: 'Yes, through a workflow action', emp: 'Through the agents' },
    { point: 'Lead qualification', convo: 'Yes, in writing', voice: 'Yes, by voice', emp: 'Through the agents' },
    { point: 'Booking', convo: 'Yes, with calendar setup', voice: 'Yes, with calendar setup', emp: 'Through the agents' },
    { point: 'Handover to a person', convo: 'Assigns a team member and creates a task', voice: 'Transfers the live call', emp: 'Through the agents' },
    { point: 'Workflows', convo: 'Can start one or run inside one', voice: 'Can start one during or after a call', emp: 'Premium AI actions cost extra' },
    { point: 'CRM updates', convo: 'Fills chosen, empty contact fields', voice: 'Updates contacts, and opportunities after a call', emp: 'Through the agents' },
    { point: 'Payment without a plan', convo: 'By tokens', voice: 'By the minute, plus tokens', emp: 'Not applicable' },
    { point: 'Main limit', convo: 'Does not take phone calls', voice: 'May not answer every call', emp: 'Phone and SMS are never included' },
  ];

  const smallBizTable = [
    { cost: 'Fixed: monthly plan', ppu: '$0', growth: '$50.00', unlimited: '$97.00' },
    { cost: 'Variable: 300 replies', ppu: '$2.25 to $5.55', growth: 'Included', unlimited: 'Included' },
    { cost: 'Variable: 100 minutes at $0.06', ppu: '$6.00', growth: 'Included', unlimited: 'Included' },
    { cost: 'Phone: 100 minutes and one number', ppu: '$2.32', growth: '$2.32', unlimited: '$2.32' },
    { cost: 'Total', ppu: '$10.57 to $13.87', growth: '$52.32', unlimited: '$99.32' },
  ];

  const busyBizTable = [
    { cost: 'Fixed: monthly plan', ppu: '$0', growth: '$50.00', unlimited: '$97.00' },
    { cost: 'Variable: replies', ppu: '$60.00 to $148.00', growth: '$52.50 to $129.50 for 7,000 extra', unlimited: 'Included' },
    { cost: 'Variable: minutes at $0.06', ppu: '$120.00', growth: '$114.00 for 1,900 extra', unlimited: 'Included' },
    { cost: 'Phone: 2,000 minutes and one number', ppu: '$24.45', growth: '$24.45', unlimited: '$24.45' },
    { cost: 'Total', ppu: '$204.45 to $292.45', growth: '$240.95 to $317.95', unlimited: '$121.45' },
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance on your AI setup.</p>
      <Link
        href="/book-a-call"
        className="flex items-center justify-center gap-2 w-full bg-[#F8D000] text-[#0B1421] font-bold py-2.5 rounded-lg text-sm hover:bg-[#FFE44D] hover:shadow-lg transition-all duration-200"
      >
        Book a 30 min Free Call
        <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );

  return (
    <>
      <div className="fixed top-0 left-0 h-1 bg-[#0E9BF0] z-50 transition-all duration-100" id="progress-bar" />

      <nav className="bg-[#F8F9FB] border-b border-[#DDE1E9] py-3 px-4 md:px-6">
        <div className="max-w-[1080px] mx-auto flex items-center gap-2 text-xs md:text-sm text-[#5C6880] overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#0E9BF0] transition-colors">Home</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <Link href="/blog" className="hover:text-[#0E9BF0] transition-colors">Blog</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <span className="text-[#1A2236] font-medium">Conversation AI vs Voice AI vs AI Employee</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">AI</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Comparison</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            GoHighLevel Conversation AI vs Voice AI vs AI Employee: Which Do You Need?
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Updated 29 December 2026</span> &middot; Prices checked 27 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Choose Conversation AI if customers write to you. Choose Voice AI if they call. Use both if you need to handle both channels. AI Employee is not a third agent: it is a way to pay for and manage supported AI products.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              Talk to GHL Scale Up about your AI setup
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#pricing"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See Pricing
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 md:gap-12 items-start">

          <aside className="hidden lg:block lg:sticky lg:top-20 h-fit transition-all duration-300 ease-out order-1">
            <div className="mb-6"><ProjectHelpCard /></div>

            <nav className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-xs font-bold tracking-wider uppercase text-[#5C6880] mb-4 flex items-center gap-2">
                <BookOpen className="w-3 h-3" />
                In This Guide
              </div>
              <ul className="space-y-0.5 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#DDE1E9] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-[#96A0B5]">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToHeading(item.id)}
                      className={`block w-full text-left text-xs md:text-sm py-2 px-3 rounded transition-all duration-200 ${activeId === item.id
                        ? 'bg-[#0E9BF0] text-white font-medium shadow-sm'
                        : 'text-[#5C6880] hover:text-[#0E9BF0] hover:bg-white'
                        }`}
                    >
                      <span className="flex items-start gap-2">
                        {activeId === item.id && <span className="w-1.5 h-1.5 bg-white rounded-full flex-shrink-0 mt-1.5" />}
                        <span className="flex-1">{item.title}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="bg-[#0B1628] rounded-xl p-5 shadow-sm mt-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Radhika Agrawal</div>
                  <div className="text-xs text-white/50">VP Growth &amp; Marketing</div>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">
                GoHighLevel implementation partner &middot; 200+ systems built globally.
              </p>
              <Link href="https://www.ghlscaleup.com" className="text-[#0E9BF0] text-xs hover:underline">ghlscaleup.com</Link>
            </div>

            <div className="bg-white border border-[#DDE1E9] rounded-xl p-4 shadow-sm mt-4">
              <div className="text-xs font-semibold text-[#5C6880] mb-3 uppercase tracking-wide">Share this guide</div>
              <div className="flex gap-2 flex-wrap">
                <a href="https://www.linkedin.com/company/ghl-scale-up" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A66C2] text-white px-3 py-1.5 rounded-md hover:opacity-85 transition-all">
                  <Linkedin className="w-3 h-3" /> LinkedIn
                </a>
                <a href="https://x.com/GHLScaleUp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-black text-white px-3 py-1.5 rounded-md hover:opacity-85 transition-all">
                  <Twitter className="w-3 h-3" /> X
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-[#F0F2F5] text-[#1A2236] px-3 py-1.5 rounded-md hover:bg-[#DDE1E9] transition-colors"
                >
                  <Copy className="w-3 h-3" /> Copy link
                </button>
              </div>
            </div>
          </aside>

          <main className="min-w-0 order-2">

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 md:p-6 mb-8 lg:hidden">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#0E9BF0]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6880]">What&rsquo;s in this guide</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToHeading(item.id)}
                    className="text-left text-sm text-[#5C6880] hover:text-[#0E9BF0] transition-colors py-1"
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:hidden mb-8"><ProjectHelpCard /></div>

            <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/gohighlevel-ai-agents-vs-ai-employee-plan.png"
                  alt="GoHighLevel Conversation AI and Voice AI shown as two agents that pay-per-use or an AI Employee plan can pay for"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>GoHighLevel Conversation AI and Voice AI shown as two agents that pay-per-use or an AI Employee plan can pay for</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The three names look like three versions of the same thing, which makes GoHighLevel AI harder to buy than it should be. You really have two decisions, and the order matters:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Which agent does the job?</strong> That depends on the task and on how your customer contacts you.</li>
              <li><strong className="text-[#1A2236]">How should you pay for it?</strong> That depends on how much you expect to use it. You can pay per use, or buy a monthly GoHighLevel AI Employee plan.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide takes them in that order. It is based on HighLevel&rsquo;s own documentation, not on live account tests, so we point out where you should test your own setup. We also set up both agents for clients, so we have an interest in the subject.
            </p>

            <h2 id="which-task" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which GoHighLevel AI do you need for each task?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Start with the job you want to hand over. If it is a conversation, the customer&rsquo;s channel usually decides the agent. If no conversation is involved, you may need neither.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 1: Which AI to use, by task
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Task</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Use</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it can do</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you must set up</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Main limit</th>
                  </tr>
                </thead>
                <tbody>
                  {taskTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.task}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.use}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.can}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.setup}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="conversation-or-voice" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Should you use Conversation AI or Voice AI for new leads?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Use the agent that matches how the lead arrived. Someone who fills in a form, sends a direct message or opens web chat is already typing, so Conversation AI is the natural fit. Someone who rings the number on your van or your Google listing wants to talk, so Voice AI fits better. If leads come both ways, start with the channel where you lose the most of them. Get that agent working, then add the other.
            </p>

            <h2 id="missed-calls" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What should you use for missed calls?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel offers three different tools for missed calls, and each solves a different part of the problem.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Missed Call Text Back</strong> sends one fixed text after a call goes unanswered. It is a phone setting, not an AI agent. Use it when &ldquo;Sorry we missed you, how can we help?&rdquo; is enough and a person will handle the reply.</li>
              <li><strong className="text-[#1A2236]">Conversation AI</strong> can start a text conversation from a missed call trigger, then answer, qualify and book. Use it when nobody is free to reply.</li>
              <li><strong className="text-[#1A2236]">Voice AI as a backup</strong> answers when your team does not pick up. Use it when you want fewer missed calls in the first place.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Take a plumbing company whose team is on jobs all day. Text back acknowledges the caller. Conversation AI can find out whether it is a leak or a quote. Voice AI can ask that while the caller is still on the line.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              You can combine them, but check that one missed call does not send both the fixed text and an AI message. For alerts, retries and reporting, see our guide to{' '}
              <Link href="/blog/missed-call-recovery-system" className="text-[#0E9BF0] hover:underline">a complete missed-call recovery system</Link>.
            </p>

            <h2 id="what-is-ai-employee" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What is GoHighLevel AI Employee, and is it a separate product?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel AI Employee is HighLevel&rsquo;s commercial offering for its AI tools. It is not a separate agent. HighLevel&rsquo;s help centre describes it as its AI offering for accessing and managing supported AI products, which you can use through pay-per-use, Starter, Growth or Unlimited. Starter, Growth and Unlimited are monthly plans. Each one covers a single sub-account, which is the separate HighLevel account for one business or client.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              The confusion is understandable, because HighLevel&rsquo;s marketing uses the name more loosely:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>One product page calls AI Employee &ldquo;your personal AI-powered business assistant&rdquo;.</li>
              <li>Its main AI page describes a sales agent as &ldquo;a goal-oriented AI Employee&rdquo; and lists roles such as AI Receptionist and AI Scheduler.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Those are descriptions of what AI might do for you. When you buy, you are choosing an agent and a way to pay. Buying a plan does not build anything. An agency still has to give the sub-account access, and each agent still needs its own instructions, channel, calendar and actions.
            </p>

            <h2 id="plan-includes" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does each AI Employee plan include?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Growth and Unlimited cover both agents. Starter covers neither. These are the main GoHighLevel AI Employee features by plan, from HighLevel&rsquo;s AI pricing page and plan comparison.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 2: AI Employee plans, per sub-account, per month (US dollars)
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you get</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Starter</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Growth</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Unlimited</th>
                  </tr>
                </thead>
                <tbody>
                  {planTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.feature}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.starter}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.growth}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.unlimited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Three details are easy to miss:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Fair use has no published number.</strong> HighLevel says it may limit, or ask you to upgrade, accounts with excessive use, but it does not say where the line is.</li>
              <li><strong className="text-[#1A2236]">Some AI is never covered.</strong> Agent Studio flow agents and premium AI actions inside workflows, such as Summarize Text, are pay-per-use on every plan.</li>
              <li><strong className="text-[#1A2236]">There were two $20 plans.</strong> AI Employee Starter is for sub-accounts. The older $20 AI Assistant plan was for agencies, and HighLevel is retiring it.</li>
            </ul>

            <h2 id="payment-options" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What each GoHighLevel AI payment option covers
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-1">Pay-per-use</div>
                <div className="text-2xl font-bold text-[#0E9BF0] mb-2">$0</div>
                <div className="text-xs text-[#5C6880] mb-2">monthly AI fee. All agency plans</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">CONVERSATION AI</div>
                <div className="text-xs text-[#5C6880]">Charged by tokens</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">VOICE AI</div>
                <div className="text-xs text-[#5C6880]">From $0.06 a minute, plus tokens</div>
              </div>
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-1">Starter</div>
                <div className="text-2xl font-bold text-[#0E9BF0] mb-2">$20</div>
                <div className="text-xs text-[#5C6880] mb-2">Only for agencies on the $497 Founder plan</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">CONVERSATION AI</div>
                <div className="text-xs text-[#5C6880]">Not included, pay-per-use</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">VOICE AI</div>
                <div className="text-xs text-[#5C6880]">Not included, pay-per-use</div>
              </div>
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-1">Growth</div>
                <div className="text-2xl font-bold text-[#0E9BF0] mb-2">$50</div>
                <div className="text-xs text-[#5C6880] mb-2">All agency plans</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">CONVERSATION AI</div>
                <div className="text-xs text-[#5C6880]">1,000 responses</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">VOICE AI</div>
                <div className="text-xs text-[#5C6880]">100 minutes</div>
              </div>
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-1">Unlimited</div>
                <div className="text-2xl font-bold text-[#0E9BF0] mb-2">$97</div>
                <div className="text-xs text-[#5C6880] mb-2">All agency plans</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">CONVERSATION AI</div>
                <div className="text-xs text-[#5C6880]">Unlimited, fair use</div>
                <div className="text-xs text-[#1A2236] font-semibold mt-2">VOICE AI</div>
                <div className="text-xs text-[#5C6880]">Unlimited, fair use</div>
              </div>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6 italic">
              Extra on every option: phone calls, phone numbers, SMS and carrier fees, premium workflow AI actions, Agent Studio flow agents, and your HighLevel agency plan. Source: HighLevel help centre, AI Product Pricing.
            </p>

            <h2 id="conversation-ai" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does GoHighLevel Conversation AI do?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel Conversation AI is a messaging agent. It replies to customers in writing, asks questions, collects details and books appointments. If you have been searching for a GoHighLevel chatbot, this is the product you want.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              One bot can cover several channels: SMS, email, Facebook, Instagram, WhatsApp, live chat and the website chat widget. Each channel has to be connected and switched on. It draws its answers from your Knowledge Base, the approved content you give it about your business.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              A finished bot may not be a live bot. HighLevel says new bots may be set to Off. There are three modes:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Off:</strong> the bot does nothing.</li>
              <li><strong className="text-[#1A2236]">Suggestive:</strong> it drafts replies and a person sends them. This is a sensible place to start.</li>
              <li><strong className="text-[#1A2236]">Auto-Pilot:</strong> it replies on its own.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              It saves only the details you ask it to save. The Contact Info action fills the contact fields you choose, and is meant for empty fields rather than for replacing existing values. If a returning customer mentions a new email address in chat, do not assume the record has changed. Our guide covers{' '}
              <Link href="/blog/gohighlevel-conversational-ai-data-storage" className="text-[#0E9BF0] hover:underline">what Conversation AI saves to the CRM</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              It works with workflows in both directions. A workflow is a HighLevel automation: when this happens, do that. The bot can start one, for example to alert a salesperson. A workflow can also run an AI conversation as one of its steps, although that action does not support email.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              It may keep talking after your team joins in. HighLevel&rsquo;s guide says the bot continues responding, up to its message limit, unless it is put to sleep. A separate setting can put it to sleep when someone sends a manual message. Check that setting before launch, or a customer could hear from your salesperson and your bot at once. If you want help with prompts, field mapping and handover, we offer{' '}
              <Link href="/services/ai-chatbot" className="text-[#0E9BF0] hover:underline">Conversation AI setup</Link>.
            </p>

            <h2 id="conversation-ai-outbound" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can Conversation AI message leads first?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Yes, by SMS, once you have set it up. HighLevel documents 14 triggers that can start a conversation, including a submitted form, a missed call, a completed call and a missed appointment. You need to:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>turn on the outbound feature in Labs, HighLevel&rsquo;s area for newer features</li>
              <li>choose an SMS sending number</li>
              <li>complete a compliance confirmation</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The first message includes an AI disclaimer, and contacts marked Do Not Disturb are skipped. The disclaimer does not replace consent, so you still need permission to text people.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              WhatsApp is less certain. On 22 December 2026 HighLevel announced WhatsApp outreach, using a first message template approved by Meta. Its help article, updated three days later, still says &ldquo;SMS Only&rdquo;. Check your own account before you plan around it. Automatic follow-up is a separate feature. If a contact goes quiet, is busy or asks to be contacted later, the bot can send up to five follow-ups for each situation.
            </p>

            <h2 id="voice-ai" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does GoHighLevel Voice AI do?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel Voice AI is a phone agent. It speaks with callers, answers questions, collects details, books appointments and transfers calls.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              For incoming calls it can work in two ways: answer straight away, or act as a backup when your team does not pick up. You can run it at all hours or on a custom schedule, so an after-hours GoHighLevel AI receptionist is a common use. It needs an LC Phone or Twilio number that is not already used for a phone menu. LC Phone is HighLevel&rsquo;s own phone service.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              During a call, the agent can take several actions if you configure them:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>transfer the caller to a person&rsquo;s phone number</li>
              <li>book an appointment</li>
              <li>send an SMS</li>
              <li>update a contact field</li>
              <li>start a workflow</li>
              <li>send data to another system through a webhook</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              After the call it can create or update an opportunity, assign a task or send a follow-up. The call log keeps a summary, a transcript and the actions taken, plus a recording when one is available.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Know these limits before you rely on it:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">It may not answer every call.</strong> HighLevel states that assigning a number &ldquo;does not guarantee that the agent will answer every call&rdquo;. Working hours, routing, forwarding and voicemail all affect what happens.</li>
              <li><strong className="text-[#1A2236]">Transfers need a real phone test.</strong> The feature does not run in a browser test call, and we found nothing in HighLevel&rsquo;s documentation on what the caller hears if nobody answers.</li>
              <li><strong className="text-[#1A2236]">Languages have limits.</strong> You choose one language or a set, and some cannot be combined.</li>
              <li><strong className="text-[#1A2236]">Website voice is separate.</strong> A browser voice widget lets visitors talk without a phone number. HighLevel&rsquo;s article, last updated in January 2026, lists it in Labs with no call transfer and no recording.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If those limits rule it out,{' '}
              <Link href="/blog/gohighlevel-voice-ai-vs-vapi-vs-retell" className="text-[#0E9BF0] hover:underline">compare Voice AI with Vapi and Retell</Link>.{' '}
              To build an agent yourself, follow our{' '}
              <Link href="/blog/gohighlevel-voice-ai" className="text-[#0E9BF0] hover:underline">GoHighLevel Voice AI setup guide</Link>.{' '}
              For help with routing, transfers and testing, see our{' '}
              <Link href="/services/ai-voice-agent" className="text-[#0E9BF0] hover:underline">Voice AI agent setup</Link> service.
            </p>

            <h2 id="voice-ai-outbound" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can Voice AI make outbound calls?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Yes. Outbound calls are placed by a workflow, using an action called Voice AI Outbound Call. HighLevel applies firm limits:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Calls go only to supported numbers in your account&rsquo;s own country.</li>
              <li>Calls are placed between 8 AM and 8 PM, based on the time zone of the contact&rsquo;s number.</li>
              <li>Each number can be called once a day, and up to 14 times in 14 days.</li>
              <li>Each location can place up to 10 calls a minute and 5,000 a day.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Consent is your job. HighLevel says it does not check a contact&rsquo;s consent before Voice AI calls them. Opt-outs and Do Not Disturb preferences are also yours to manage. In the United States, the FCC treats AI-generated voices as artificial voices under the TCPA, so these calls need prior consent unless an exemption applies. This is general information, not legal advice. For most businesses, a text to someone who agreed to receive one is an easier first step than an AI phone call.
            </p>

            <h2 id="compared" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Conversation AI vs Voice AI vs AI Employee compared
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In a GoHighLevel Conversation AI vs Voice AI comparison, the main difference is the channel. AI Employee has no features of its own in most of these rows, because it works through the two agents. Its column shows what the plan changes.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 3: The two agents and the plan, side by side
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Point</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Conversation AI</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Voice AI</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">AI Employee</th>
                  </tr>
                </thead>
                <tbody>
                  {comparedTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.point}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.convo}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.voice}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.emp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Three rows need more explanation, because the same word means different things.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Handover.</strong> In chat, Human Handover can assign a team member, add a tag, create a task and pause the bot. The person can reply later. If nobody is assigned, the conversation waits until someone claims it. HighLevel also says the feature may need to be switched on in Labs. On the phone, the caller is transferred there and then, so someone must be free to answer. If you want an alert while the bot carries on, see{' '}
              <Link href="/blog/notify-human-gohighlevel-conversation-ai" className="text-[#0E9BF0] hover:underline">how to notify a person without stopping Conversation AI</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Booking.</strong> Both agents can book into HighLevel calendars, but not in the same way. Conversation AI supports rescheduling and cancelling when you enable them. Bots built from a written prompt can also use several calendars or HighLevel&rsquo;s Services calendars. Voice AI can use one or several calendars, but not Services, and its booking article does not mention rescheduling or cancelling. Our guide shows how to{' '}
              <Link href="/blog/gohighlevel-ai-appointment-booking" className="text-[#0E9BF0] hover:underline">set up AI appointment booking</Link>{' '}
              for both.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Outbound.</strong> Conversation AI skips contacts marked Do Not Disturb. With Voice AI, HighLevel leaves those checks to you.
            </p>

            <h2 id="pricing" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How much do they cost, and is AI Employee worth it?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel AI Employee pricing is $50 a month for Growth or $97 a month for Unlimited, per sub-account. You do not need either plan to use the agents. At low or moderate volumes, paying per use can cost less. Unlimited starts to make sense when an account is busy.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">There are three ways to pay for the two agents:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Pay-per-use:</strong> no monthly AI fee. You pay for what each agent uses. This works on the $97, $297 and $497 agency plans.</li>
              <li><strong className="text-[#1A2236]">AI Employee Growth, $50:</strong> 1,000 Conversation AI responses and 100 Voice AI minutes.</li>
              <li><strong className="text-[#1A2236]">AI Employee Unlimited, $97:</strong> both agents, under fair use.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The $20 Starter plan is not a fourth route for chat or calls. It pays for assistants such as Ask AI, and only agencies on the $497 plan can buy it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">What does Conversation AI cost without a plan?</strong> GoHighLevel conversational AI pricing is based on tokens, not on a fixed price per message. Tokens are small pieces of text that the AI reads and writes. You pay for both.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              At the time of checking, GPT-6 Sol, the default model for new prompt-based bots, cost $2.00 per million tokens read and $10.00 per million written. Longer instructions, more Knowledge Base content and longer chats all use more tokens. That is why two businesses with the same number of replies can get different bills.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              HighLevel does not publish an average cost per reply. For the examples below we assumed:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>A light reply: 3,000 tokens read and 150 written, which costs $0.0075.</li>
              <li>A heavy reply: 8,000 tokens read and 250 written, which costs $0.0185.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Voice AI is priced by the minute. With the cheapest voice it costs $0.06 a minute: $0.045 for the call engine and $0.015 for the voice. Tokens and phone charges are added on top. Our separate guide covers{' '}
              <Link href="/blog/gohighlevel-voice-ai-pricing" className="text-[#0E9BF0] hover:underline">Voice AI costs per minute</Link>{' '}
              for every voice and model.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              <strong className="text-[#1A2236]">When does Unlimited cost less?</strong> Unlimited costs less when your pay-per-use AI charges would pass $97 a month. Phone charges are the same on every route, so you can leave them out of that test.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              These are illustrative calculations, not quotes. They use:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>our assumed light and heavy replies on GPT-6 Sol</li>
              <li>the cheapest voice, in whole minutes</li>
              <li>US inbound calls at $0.01165 a minute, and one local number at $1.15 a month, from HighLevel&rsquo;s phone pricing guide</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              They leave out your agency plan, SMS and carrier fees, WhatsApp fees, Voice AI tokens, setup and tax. Leaving out Voice AI tokens makes pay-per-use, and extra minutes on Growth, look slightly cheaper than they would be.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 4: Small business, 300 replies and 100 call minutes a month
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Cost</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay-per-use</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Growth</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Unlimited</th>
                  </tr>
                </thead>
                <tbody>
                  {smallBizTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.cost}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ppu}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.growth}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.unlimited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Pay-per-use is cheapest. At this level, the business uses far less than either plan charges for. This is also the best-value starting point for most solo service businesses.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 5: Busy business, 8,000 replies and 2,000 call minutes a month
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Cost</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pay-per-use</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Growth, extra usage on</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Unlimited</th>
                  </tr>
                </thead>
                <tbody>
                  {busyBizTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.cost}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ppu}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.growth}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.unlimited}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Unlimited is cheapest here, provided the account stays within fair use.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In between, at 1,500 replies and 500 minutes, pay-per-use still came out lowest: $48.23 to $64.73, against $84.73 to $90.23 on Growth and $103.98 on Unlimited.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              On our assumptions, Unlimited overtakes pay-per-use at either of these levels:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>about 1,617 call minutes a month, if you use Voice AI alone</li>
              <li>about 5,240 to 12,930 replies a month, if you use Conversation AI alone</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              What would change the answer? A premium voice, a more expensive model or longer prompts all raise pay-per-use costs, so Unlimited pays off sooner. A cheaper model does the opposite.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              So who is Growth for? In our examples its full chat and voice allowance is worth about $13.50 to $24.50, which is less than the $50 fee. It makes more sense if you will also use Reviews AI, Managed Agents, a premium voice or the larger Ask AI allowance.
            </p>

            <h2 id="additional-costs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What additional costs should you consider?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Plan for these on top of any AI Employee plan, including Unlimited:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Phone: the number, plus each call minute. Part minutes are rounded up.</li>
              <li>SMS: $0.00747 per message segment in the US and Canada, sent or received, plus carrier fees.</li>
              <li>WhatsApp: $10 a month per sub-account, plus message charges.</li>
              <li>Workflow AI: $0.01 each time a premium AI action runs.</li>
              <li>Setup and upkeep: your own time or a provider&rsquo;s fee.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              One HighLevel marketing page says AI Employee has &ldquo;no extra charges or hidden fees&rdquo;. Its help pages are clearer: phone charges apply even when Unlimited covers the AI side of the call. Budget from the help pages.
            </p>

            <h2 id="using-both" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When should you use Conversation AI and Voice AI together?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use both when customers call, write, or when a phone call often needs a written follow-up. The agents are built separately. Workflows, triggers and contact fields are what join them.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Here is one way to connect them with documented features:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>A customer calls. Your team&rsquo;s phones ring first.</li>
              <li>Voice AI answers as the backup. It asks why they are calling and saves the key answers to contact fields.</li>
              <li>The call ends. Conversation AI&rsquo;s &ldquo;Call completed&rdquo; trigger starts the follow-up.</li>
              <li>Conversation AI sends an SMS, if the contact has agreed to texts. It handles the replies.</li>
              <li>A person takes over when needed. Human Handover assigns a named team member and creates a task.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <em>One way to join Voice AI and Conversation AI. Every arrow is something you set up and test. A plan does not connect them for you.</em>
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Do not assume shared memory. Save key answers in contact fields so the team and your workflows can use them. Do not assume the agents share a memory. They can use the same contacts, calendars and Knowledge Base content, but we found no HighLevel page saying that one agent knows what was said to the other. If the follow-up depends on something from the call, save it in a contact field, then test whether your text agent uses it properly.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              So, which one do you need?
            </h2>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Customers write to you: use Conversation AI.</li>
              <li>Customers call you: use Voice AI.</li>
              <li>They do both: use both agents, and join them with workflows.</li>
              <li>You are deciding how to pay: start with pay-per-use and a spending limit. After a month, compare your real AI charges with the $50 and $97 plans.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A GHL AI Employee plan may be the right way to pay. It will not choose the task, write the instructions or connect the channels for you.
            </p>

            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <details key={index} className="group border-b border-[rgba(28,35,33,0.08)]">
                  <summary className="flex justify-between items-center cursor-pointer list-none py-4 text-[0.92rem] font-semibold text-[#1A2236] hover:text-[#0E9BF0] transition-colors">
                    {faq.q}
                    <ChevronDown className="w-4 h-4 text-[#8A9BB0] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-sm text-[#5C6880] leading-relaxed pb-4">{faq.a}</p>
                </details>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Not sure whether you need chat, phone or both?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Tell us the one task you want to hand over. We will tell you which GoHighLevel agent fits, what has to be set up and what will drive your monthly cost.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Talk to GHL Scale Up about your AI setup
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                  <Phone className="w-4 h-4" />
                  Book a Call
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/missed-call-recovery-system" className="text-sm text-[#0E9BF0] hover:underline">Missed Call Recovery System &rarr;</Link>
                <Link href="/blog/gohighlevel-conversational-ai-data-storage" className="text-sm text-[#0E9BF0] hover:underline">Conversation AI Data Storage &rarr;</Link>
                <Link href="/blog/gohighlevel-voice-ai-vs-vapi-vs-retell" className="text-sm text-[#0E9BF0] hover:underline">Voice AI vs Vapi vs Retell &rarr;</Link>
                <Link href="/blog/gohighlevel-voice-ai" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Voice AI Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-voice-ai-pricing" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Voice AI Pricing &rarr;</Link>
                <Link href="/blog/notify-human-gohighlevel-conversation-ai" className="text-sm text-[#0E9BF0] hover:underline">Notify a Human Without Stopping Conversation AI &rarr;</Link>
                <Link href="/blog/gohighlevel-ai-appointment-booking" className="text-sm text-[#0E9BF0] hover:underline">AI Appointment Booking &rarr;</Link>
                <Link href="/blog/gohighlevel-plan-for-saas-mode" className="text-sm text-[#0E9BF0] hover:underline">Which Agency Plan Allows Rebilling &rarr;</Link>
              </div>
            </div>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">Radhika Agrawal</div>
                  <div className="text-xs text-[#5C6880]">VP Growth and Marketing, GHL Scale Up</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                Prices checked 27 December 2026. HighLevel updates its product and documentation often, so confirm menu paths in your own account. This article is general information, not legal advice.
              </p>
              <Link href="/" className="text-[#0E9BF0] text-xs hover:underline mt-2 inline-block">ghlscaleup.com</Link>
            </div>
          </main>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{
        __html: `
          const progressBar = document.getElementById('progress-bar');
          if (progressBar) {
            window.addEventListener('scroll', () => {
              const scrollTop = window.scrollY;
              const docHeight = document.documentElement.scrollHeight - window.innerHeight;
              const progress = (scrollTop / docHeight) * 100;
              progressBar.style.width = Math.min(progress, 100) + '%';
            });
          }
        `
      }} />
    </>
  );
}