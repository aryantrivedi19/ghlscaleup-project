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

export default function GHLRealEstateExpertClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-real-estate-needs',
      'lead-sources',
      'lead-assignment',
      'pipelines',
      'mls-idx',
      'follow-up',
      'provider-types',
      'va-question',
      'specialist-vs-general',
      'which-provider',
      'implementation-includes',
      'five-scenarios',
      'scenario-1',
      'scenario-2',
      'scenario-3',
      'scenario-4',
      'scenario-5',
      'keep-demo-fair',
      'check-experience',
      'questions-to-ask',
      'what-provider-asks',
      'cost',
      'smaller-team',
      'red-flags',
      'verify-handover',
      'specialist-team',
      'faq',
      'closing-cta',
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
    { id: 'what-real-estate-needs', title: 'What a real estate team needs from a setup' },
    { id: 'lead-sources', title: 'Lead sources and lead capture' },
    { id: 'lead-assignment', title: 'Lead assignment and agent routing' },
    { id: 'pipelines', title: 'Pipelines for buyers, sellers and rentals' },
    { id: 'mls-idx', title: 'MLS, IDX and property listing connections' },
    { id: 'follow-up', title: 'Follow-up, viewing bookings and reporting' },
    { id: 'provider-types', title: 'Freelancer, consultant, agency, developer or VA?' },
    { id: 'va-question', title: 'Can a GoHighLevel VA set up a real estate CRM?' },
    { id: 'specialist-vs-general', title: 'Real estate specialist or general CRM consultant?' },
    { id: 'which-provider', title: 'Which provider fits your situation?' },
    { id: 'implementation-includes', title: 'What should an implementation include?' },
    { id: 'five-scenarios', title: 'Test each provider with these five scenarios' },
    { id: 'scenario-1', title: 'Scenario 1: A new buyer enquiry arrives' },
    { id: 'scenario-2', title: 'Scenario 2: No assignment rule matches' },
    { id: 'scenario-3', title: 'Scenario 3: The assigned agent doesn\u2019t respond' },
    { id: 'scenario-4', title: 'Scenario 4: An existing client returns' },
    { id: 'scenario-5', title: 'Scenario 5: A viewing is rescheduled and then cancelled' },
    { id: 'keep-demo-fair', title: 'Keep the demo fair' },
    { id: 'check-experience', title: 'How to check a real estate expert\u2019s experience' },
    { id: 'questions-to-ask', title: 'Questions to ask before hiring a provider' },
    { id: 'what-provider-asks', title: 'What should a good provider ask you?' },
    { id: 'cost', title: 'What affects the cost of setting up?' },
    { id: 'smaller-team', title: 'How can a smaller team control initial cost?' },
    { id: 'red-flags', title: 'Red flags when choosing a provider' },
    { id: 'verify-handover', title: 'How to verify the setup before handover' },
    { id: 'specialist-team', title: 'When should you hire a specialist team?' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const leadSourceTable = [
    { source: 'Website, property enquiry and valuation forms', connection: 'Native if built in HighLevel. Outside forms need an integration', ask: 'Is the property reference saved with the lead?' },
    { source: 'Facebook and Instagram lead forms', connection: 'Native once the Facebook Page is connected and the fields are mapped', ask: 'What happens when we launch a new form?' },
    { source: 'Google lead forms', connection: 'Native once the form is enabled and mapped', ask: 'Who has access to our Google Ads account?' },
    { source: 'Phone calls', connection: 'Native, with routing to configure', ask: 'Who rings first, and what happens if nobody answers?' },
    { source: 'Website chat', connection: 'Native once the widget is installed and set to live chat', ask: 'Who owns a new chat?' },
    { source: 'WhatsApp', connection: 'Native paid add-on that must be connected', ask: 'Who handles setup and message templates?' },
    { source: 'Property portals such as Zillow', connection: 'Third-party or custom', ask: 'Which tool do you use, who pays for it and who notices if it stops?' },
    { source: 'Open house registrations', connection: 'A form on a shared device', ask: 'How do you stop one visitor\u2019s details overwriting another\u2019s?' },
    { source: 'Referrals', connection: 'Manual entry or a form', ask: 'Where is the referrer recorded?' },
  ];

  const providerTypeTable = [
    { type: 'Freelancer', best: 'A defined setup or repair', strength: 'Direct contact with the builder', verify: 'Routing work they have built, and cover if they are away' },
    { type: 'GoHighLevel consultant', best: 'An unclear process or a messy account', strength: 'Planning and design', verify: 'Whether they build, or only advise' },
    { type: 'Implementation agency', best: 'A full setup with several parts', strength: 'A wider mix of skills', verify: 'Who does the work, and a real estate example' },
    { type: 'Developer', best: 'Custom API or unusual connections', strength: 'Code and data handling', verify: 'Who designs the sales process and maintains the code' },
    { type: 'Virtual assistant', best: 'Defined setup tasks and daily upkeep', strength: 'Regular, ongoing hours', verify: 'Work they completed unaided, and who reviews it' },
    { type: 'White-label team', best: 'Agencies serving real estate clients', strength: 'Repeatable delivery under your brand', verify: 'Exclusions, and who supports the end client' },
    { type: 'In-house team', best: 'Long-term ownership', strength: 'Knows your agents and process', verify: 'Time, training and cover if one person leaves' },
  ];

  const situationTable = [
    { situation: 'Solo agent, one or two lead sources', consider: 'Freelancer, VA or your own setup from a template', why: 'There is little routing to design' },
    { situation: 'Small team, simple process', consider: 'Freelancer or small agency', why: 'The work is easy to define and check' },
    { situation: 'Several sources and routing rules', consider: 'Implementation agency, or a freelancer with proof', why: 'Failures tend to happen between steps' },
    { situation: 'Brokerage with multiple agents and offices', consider: 'Implementation agency with multi-location experience', why: 'Account structure and access are hard to change later' },
    { situation: 'Unusual portal, IDX or internal system', consider: 'Developer, plus someone who owns the process', why: "Code alone won't design your sales process" },
    { situation: 'Existing account with serious problems', consider: 'Consultant or agency, starting with a review', why: 'Nobody can price it properly before looking' },
    { situation: 'System works, daily tasks are slipping', consider: 'VA or in-house administrator', why: 'This is operations, not implementation' },
    { situation: 'Agency with several real estate clients', consider: 'White-label team or in-house builder', why: 'You need the same quality each time' },
  ];

  const deliverablesTable = [
    { n: 1, deliverable: 'Discovery', does: 'Maps sources, agents, stages and exceptions', receive: 'Written scope with exclusions', check: 'It describes your process correctly' },
    { n: 2, deliverable: 'Audit of your current CRM (depends)', does: 'Reviews data, workflows, numbers and access', receive: 'A keep, fix or remove list', check: 'Findings name real items in your account' },
    { n: 3, deliverable: 'Account and users', does: 'Sets up structure, roles and limits', receive: 'User and permission list', check: 'Log in as an agent and as a manager' },
    { n: 4, deliverable: 'Pipelines', does: 'Turns your process into stages', receive: 'Stage names and entry rules', check: 'Move a test deal from start to finish' },
    { n: 5, deliverable: 'Fields and contacts', does: 'Defines the data that routing and reports need', receive: 'Field list with purposes', check: 'One test contact shows every value' },
    { n: 6, deliverable: 'Lead sources', does: 'Connects and maps each live source', receive: 'Source list with method and owner', check: 'One test lead from each source' },
    { n: 7, deliverable: 'Lead assignment (teams)', does: 'Builds rules, a fallback and escalation', receive: 'Routing table in plain English', check: 'Ask for the result of every rule' },
    { n: 8, deliverable: 'Workflows', does: 'Builds follow-up and stop conditions', receive: 'List or diagram of workflows', check: 'A reply stops the right messages' },
    { n: 9, deliverable: 'Calendars (if you book viewings)', does: 'Sets availability, owners and reminders', receive: 'Booking links and rules', check: 'Book, move and cancel a viewing' },
    { n: 10, deliverable: 'Communication channels', does: 'Sets up domain, numbers and registration', receive: 'Status of each channel', check: 'Messages reach real devices' },
    { n: 11, deliverable: 'Reporting', does: 'Agrees definitions, then builds', receive: 'Dashboard with definitions', check: 'Totals match the test records' },
    { n: 12, deliverable: 'Testing', does: 'Tests normal and failure cases', receive: 'Dated test log', check: 'Repeat a few tests yourself' },
    { n: 13, deliverable: 'Training', does: 'Trains agents and administrators separately', receive: 'Sessions, plus recordings if agreed', check: 'An agent completes a task alone' },
    { n: 14, deliverable: 'Handover', does: 'Documents the build and connected services', receive: 'Notes, access list and open issues', check: 'A second person can follow it' },
    { n: 15, deliverable: 'Support after launch (depends)', does: 'Defines fixes, changes and response times', receive: 'Written support terms', check: 'You know what week one covers' },
  ];

  const fiveScenarioTable = [
    { n: 1, scenario: 'A new buyer enquiry arrives', ask: 'A form for one area, then the contact, deal, agent and alert', good: 'Correct details, one deal, right agent, alert received', reveals: 'Basic build quality' },
    { n: 2, scenario: 'No assignment rule matches', ask: 'An enquiry from an area nobody covers', good: 'A named person gets the lead and knows why', reveals: 'Whether they plan for failure' },
    { n: 3, scenario: 'The agent doesn\u2019t respond', ask: 'The agreed time passes with no reply', good: 'A reminder, then the next step you agreed', reveals: 'How they design escalation' },
    { n: 4, scenario: 'An existing client returns', ask: 'A known contact enquires again or books a viewing', good: 'A clear rule for the agent, the deal and the calendar', reveals: 'Whether they understand ownership and duplicates' },
    { n: 5, scenario: 'A viewing moves, then is cancelled', ask: 'One booking rescheduled, then cancelled', good: 'Old reminders stop and the agent is told each time', reveals: 'Whether they understand appointment logic' },
  ];

  const claimTable = [
    { claim: 'We specialise in real estate', weak: 'A property photo and an industry page', strong: 'A walkthrough of a real estate build with private data hidden' },
    { claim: '200 projects completed', weak: 'A number on a website', strong: 'Two similar projects and a client you can speak to' },
    { claim: 'We tripled conversions', weak: 'A percentage alone', strong: 'Time period, sample size, starting point and what else changed' },
    { claim: 'Certified', weak: 'A badge image', strong: 'A current credential you can check, plus the demo' },
    { claim: 'Fully tested', weak: 'The phrase itself', strong: 'A dated test log showing failures and fixes' },
    { claim: 'Ongoing support / 24/7 support', weak: '', strong: 'Hours, response time, what is covered and the end date' },
  ];

  const questionTable = [
    { n: 1, q: 'Have you configured GoHighLevel for a real estate business? Can you show it?', strong: 'A specific example, their part in it and what was left out' },
    { n: 2, q: 'How would you send leads to different agents?', strong: 'Questions about areas, sources and hours before an answer' },
    { n: 3, q: 'What happens if no rule matches or the agent doesn\u2019t respond?', strong: 'A named fallback, a time limit and an alert' },
    { n: 4, q: 'How would you structure our pipelines?', strong: 'Separate pipelines only where the steps differ' },
    { n: 5, q: 'Which connections are native, third-party or custom?', strong: 'A list with costs and who maintains each one' },
    { n: 6, q: 'How will you test it, and what evidence will we receive?', strong: 'A test log and your own sign-off' },
    { n: 7, q: 'Who owns the account, phone numbers, domain, workflows and data?', strong: 'You do, or the exception is explained in writing' },
    { n: 8, q: 'What is excluded, and how are changes priced?', strong: 'A list and a written change process' },
  ];

  const evidenceTable = [
    { area: 'Lead sources', evidence: 'One dated test for each live source' },
    { area: 'Repeat enquiries', evidence: 'A second enquiry from the same person, with no unwanted duplicate' },
    { area: 'Assignment', evidence: 'A result for every rule and for the fallback' },
    { area: 'Pipelines', evidence: 'One buyer deal and one seller deal moved through each stage' },
    { area: 'Notifications', evidence: 'Confirmation from the agents who should have received them' },
    { area: 'Follow-up', evidence: 'A reply, an opt-out and a closed deal each stop the right messages' },
    { area: 'Viewings', evidence: 'A booking, a reschedule, a cancellation and a no-show' },
    { area: 'Reporting', evidence: 'Dashboard totals compared with the test records' },
    { area: 'Permissions', evidence: 'What an agent and a manager each see when logged in' },
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance on choosing a provider.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Real Estate Expert</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Real Estate</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Hire Guide</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            Who Can Set Up GoHighLevel for a Real Estate Team? How to Compare Providers
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 24 December 2026</span> &middot; HighLevel documentation checked on 26 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              A freelancer, consultant, implementation agency, developer, virtual assistant (VA), white-label team or trained employee can set up GoHighLevel for a real estate team. The right choice depends on your lead sources, how leads reach agents, what must connect, how complex the workflows are and who will maintain the account. Job titles won&rsquo;t tell you who is a capable GoHighLevel real estate expert. A demonstration will. Ask each shortlisted provider to show the same five real estate situations in a test account, then compare what you see.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              Book a Free Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#five-scenarios"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the Five Scenarios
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
                  src="/blog/gohighlevel-real-estate-provider-demo.png"
                  alt="Five situations to ask a GoHighLevel provider to demonstrate for a real estate team: new enquiry, no rule match, no agent response, returning client and changed viewing"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Five situations to ask a GoHighLevel provider to demonstrate for a real estate team: new enquiry, no rule match, no agent response, returning client and changed viewing</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Those five situations are the core of this guide: a new buyer enquiry, a lead no rule covers, an agent who doesn&rsquo;t respond, a returning client, and a viewing that moves and is then cancelled. You can copy that section and send it to every provider on your list.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]">
                <strong>Disclosure:</strong> GHL Scale Up publishes this guide and sells GoHighLevel implementation, including for real estate. We say below when you may not need a company like ours. This is not a ranking of providers.
              </p>
            </div>

            <h2 id="what-real-estate-needs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does a real estate team need from a GoHighLevel setup?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A real estate team needs every enquiry captured, given to the right agent, followed up and carried through to a viewing, with someone alerted when a step fails. That is what you are buying. The software supplies the parts, and the provider decides how they fit your team.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Follow one buyer. She fills in a form about a flat on a Sunday evening. The system should save her details and the property, choose an agent, tell that agent, acknowledge her enquiry and help her book a viewing. A useful GoHighLevel real estate CRM is that chain working from end to end.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you are still deciding whether the platform suits you, read{' '}
              <Link href="/blog/gohighlevel-for-real-estate" className="text-[#0E9BF0] hover:underline">how real estate agents use GoHighLevel</Link>{' '}
              first. This guide assumes you are choosing who builds it.
            </p>

            <h2 id="lead-sources" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Lead sources and lead capture
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Your provider should list every place an enquiry can come from and say how each one connects. &ldquo;Native&rdquo; means HighLevel builds the connection, although someone still has to set it up. &ldquo;Third-party&rdquo; means another product sits in between. &ldquo;Custom&rdquo; means code or API work.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Lead source</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Likely connection</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to ask</th>
                  </tr>
                </thead>
                <tbody>
                  {leadSourceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.source}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.connection}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ask}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Two of these catch teams out. Without a filter, HighLevel&rsquo;s Facebook trigger can fire for any lead form on any connected Page, so a seller campaign could start your buyer follow-up. If ads are a major source for you, our guide to{' '}
              <Link href="/blog/facebook-lead-ads-not-showing-in-gohighlevel" className="text-[#0E9BF0] hover:underline">tracing a Facebook test lead</Link>{' '}
              shows where they go missing. On a shared open house tablet, HighLevel warns that saved form data can update the wrong contact record.
            </p>

            <h2 id="lead-assignment" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Lead assignment and agent routing
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Lead assignment means giving each enquiry an owner. A solo agent hardly needs it. A team may need to route by area, property type, lead source, office, working hours or an existing client relationship.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is where a common sales claim needs checking. HighLevel&rsquo;s Assign to User action can share leads equally or by a weighting you set. Its documentation does not mention agent availability, working hours or capacity. Round-robin calendars do check who is free, but they do that when someone books an appointment.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              So &ldquo;leads go to whoever is available&rdquo; may be achievable, but it is not something the assignment action is documented to do by itself. Ask what extra workflow logic or outside tool is involved. Rules based on area or property type are usually built with If/Else branches, which send a contact down different paths according to the data you captured. Every set of rules also needs a fallback: a named person who receives any lead that matches nothing.
            </p>

            <h2 id="pipelines" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Pipelines for buyers, sellers and rentals
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A pipeline shows how far a deal has progressed. A custom field stores a fact, such as price range, area or property type. &ldquo;Viewing booked&rdquo; is a stage. &ldquo;Three bedrooms&rdquo; is a field. Buyers and sellers usually go through different steps, so separate pipelines often make sense. Rentals may need their own if applications and checks are part of the process. If two types of client follow the same steps, one pipeline and a field to tell them apart is easier to run.
            </p>

            <h2 id="mls-idx" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              MLS, IDX and property listing connections
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel should not be bought as a real estate CRM with MLS integration built in. The official HighLevel pages we checked do not document native MLS or IDX property search. An IDX integration request opened on HighLevel&rsquo;s ideas board in May 2020 was still marked &ldquo;under review&rdquo; on 24 December 2026.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              An MLS (multiple listing service) is the shared database where brokers publish listings. IDX (internet data exchange) is the arrangement that lets approved websites display them. GoHighLevel manages the people and deals around those listings. You can also store property details in HighLevel using custom objects, which are your own record types. Many teams won&rsquo;t need them, and they are not a live listing feed. If you want an IDX website connected to the CRM, look for a provider who can name the IDX product, say who holds the MLS or IDX agreement and show exactly what passes across.
            </p>

            <h2 id="follow-up" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Follow-up, viewing bookings and reporting
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Good GoHighLevel real estate automation follows your team&rsquo;s actual process. Agree these points before anything is built:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Acknowledgement and alerts:</strong> what the client receives, what the agent receives and what happens out of hours.</li>
              <li><strong className="text-[#1A2236]">Reminders and nurture:</strong> how long follow-up runs, and what stops it when someone replies, books or buys elsewhere.</li>
              <li><strong className="text-[#1A2236]">Viewings:</strong> who can be booked, how much travel time is needed and what happens after a change or cancellation.</li>
              <li><strong className="text-[#1A2236]">Reporting:</strong> leads by source and agent, viewings, stage totals, and wins and losses.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A HighLevel calendar books time with your agent. It does not replace the showing tools some markets use, where agents request a showing from inside the MLS. Reports need planning too. HighLevel says its customisable dashboards are for the $297 plan and above. Its response-time widgets show zero until the service-level (SLA) setting is switched on. Tell the provider which numbers you need, then ask which plan and settings they depend on.
            </p>

            <h2 id="provider-types" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Freelancer, consultant, agency, developer or VA: who fits a real estate team?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              No provider type is always best. A simple setup may suit a freelancer or skilled VA, several offices often need a team, and an unusual connection may need a developer. Titles aren&rsquo;t regulated and many people cover more than one role, so use this table to build a shortlist, not to make the decision.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Best suited for</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Strength</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to verify</th>
                  </tr>
                </thead>
                <tbody>
                  {providerTypeTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.best}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.strength}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For more on each role, see our comparison of a{' '}
              <Link href="/blog/gohighlevel-consultant-vs-developer-vs-va" className="text-[#0E9BF0] hover:underline">consultant, developer or VA</Link>.
            </p>

            <h2 id="va-question" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Can a GoHighLevel VA set up a real estate CRM?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Yes, if the VA has the skills and the job is defined. An experienced GoHighLevel virtual assistant can configure pipelines, forms, calendars and workflows, then keep them running. Some design complete systems.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              What matters is that someone owns the overall design, any complex integrations and the final checks. That might be the VA, you or a specialist, but decide before work starts. If your system already works and the daily tasks are slipping, a{' '}
              <Link href="/services/virtual-assistant" className="text-[#0E9BF0] hover:underline">dedicated GoHighLevel virtual assistant</Link>{' '}
              may be all you need.
            </p>

            <h2 id="specialist-vs-general" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Real estate implementation specialist or general CRM consultant?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Choose a general CRM consultant when your main problem is process, data quality or getting agents to use a system. Choose a GoHighLevel implementation specialist when the process is clear and you need it built.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The risk with a generalist is the platform detail. A CRM implementation consultant may design a sensible routing plan without knowing what HighLevel&rsquo;s assignment action can and can&rsquo;t do. Give them the same five-scenario demo. If they can&rsquo;t build it, pair them with someone who can.
            </p>

            <h2 id="which-provider" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which provider fits your situation?
            </h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Your situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Consider first</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {situationTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.consider}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If two options both fit, the choice between an{' '}
              <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-[#0E9BF0] hover:underline">agency or freelancer</Link>{' '}
              usually depends on how many skills you need and what happens if one person is unavailable. If your account is half-built, find out who can{' '}
              <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-[#0E9BF0] hover:underline">take over an unfinished setup</Link>{' '}
              before paying for a rebuild.
            </p>

            <h2 id="implementation-includes" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What should a real estate GoHighLevel implementation include?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A real estate GoHighLevel implementation should include discovery, the build, testing, training and handover, with something you can check at each stage. A real estate CRM implementation proposal that says only &ldquo;CRM and automations&rdquo; can&rsquo;t be compared with another.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use the table to read a proposal line by line. Items marked &ldquo;depends&rdquo; are not needed by everyone.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Deliverable</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What the provider does</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you receive</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How you check it</th>
                  </tr>
                </thead>
                <tbody>
                  {deliverablesTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.n}. {row.deliverable}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.does}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.receive}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Data migration, AI voice or chat, an IDX website and custom code are separate extras. Many teams don&rsquo;t need any of them at launch. For item 10, messaging in the US and Canada generally requires sender registration, so texting isn&rsquo;t ready the day the account is created. As one example of this scope, GHL Scale Up&rsquo;s{' '}
              <Link href="/services/gohighlevel-for-real-estate" className="text-[#0E9BF0] hover:underline">GoHighLevel setup for real estate teams</Link>{' '}
              covers discovery, design, build, testing and training.
            </p>

            <h2 id="five-scenarios" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test each provider with these five real estate scenarios
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              To check a provider&rsquo;s practical ability, ask them to demonstrate five situations in a test account with invented contacts. A portfolio shows that something was built. A demo shows whether the person in front of you understands what happens when a normal day goes wrong.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Send every shortlisted provider the same table before the call. Allow 30 to 45 minutes. That is our suggestion, not an industry standard.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Scenario</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Ask them to show</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What good looks like</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it reveals</th>
                  </tr>
                </thead>
                <tbody>
                  {fiveScenarioTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.n}. {row.scenario}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ask}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.good}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.reveals}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 id="scenario-1" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Scenario 1: A new buyer enquiry arrives</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Ask the provider to submit a form for one area and follow it through. You should see five things: the contact record, the details in the right fields, an opportunity (HighLevel&rsquo;s name for a deal), the correct agent and an alert that arrives.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Watch how the contact and the deal are explained. They are separate records. A contact is the person, and an opportunity is one possible transaction. A provider who treats them as the same thing will struggle with scenario 4. Then ask them to run it again as a seller. The provider who can configure both buyer and seller lead workflows should show a different path, not the same messages with a new title.
            </p>

            <h3 id="scenario-2" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Scenario 2: No assignment rule matches</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Now ask for an enquiry from an area nobody covers. This is the most revealing test, because the failure can be silent.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Here is a hypothetical example. A team has rules for North, South and Riverside. A buyer types &ldquo;Hillcrest&rdquo;. No rule matches, so the lead has no owner. The next step is meant to alert the assigned agent, but there isn&rsquo;t one. For email and SMS, HighLevel says its Internal Notification action skips the step and the workflow continues. The buyer may still get a friendly automatic reply while nobody on the team knows she exists.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A strong provider will show you the fallback: who receives the lead, how they are told and how the gap in the rules gets noticed and fixed. HighLevel&rsquo;s If/Else action has a &ldquo;None&rdquo; branch for contacts that meet no condition, which is one natural place to build it. A weak answer is &ldquo;that won&rsquo;t happen&rdquo;.
            </p>

            <h3 id="scenario-3" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Scenario 3: The assigned agent doesn&rsquo;t respond</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Ask what happens when the agent does nothing. The provider can shorten the timer for the demo.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel has a building block for this. Its Wait action can pause until a user replies or a time limit passes, with escalation steps on the time-limit path. What follows is your decision: a reminder, a manager alert, reassignment or a mix.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A good provider will ask for your policy before suggesting one. How long is reasonable at 2 pm, and at 10 pm? Does the lead move, or does a manager step in? They should also ask what counts as a response. A reply sent through HighLevel can be tracked, but a call from an agent&rsquo;s personal phone may not appear unless someone records it.
            </p>

            <h3 id="scenario-4" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Scenario 4: An existing client returns</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Ask the provider to use a contact who already has an agent. Submit a second enquiry, then book a viewing. Listen for four answers:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Is the contact updated or duplicated? HighLevel matches on email or phone, depending on the account&rsquo;s settings.</li>
              <li>Is a new deal created? Last year&rsquo;s buyer who now wants to sell probably needs a second opportunity. This isn&rsquo;t automatic in every setup. It depends on the multiple opportunities setting and how the workflow was built.</li>
              <li>Does the client keep their agent? If the &ldquo;Only Apply to Unassigned Contacts&rdquo; option is off, Assign to User can give an existing client to someone new.</li>
              <li>Who takes the viewing? A calendar can favour the contact&rsquo;s assigned user, but only if that agent is on the calendar and the form comes first in the booking widget.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              There is no single correct design. You are looking for someone who raises these choices before your agents argue over a client.
            </p>

            <h3 id="scenario-5" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Scenario 5: A viewing is rescheduled and then cancelled</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Ask for one booking, one change of time and one cancellation. Check that the old reminder doesn&rsquo;t go out, the agent hears about both changes and the appointment status is right at the end.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s Appointment Status trigger treats a rescheduled appointment as a new one, so the contact goes through the workflow again from the start. A careful provider knows this and can show what stops the earlier reminders. They should also know that a rescheduled viewing can stay with the same agent or go back into rotation, depending on a calendar setting.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the client still gets &ldquo;See you at 3 pm&rdquo; for a viewing that no longer exists, you have learned something no portfolio would have told you.
            </p>

            <h2 id="keep-demo-fair" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Keep the demo fair
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Paying for a tailored demo is reasonable on a complex project. On a small one, a clear explanation and a relevant past build may be enough. Freelancers can use their own demo account. Nobody should show you another client&rsquo;s live data, and anyone willing to do so may treat yours the same way.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Score every provider on the same scale: 0 for no evidence, 1 for a clear explanation and 2 for a demonstration or document. Cover process understanding, relevant experience, the five scenarios, technical clarity, testing, handover, ownership, support, and scope and exclusions. The number helps you compare. It isn&rsquo;t a pass mark.
            </p>

            <h2 id="check-experience" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to check a GoHighLevel real estate expert&rsquo;s experience and credentials
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Check claims by asking for the evidence behind them. Most marketing claims aren&rsquo;t false, only incomplete.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Provider claim</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Weak evidence</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Stronger evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {claimTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.claim}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.weak}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.strong}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Certification needs care because the scheme is changing. HighLevel set 4 January 2027 as the closing date for its paid Certified Admin Program and that programme&rsquo;s directory. The HighLevel Partner Network replaces it, and its partners must pass exams and complete onboarding. HighLevel says original certifications stay recognised, so an older certificate isn&rsquo;t a false claim. Ask what it covers and when it was earned. The Partner Network pages we checked name no real estate credential. A GoHighLevel specialist with a certificate has shown product knowledge, which is useful, but it doesn&rsquo;t prove they can route leads across your offices.
            </p>

            <h2 id="questions-to-ask" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Questions to ask before hiring a GoHighLevel provider
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Start with eight questions. They cover the areas where projects most often become expensive or hard to leave.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">A strong answer includes</th>
                  </tr>
                </thead>
                <tbody>
                  {questionTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.n}. {row.q}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.strong}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              If a provider passes those, use whichever of these apply:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Who will do the work each day?</li>
              <li>What training and documents will we receive?</li>
              <li>What happens if something breaks after launch?</li>
              <li>How will our existing data move, and what won&rsquo;t move?</li>
              <li>What access do you need, and when will it be removed?</li>
              <li>What do you need from us, and by when?</li>
              <li>How will existing clients keep their current agent?</li>
              <li>Which HighLevel plan does this design need?</li>
              <li>Who records messaging consent and submits the registration?</li>
              <li>What would you advise us not to build in the first phase?</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The last question is a good test of judgement, because it asks the provider to sell you less. For questions that apply to any industry, use our{' '}
              <Link href="/blog/hiring-custom-gohighlevel-crm-builder" className="text-[#0E9BF0] hover:underline">general checklist for hiring a CRM builder</Link>.
            </p>

            <h2 id="what-provider-asks" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What should a good provider ask you?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              A good provider asks about your business before quoting. Have these answers ready:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Team:</strong> number of agents and offices, languages, working hours and who makes decisions.</li>
              <li><strong className="text-[#1A2236]">Leads:</strong> every source, your assignment rules and what happens to a lead today.</li>
              <li><strong className="text-[#1A2236]">Process:</strong> sales stages, how viewings are booked and which channels you use.</li>
              <li><strong className="text-[#1A2236]">Systems:</strong> your current CRM, the data to move and the reports you need.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Without this information, a quote is a guess about scope, and you may pay for the difference later as changes.
            </p>

            <h2 id="cost" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What affects the cost of setting up GoHighLevel for a real estate team?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel setup cost depends mainly on how many lead sources, routing rules, integrations and offices are involved, and on the state of your current data. We found no verified market average for a real estate setup. Published packages cover different work, so averaging them would mislead you.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Separate these costs before comparing anything:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">GoHighLevel subscription:</strong> paid to HighLevel, or to an agency that resells it. On 24 December 2026, HighLevel&rsquo;s pricing page listed monthly plans at $97, $297 and $497.</li>
              <li><strong className="text-[#1A2236]">Implementation fee:</strong> paid to your provider for the build.</li>
              <li><strong className="text-[#1A2236]">Usage:</strong> calls, texts, email and WhatsApp. WhatsApp was listed on the same date at $10 a month per enabled sub-account plus message charges. A sub-account is the separate workspace that holds your contacts, pipelines and users.</li>
              <li><strong className="text-[#1A2236]">Third-party software:</strong> an IDX product, Zapier or a showing tool.</li>
              <li><strong className="text-[#1A2236]">Custom development:</strong> the build, and the maintenance afterwards.</li>
              <li><strong className="text-[#1A2236]">Migration, training and ongoing support:</strong> sometimes included, often separate.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              You may be quoted by the hour, as a fixed project fee, per location, as a monthly retainer or as a custom price. Hourly work suits small or unclear jobs, but ask for a cap. A fixed fee suits a defined build, as long as the exclusions are written down. With per-location pricing, ask whether the second office costs less than the first. Agent count can matter less than the number of different rules. Ten agents sharing one rotation is simpler than four agents split by area, language and price band. The other main drivers are the condition of an existing account, data migration, custom integrations, reporting, training groups and the length of support.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">To compare quotes fairly:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Give every provider the same one-page brief.</li>
              <li>Separate one-time setup, monthly tools and ongoing support.</li>
              <li>Mark anything not mentioned as &ldquo;not included&rdquo; until it is confirmed in writing.</li>
              <li>Compare the first-year total, not only the setup fee.</li>
              <li>Ask what a smaller first phase would cost.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For general hourly and project rates, see{' '}
              <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-[#0E9BF0] hover:underline">what GoHighLevel experts charge</Link>.
            </p>

            <h2 id="smaller-team" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How can a smaller real estate team control its initial setup cost?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Cut the scope, not the testing. For a small brokerage, the best-value real estate CRM setup is often one that does less but works reliably. You might launch with your two busiest lead sources, one pipeline, simple assignment with a fallback and one booking calendar. Add nurture campaigns, extra pipelines or AI once agents use the system every day. The right starting point depends on where you lose leads now, so don&rsquo;t treat this as a standard package.
            </p>

            <h2 id="red-flags" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Red flags when choosing a GoHighLevel provider
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              One warning sign is a reason to ask more. Several together are a reason to walk away.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>A complete solution or fixed quote before any questions. The provider can&rsquo;t know the scope without asking about your lead sources and agents.</li>
              <li>&ldquo;MLS search is built in.&rdquo; Ask for the product name and the agreement behind it. If there isn&rsquo;t one, the claim doesn&rsquo;t hold.</li>
              <li>&ldquo;Leads automatically go to whoever is available.&rdquo; Ask how. The answer should describe a mechanism, not repeat the promise.</li>
              <li>Your account stays in their agency with no written exit terms. Moving a sub-account has conditions. By default, only an agency owner can request or complete a transfer, the receiving agency must approve it, and numbers held in Twilio don&rsquo;t move automatically.</li>
              <li>No mention of consent or registration when texting is included. The National Association of REALTORS advises US members to obtain prior express written consent before marketing calls or texts. Rules vary by location, so take legal advice on your own duties.</li>
              <li>Every integration is called &ldquo;native&rdquo;. You may find extra subscriptions, or custom code that nobody maintains, after launch.</li>
              <li>Guaranteed sales or response results. A provider controls the system, not your agents, prices or market.</li>
              <li>Shared logins. Without named users, you can&rsquo;t see who changed something or remove one person&rsquo;s access cleanly.</li>
              <li>No testing evidence or vague support terms. Both usually come to light when something breaks.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A template is not a red flag by itself. For a simple process, a good one saves money. The problem is a template installed without changing its stages, fields and routing to match how you work.
            </p>

            <h2 id="verify-handover" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to verify the setup before handover
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before you accept a GoHighLevel real estate setup, ask for evidence that each part was tested in your own account. The demo showed that the provider can do it. This shows that they did.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Area</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence to request</th>
                  </tr>
                </thead>
                <tbody>
                  {evidenceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.area}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Do the permissions check with a real agent login. HighLevel&rsquo;s Only Assigned Data setting limits what a user sees, but it applies to supported records, so don&rsquo;t assume it covers every screen.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use invented contacts for the rest. HighLevel&rsquo;s workflow tests perform real actions, including sending messages. For the detail, we have separate guides on how to{' '}
              <Link href="/blog/test-gohighlevel-appointment-reminders" className="text-[#0E9BF0] hover:underline">test bookings and reminders</Link>{' '}
              and{' '}
              <Link href="/blog/verify-migrated-deals-gohighlevel-pipeline-stages" className="text-[#0E9BF0] hover:underline">check migrated deals</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Then confirm the parts that aren&rsquo;t technical:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>Agents and administrators have been trained.</li>
              <li>Workflow notes and a routing table are in your hands.</li>
              <li>The account, domain, phone numbers and connected services are in your business&rsquo;s control, or the exception is in writing.</li>
              <li>Open issues are listed with an owner and a date.</li>
              <li>Support terms are signed, and the provider&rsquo;s access has an end date.</li>
            </ul>

            <h2 id="specialist-team" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When should you hire a specialist GoHighLevel implementation team?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Hire a specialist team when several parts must work together and a failure would cost you clients. Typical signs are multiple agents or offices, several lead sources, routing with exceptions, a move from another CRM, custom reporting, or an account that looks finished but doesn&rsquo;t work.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              You probably don&rsquo;t need one if you are a solo agent with a simple process, have only one or two lead sources, already have someone skilled in-house, or need regular admin help. If built-in listing search matters most, compare dedicated real estate platforms before hiring any GoHighLevel real estate expert.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GHL Scale Up works on the more complex end. For BLLR, a real estate brand with multiple locations, we created separate sub-accounts for each location, location-based property websites, and buyer and seller follow-up workflows. The{' '}
              <Link href="/case-studies/gohighlevel-multi-location-automation-property-website-real-estate" className="text-[#0E9BF0] hover:underline">BLLR case study</Link>{' '}
              describes the build but doesn&rsquo;t publish performance figures, so read it as evidence of scope, not results.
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

            <h2 id="closing-cta" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Choose the provider who can show you what happens when things go wrong
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The right provider can demonstrate how your leads will be captured, assigned, followed up and managed, including when the normal process fails. Write a one-page brief, shortlist two or three people, send them the same five scenarios and compare what they show you.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If your team needs a setup built around its own lead sources, agent structure and follow-up process,{' '}
              <Link href="/services/gohighlevel-for-real-estate" className="text-[#0E9BF0] hover:underline">explore GHL Scale Up&rsquo;s real estate implementation service</Link>.
            </p>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Need a GoHighLevel setup built around your real estate team?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you compare providers.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/services/gohighlevel-for-real-estate" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  GoHighLevel Setup for Real Estate Teams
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
                <Link href="/blog/gohighlevel-for-real-estate" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel for Real Estate Agents &rarr;</Link>
                <Link href="/blog/gohighlevel-consultant-vs-developer-vs-va" className="text-sm text-[#0E9BF0] hover:underline">Consultant vs Developer vs VA &rarr;</Link>
                <Link href="/blog/gohighlevel-agency-vs-freelancer" className="text-sm text-[#0E9BF0] hover:underline">Agency vs Freelancer &rarr;</Link>
                <Link href="/blog/hiring-custom-gohighlevel-crm-builder" className="text-sm text-[#0E9BF0] hover:underline">Hiring a Custom GoHighLevel CRM Builder &rarr;</Link>
                <Link href="/blog/how-much-does-it-cost-to-hire-a-gohighlevel-expert" className="text-sm text-[#0E9BF0] hover:underline">Cost to Hire a GoHighLevel Expert &rarr;</Link>
                <Link href="/blog/facebook-lead-ads-not-showing-in-gohighlevel" className="text-sm text-[#0E9BF0] hover:underline">Facebook Lead Ads Not Showing &rarr;</Link>
                <Link href="/blog/test-gohighlevel-appointment-reminders" className="text-sm text-[#0E9BF0] hover:underline">Test Appointment Reminders &rarr;</Link>
                <Link href="/blog/verify-migrated-deals-gohighlevel-pipeline-stages" className="text-sm text-[#0E9BF0] hover:underline">Verify Migrated Deals &rarr;</Link>
                <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-sm text-[#0E9BF0] hover:underline">Take Over an Unfinished Setup &rarr;</Link>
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
                HighLevel documentation checked on 24 December 2026. HighLevel updates its product and documentation often, so confirm menu paths in your own account. This article is general information, not legal advice.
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