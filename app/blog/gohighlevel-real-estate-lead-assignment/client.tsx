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

export default function GHLRealEstateLeadAssignmentClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-should-happen',
      'contact-vs-opportunity-owner',
      'safe-test',
      'how-to-test',
      'test-new-buyer',
      'test-seller',
      'test-areas',
      'test-lead-sources',
      'test-no-match',
      'test-returning',
      'test-reassignment',
      'test-multiple-agents',
      'test-agent-response',
      'was-agent-told',
      'assigned-cannot-see',
      'unassigned-leads',
      'trace-wrong-agent',
      'routing-faults',
      'fallback',
      'lead-assignment-checklist',
      'when-to-get-help',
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
    { id: 'what-should-happen', title: 'What should happen when an enquiry enters GoHighLevel?' },
    { id: 'contact-vs-opportunity-owner', title: 'Contact owner or opportunity owner?' },
    { id: 'safe-test', title: 'Set up a safe test before you send an enquiry' },
    { id: 'how-to-test', title: 'How to test GoHighLevel real estate lead assignment' },
    { id: 'test-new-buyer', title: 'Test a new buyer enquiry' },
    { id: 'test-seller', title: 'Test a seller enquiry' },
    { id: 'test-areas', title: 'Test enquiries from different areas and branches' },
    { id: 'test-lead-sources', title: 'Test leads from Facebook, portals and other sources' },
    { id: 'test-no-match', title: 'Test an enquiry that matches no routing rule' },
    { id: 'test-returning', title: 'Test a returning buyer or seller' },
    { id: 'test-reassignment', title: 'Test reassignment from one agent to another' },
    { id: 'test-multiple-agents', title: 'Test multiple agents and distribution rules' },
    { id: 'test-agent-response', title: 'Test agent response and follow-up' },
    { id: 'was-agent-told', title: 'Was the agent told, and did they respond?' },
    { id: 'assigned-cannot-see', title: 'The agent is assigned but cannot see the lead' },
    { id: 'unassigned-leads', title: 'How to find unassigned leads in GoHighLevel' },
    { id: 'trace-wrong-agent', title: 'How to trace a lead that went to the wrong agent' },
    { id: 'routing-faults', title: 'Common routing faults and where to look' },
    { id: 'fallback', title: 'Build a fallback so no enquiry goes quiet' },
    { id: 'lead-assignment-checklist', title: 'Real estate lead assignment checklist' },
    { id: 'when-to-get-help', title: 'When to get help with your routing' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const leadTraceTable = [
    { cp: '1. Captured', verify: 'The enquiry arrived', where: 'Form submissions, or the ad or integration\u2019s own history', pass: 'One submission at the expected time' },
    { cp: '2. Right contact', verify: 'The person\u2019s record', where: 'Contacts, searched by email and by phone', pass: 'One contact, new or updated as planned' },
    { cp: '3. Right details', verify: 'Area, property, buyer or seller, source', where: 'The contact\u2019s fields and Activity tab', pass: 'Every field your routing uses holds a usable value' },
    { cp: '4. Right route', verify: 'The workflow and branch', where: 'Enrollment History, then Execution Logs', pass: 'The lead entered once and took the planned branch' },
    { cp: '5. Right deal', verify: 'Pipeline, stage and status', where: 'Opportunities', pass: 'One deal, in the planned pipeline and stage' },
    { cp: '6. Right owners', verify: 'Contact owner and opportunity owner', where: 'Both records', pass: 'Both names match your rule' },
    { cp: '7. Agent told', verify: 'The alert', where: 'Execution Logs, then the agent', pass: 'The right agent describes the alert unprompted' },
    { cp: '8. Agent can act', verify: 'Access and reply', where: 'The agent\u2019s own login', pass: 'The agent opens the lead and responds' },
  ];

  const ownerComboTable = [
    { contact: 'Correct', opp: 'Correct', check: 'Assignment passes. Now check the alert and the agent\u2019s access.' },
    { contact: 'Correct', opp: 'Wrong', check: 'The different-owners setting, then any later workflow that touches the deal.' },
    { contact: 'Correct', opp: 'Empty', check: 'How the deal was created, and whether anything set its owner.' },
    { contact: 'Wrong', opp: 'Correct', check: 'Whether the contact already had an owner, or was reassigned later. Read its audit history.' },
    { contact: 'Correct', opp: 'No opportunity', check: 'Whether an older deal already exists, and your duplicate-opportunity settings.' },
    { contact: 'Empty', opp: 'Any', check: 'Which branch ran, and what your fallback did.' },
  ];

  const expectedResultTable = [
    { test: 'A', enquiry: 'New buyer, North area', pipeline: 'Buyers, New enquiry', contact: 'Ana', deal: 'Ana', alert: 'Ana' },
    { test: 'B', enquiry: 'New seller, North area', pipeline: 'Sellers, Valuation request', contact: 'Ben', deal: 'Ben', alert: 'Ben' },
    { test: 'C', enquiry: 'New buyer, area left blank', pipeline: 'Buyers, Needs review', contact: 'Team manager', deal: 'Team manager', alert: 'Team manager' },
    { test: 'D', enquiry: 'Ana\u2019s past buyer, now selling', pipeline: 'Sellers, Valuation request', contact: 'Ana', deal: 'Ben', alert: 'Both' },
  ];

  const leadSourceTable = [
    { source: 'Website form', check: 'Submit the live page, not the builder preview. The Form Submitted trigger fires on each submission.' },
    { source: 'Facebook lead form', check: 'Test each live form and its field mapping. With no filter, the trigger fires for any lead form on any connected Page.' },
    { source: 'Property portal, such as Zillow', check: 'Find out which tool carries the lead across. Check the phone format, area and property reference it sends.' },
    { source: 'Webhook', check: 'Send one test with no email and no phone. HighLevel needs one of them to find or create the contact.' },
    { source: 'Spreadsheet import', check: 'Bulk imports do not fire Contact Created, so enrol or assign imported leads on purpose.' },
    { source: 'Added by hand', check: 'Add one contact and check whether anyone becomes the owner.' },
  ];

  const evidenceLadderTable = [
    { stage: 'Lead assigned', evidence: 'Owner fields on the contact and deal', proves: 'Who owns the lead now', notProve: 'That anyone was told' },
    { stage: 'Alert step ran', evidence: 'Execution Logs', proves: 'The step\u2019s status', notProve: 'That the message arrived' },
    { stage: 'Alert sent or accepted', evidence: 'Email or SMS status, where shown', proves: 'How far the message got', notProve: 'That it reached the inbox or screen' },
    { stage: 'Agent saw it', evidence: 'The agent describes what arrived', proves: 'Awareness', notProve: 'That they acted' },
    { stage: 'Agent responded', evidence: 'A message they sent, a logged call or a completed task', proves: 'An action took place', notProve: 'The quality of the response' },
  ];

  const routingFaultsTable = [
    { fault: 'Wrong trigger', sees: 'New leads route, returning leads do not', where: 'Enrollment History for one of each', fix: 'Use a submission trigger where repeat enquiries matter', basis: 'Documented' },
    { fault: 'Missing or wrong filter', sees: 'A buyer enters the seller workflow', where: 'Trigger filters, and both workflows', fix: 'Filter by the exact form or page', basis: 'Documented' },
    { fault: 'Re-entry off', sees: 'A second enquiry does nothing', where: 'Workflow settings', fix: 'Review Allow Re-entry and its side effects', basis: 'Documented' },
    { fault: 'Wrong branch', sees: 'The lead goes to another area\u2019s agent', where: 'The stored value beside the condition', fix: 'Correct the value, operator or option', basis: 'Check' },
    { fault: 'Blank or badly typed area', sees: 'The lead reaches the fallback, or nobody', where: 'The contact field and form mapping', fix: 'Require the field and use a dropdown', basis: 'Check' },
    { fault: 'Buyer or seller missing', sees: 'The deal is in the wrong pipeline', where: 'The enquiry type field', fix: 'Capture it, or set it from the form used', basis: 'Check' },
    { fault: 'Wrong agents in the pool', sees: 'One agent never gets leads', where: 'The Assign to User list and weights', fix: 'Edit the pool, then repeat one cycle', basis: 'Documented' },
    { fault: 'Owners differ', sees: 'The agent sees the person but not the deal', where: 'Both owner fields and the setting', fix: 'Set the deal owner on purpose', basis: 'Documented' },
    { fault: 'Wrong pipeline', sees: 'The lead is missing from the agent\u2019s board', where: 'Create Opportunity pipeline and stage', fix: 'Correct the step and the affected deals', basis: 'Check' },
    { fault: 'No new deal for a past client', sees: 'The contact updates, the board does not', where: 'Older deals and duplicate settings', fix: 'Decide the rule, then set both options', basis: 'Documented' },
    { fault: 'Later workflow overwrites', sees: 'The owner is right, then wrong minutes later', where: 'Audit Logs, then workflows at that time', fix: 'Let one workflow control ownership', basis: 'Documented' },
    { fault: 'Booking changes the owner', sees: 'The owner changes after a showing is booked', where: 'The calendar\u2019s assignment setting', fix: 'Turn it off, or make it your rule', basis: 'Documented' },
    { fault: 'Duplicate contacts', sees: 'Two agents call the same person', where: 'Search by email and by phone', fix: 'Merge with care. Merges are permanent', basis: 'Documented' },
    { fault: 'No access', sees: 'The owner is right, but the agent sees nothing', where: 'Agent\u2019s login and pipeline permission', fix: 'Correct the role or access', basis: 'Documented' },
    { fault: 'Alert has no recipient', sees: 'No owner and no alert', where: 'A skipped step in the logs', fix: 'Alert a named person directly', basis: 'Documented' },
    { fault: 'Alert not seen', sees: 'The log says it ran, the agent disagrees', where: 'User\u2019s phone, email, settings and DND', fix: 'Correct the channel and retest', basis: 'Documented' },
    { fault: 'No fallback action', sees: 'The workflow ends with no owner', where: 'The None branch', fix: 'Assign or alert a named person', basis: 'Documented' },
    { fault: 'Wrong source', sees: 'Paid leads look organic or third-party', where: 'First and latest attribution', fix: 'Correct the mapping before routing on it', basis: 'Documented' },
    { fault: 'Deal step skipped', sees: 'The deal\u2019s owner or stage did not change', where: 'Whether the workflow had a deal to act on', fix: 'Add Find Opportunity before the step', basis: 'Documented' },
    { fault: 'Imported leads not routed', sees: 'A whole list has no owners', where: 'Import date and Enrollment History', fix: 'Enrol or assign the list on purpose', basis: 'Documented' },
    { fault: 'Integration mapping fails', sees: 'The webhook runs, but there is no deal', where: 'Whether an email or phone arrived', fix: 'Fix the mapping and add a failure alert', basis: 'Documented' },
  ];

  const rfeTable = [
    { rule: 'Routing', question: 'Who should receive this lead?', example: 'North-area buyers go to Ana.' },
    { rule: 'Fallback', question: 'Who receives it when no routing rule works?', example: 'An unknown area goes to the duty manager.' },
    { rule: 'Escalation', question: 'What happens when the assigned person does not act?', example: 'No reply within the agreed time alerts the team leader.' },
  ];

  const checklistTable = [
    { test: 'New buyer enquiry', expected: 'Buyer route, one contact, one deal', evidence: 'Contact, deal, branch taken' },
    { test: 'Seller enquiry', expected: 'Seller route only', evidence: 'Enrollment History in both workflows' },
    { test: 'Each property area', expected: 'The area\u2019s own agent', evidence: 'Stored value, branch, owners' },
    { test: 'Boundary and unknown areas', expected: 'Agreed agent, or fallback', evidence: 'Stored value, branch, owners' },
    { test: 'Website forms', expected: 'Routing fields filled', evidence: 'Submission and contact fields' },
    { test: 'Facebook leads', expected: 'Right workflow for each form', evidence: 'Test lead and mapped fields' },
    { test: 'Portal or third-party leads', expected: 'Same rule as other sources', evidence: 'Integration history and contact' },
    { test: 'Existing contact enquires again', expected: 'Matches your returning-client rule', evidence: 'Enrollment History, both owners' },
    { test: 'New deal for an existing contact', expected: 'Created only when your rule says so', evidence: 'All deals on the contact' },
    { test: 'Existing open deal', expected: 'Updated or left alone, as planned', evidence: 'Deal before and after' },
    { test: 'No matching rule', expected: 'A named person is responsible', evidence: 'None branch, owner, alert' },
    { test: 'Contact and deal owners', expected: 'Both match the sheet', evidence: 'Screenshot of each' },
    { test: 'Shared leads and weights', expected: 'One full cycle in the set pattern', evidence: 'Order, time and agent' },
    { test: 'Reassignment', expected: 'New owner stays after a second enquiry', evidence: 'Audit Logs' },
    { test: 'Internal alerts', expected: 'Right agent, right details', evidence: 'The agent\u2019s own account' },
    { test: 'Agent access', expected: 'Agent opens the contact and the deal', evidence: 'Agent\u2019s own login' },
    { test: 'Agent response', expected: 'Escalates once, stops after a reply', evidence: 'Timeout path, manager\u2019s alert' },
    { test: 'Fallback', expected: 'Marker added and lead found the same day', evidence: 'Tag, field or stage' },
    { test: 'Workflow errors', expected: 'Every error and skipped step explained', evidence: 'Execution Logs' },
  ];

  const helpTriggers = [
    'several workflows compete to set the owner',
    'the contact and deal owners keep drifting apart',
    'nobody can explain the routing rules any more',
    'different sources behave differently for the same kind of lead',
    'several branches or sub-accounts need one consistent design',
    'leads bypass the workflow and you cannot find out why',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your lead routing.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Real Estate Lead Assignment</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Real Estate</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Lead Assignment</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How to Check a Real Estate Enquiry Is Assigned to the Right Agent in GoHighLevel
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 28 December 2026</span> &middot; HighLevel documentation checked on 28 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              To check that a real estate enquiry is assigned to the right agent in GoHighLevel, submit a test enquiry through the real lead source. Open the contact and its opportunity, and compare both owners with your routing rule. Check the workflow&rsquo;s Enrollment History and Execution Logs for the route taken. Then ask the agent what alert arrived, and have them open the lead from their own login.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services/gohighlevel-for-real-estate"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              Book a Free Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#lead-assignment-checklist"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the Checklist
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
                  src="/blog/gohighlevel-real-estate-lead-trace.png"
                  alt="Eight checkpoints for tracing a real estate lead in GoHighLevel, from captured to agent can act"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Eight checkpoints for tracing a real estate lead in GoHighLevel, from captured to agent can act</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A completed workflow does not prove that an agent saw the enquiry. It shows that the steps finished. That is why testing GoHighLevel real estate lead assignment means checking the records and the person, not just the automation.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This guide is for team leaders, brokers, estate agents and CRM administrators whose real estate lead routing is already set up, and for agencies that manage accounts for them. You need admin access, a test email address and phone number, and an agent who can check their own login. It covers testing first, then how to trace a real lead that went to the wrong person. If you want to see what the platform does first, read{' '}
              <Link href="/blog/gohighlevel-for-real-estate" className="text-[#0E9BF0] hover:underline">how real estate agents use GoHighLevel</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Already have a misrouted lead?{' '}
              <Link href="#trace-wrong-agent" className="text-[#0E9BF0] hover:underline">Go straight to the backwards trace</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before you send anything: a test enquiry can trigger real emails, texts, calls, tasks and connected apps.{' '}
              <Link href="#safe-test" className="text-[#0E9BF0] hover:underline">Read how to set up a safe test first</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Menu names below come from HighLevel&rsquo;s help pages and can change, so match them to what you see in your account.
            </p>

            <h2 id="what-should-happen" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What should happen when a real estate enquiry enters GoHighLevel?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              When an enquiry arrives, GoHighLevel should save the person as a contact, record the details your routing depends on, follow the matching route, give the lead an owner and tell that owner. Real estate lead routing is that decision about who gets the lead. Lead assignment is the result, recorded as an owner.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              A typical GoHighLevel lead generation workflow runs in this order:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>The lead is captured from a form, ad, portal feed or call.</li>
              <li>A contact is created, or an existing one is updated.</li>
              <li>The routing details are saved, such as area and buyer or seller.</li>
              <li>The right workflow or branch is selected.</li>
              <li>The contact is assigned to an agent.</li>
              <li>An opportunity (HighLevel&rsquo;s name for a deal) is created or updated.</li>
              <li>The opportunity gets its owner.</li>
              <li>The agent is alerted and follows up.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Your account may use a different order, and not every lead source behaves the same way. What matters is that a lead can pass the first step and fail any later one. It can be captured perfectly and still belong to the wrong agent.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The eight checkpoints below turn that journey into something you can test. Use the same eight for every enquiry.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 1: The eight-checkpoint lead trace
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Checkpoint</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to verify</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to look</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What a pass means</th>
                  </tr>
                </thead>
                <tbody>
                  {leadTraceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.cp}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="contact-vs-opportunity-owner" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Contact owner or opportunity owner: which agent has the lead?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The contact owner is the user assigned to the person. The opportunity owner is the user assigned to one deal in a pipeline. GoHighLevel can allow these to be two different agents, so a lead is only confirmed when you have checked both.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Four similar labels cause most of the confusion:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Contact owner:</strong> the user assigned to the person&rsquo;s record.</li>
              <li><strong className="text-[#1A2236]">Opportunity owner:</strong> the user assigned to a particular deal. One person can have several deals, each with its own owner.</li>
              <li><strong className="text-[#1A2236]">Follower:</strong> a user who is kept informed. A follower is not the owner.</li>
              <li><strong className="text-[#1A2236]">Conversation assignment:</strong> the user shown as responsible for the conversation in the inbox.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The gap often starts in the workflow. HighLevel describes its Assign to User action as assigning contacts. The deal&rsquo;s owner is set elsewhere, by the Create Opportunity settings, by the separate Add Owner to Opportunity action, or by hand. Seeing the right name on the contact tells you nothing certain about the deal.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Check whether your account allows different owners</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Look for the setting called &ldquo;Allow different owners for contacts and its opportunities&rdquo; and write down whether it is on. HighLevel&rsquo;s help page places it in the sub-account&rsquo;s Settings, and its release note gives the path as Settings &gt; Opportunities &amp; Pipeline. If your menu has no such entry, look under Settings &gt; Objects &gt; Opportunities, where HighLevel now documents a related opportunity setting.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">If it is on,</strong> a new opportunity starts with the contact&rsquo;s owner by default, and either one can then change separately. HighLevel warns that automations that already update owners may not update the opportunity owner once this is switched on, and advises checking each one.</li>
              <li><strong className="text-[#1A2236]">If it is off,</strong> still check both records. HighLevel says that when the two owners are synced, changing the deal&rsquo;s owner with Add Owner to Opportunity also changes the contact&rsquo;s owner. It does not spell out every other case, so change one test record and see what the other does.</li>
            </ul>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Compare the contact owner and deal owner</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this table once you have both names. It shows what each combination should make you check. These are places to look, not diagnoses.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 2: What each combination of contact and opportunity owner tells you to check
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Contact owner</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Opportunity owner</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to investigate</th>
                  </tr>
                </thead>
                <tbody>
                  {ownerComboTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.contact}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.opp}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Decide which owner makes the call</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel stores both names. It does not decide which one your team follows, so write the rule down. One example is: &ldquo;The deal owner makes the call. The contact owner handles everything else.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Two different owners are not always a mistake. Suppose Ana helped a buyer last year and still owns that contact. The buyer now wants to sell, and your listing specialist, Ben, owns the new seller deal. If your team planned it that way, the routing worked. It is only a fault when the names differ and nobody chose it.
            </p>

            <h2 id="safe-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Set up a safe test before you send an enquiry
            </h2>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>Warning: tests do real things.</strong> HighLevel says workflow tests execute real actions. Messages can be sent, records can be created or changed, and webhooks and connected apps can run. Use only email addresses and phone numbers your team controls. Never test with a real prospect&rsquo;s details.
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Prepare the test in this order:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Start in a test sub-account to check the workflow logic. This will not prove that your live phone numbers, portals, ad accounts or users behave the same way, so finish with a short test in the live account.</li>
              <li>List what the workflow touches outside GoHighLevel: Zapier, webhooks, ad audiences, review requests and phone calls. Pause or isolate anything unsafe.</li>
              <li>Use a new email and a new phone number for every new-contact test. A reused phone number can match an older record.</li>
              <li>Label every record, for example &ldquo;TEST Buyer North 01&rdquo;. Add an agreed tag and keep the deal value at zero.</li>
              <li>Tell agents that testing is happening, but not which lead each should receive. You want to learn what they notice without a prompt.</li>
              <li>Write down the expected result first. If you decide what &ldquo;right&rdquo; means after seeing the result, almost anything passes.</li>
              <li>Send at least one test through the real source. HighLevel&rsquo;s Enroll a Contact test runs a contact you pick as if the trigger had fired. An agency admin may need to enable the new test feature under Labs. It tests the workflow, but not the form, ad or portal in front of it.</li>
              <li>Save the evidence, then remove the test records under your team&rsquo;s own data-handling rules.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Here is what an expected-result sheet can look like. The team is fictional, and its agents appear in the examples below.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 3: Example expected-result sheet for a fictional real estate team
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Test</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Enquiry</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pipeline and stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Contact owner</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Deal owner</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Who is alerted</th>
                  </tr>
                </thead>
                <tbody>
                  {expectedResultTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.test}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.enquiry}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pipeline}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.contact}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.deal}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.alert}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide covers routing only. For bookings, message delivery, opt-outs and general launch readiness, use our{' '}
              <Link href="/blog/gohighlevel-setup-checklist" className="text-[#0E9BF0] hover:underline">full GoHighLevel setup checklist</Link>.
            </p>

            <h2 id="how-to-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to test GoHighLevel real estate lead assignment
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Test GoHighLevel real estate lead assignment by sending one controlled enquiry for each route your team relies on, then following it through the same eight checkpoints. The new buyer test is explained in full. The others show only what changes, what should happen and what usually goes wrong. Together they show whether your GoHighLevel lead routing handles the awkward enquiries as well as the easy ones.
            </p>

            <h3 id="test-new-buyer" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test a new buyer enquiry</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Send a buyer enquiry for an area you cover, using a new email and phone number, through the published page or live source. In our example, Ana should receive it.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Captured.</strong> Find the submission in your form&rsquo;s records, or in the ad or integration&rsquo;s own history. Note the time.</li>
              <li><strong className="text-[#1A2236]">Right contact.</strong> Search Contacts by the email, then by the phone number. You should find one record, created at the time of your test.</li>
              <li><strong className="text-[#1A2236]">Right details.</strong> Open the contact and read the stored area, property and buyer value. Under the Activity tab, check the first and latest attribution. A correct source with an empty area field is still a fail if you route by area.</li>
              <li><strong className="text-[#1A2236]">Right route.</strong> Open the workflow and{' '}
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">read its Enrollment History and Execution Logs</Link>. The first shows whether the lead entered. The second shows what each step did. Highlight Contact Path draws the route on the workflow, including any skipped steps.
              </li>
              <li><strong className="text-[#1A2236]">Right deal.</strong> Open Opportunities. There should be one deal, in the buyer pipeline, at the right{' '}
                <Link href="/blog/ghl-pipeline-management" className="text-[#0E9BF0] hover:underline">pipeline stage</Link>.
              </li>
              <li><strong className="text-[#1A2236]">Right owners.</strong> Read the owner on the contact, then the owner on the deal. Both should say Ana.</li>
              <li><strong className="text-[#1A2236]">Agent told.</strong> Check that the alert step ran. Then ask Ana, &ldquo;Did anything arrive, and what did it say?&rdquo; Do not tell her what to look for.</li>
              <li><strong className="text-[#1A2236]">Agent can act.</strong> Ask Ana to open the contact and the deal from her own login and send a reply to your test inbox.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Pass: the contact, details, route, deal, both owners, alert and access all match the sheet. If Ana has not confirmed the alert, record &ldquo;assigned, not confirmed&rdquo; instead of a pass.
            </p>

            <h3 id="test-seller" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test a seller enquiry</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Submit your seller or home valuation form with a new test person in the same area. Only the enquiry type should change, so any difference in the result comes from your buyer and seller rule.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Should happen: the seller branch runs, the deal lands in the seller pipeline or stage, and Ben owns and hears about it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Usual fault: the buyer workflow starts as well. Check Enrollment History in both workflows, not just the one you expected. A trigger without a form filter is a common reason to look for.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Then test someone who is buying and selling at once. Decide whether that person gets one agent or two, and one deal or two, before you look at what the system did. If you also handle rentals, give renters the same test.
            </p>

            <h3 id="test-areas" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test enquiries from different areas and branches</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              To verify that leads are assigned correctly across several locations, send one test lead for every area, then send the awkward ones:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>a normal area you cover</li>
              <li>a boundary area that two agents could both claim</li>
              <li>a blank area</li>
              <li>a misspelt area</li>
              <li>a ZIP code or postcode with a missing digit, a missing leading zero or an extra space</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Should happen: each covered area reaches its own agent, and every odd value reaches your fallback.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Usual fault: the condition is fine, but the stored value does not match it. Read the exact value saved on the contact before you change the branch. &ldquo;North&rdquo;, &ldquo;north side&rdquo; and an empty field can look alike to a person and different to a rule. A dropdown is safer than free text for any field you route on. Check too that you are routing on the property&rsquo;s area and not on the buyer&rsquo;s home address.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If each branch has its own sub-account, first confirm that the lead entered the right one. An assignment can look perfect in the wrong account. This{' '}
              <Link href="/case-studies/gohighlevel-multi-location-automation-property-website-real-estate" className="text-[#0E9BF0] hover:underline">multi-location real estate project</Link>{' '}
              is an example of that structure, with a separate sub-account for each location.
            </p>

            <h3 id="test-lead-sources" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test leads from Facebook, portals and other sources</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test every live source separately, because each one can send different details. For each source, check five things: whether the contact was created or updated, whether the routing fields are filled, whether the source is recorded, whether the right workflow started, and whether the expected deal exists.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 4: What to check for each lead source
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Source</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to check</th>
                  </tr>
                </thead>
                <tbody>
                  {leadSourceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.source}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Do not assume a portal has a built-in connection. We found no HighLevel help page describing a native Zillow or Realtor.com lead connection, so treat portal leads as a third-party or custom integration until your own provider shows otherwise.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If your GoHighLevel automation depends on Facebook ads for Realtors, our guide shows how to{' '}
              <Link href="/blog/facebook-lead-ads-not-showing-in-gohighlevel" className="text-[#0E9BF0] hover:underline">trace a Facebook test lead</Link>{' '}
              from Meta into the account.
            </p>

            <h3 id="test-no-match" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test an enquiry that matches no routing rule</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Send three leads: one from an area nobody covers, one with the area blank, and one with an unexpected enquiry type. These find the leads that would otherwise disappear.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If you use an If/Else step, a lead that meets no condition goes down the None branch. HighLevel creates that branch for you, but it does nothing useful until you add an action, such as assigning a manager or alerting a named person. We found nothing in HighLevel&rsquo;s documentation to say that it picks a fallback agent for you.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              There is a second trap. An email or SMS alert addressed to the Assigned User is skipped when nobody is assigned, and the workflow continues. HighLevel states this for email and SMS. It does not say what in-app or WhatsApp alerts do, so test those if you use them.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Should happen: a named person is responsible, the lead is visibly marked, someone can find it, and you can see why it matched nothing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Usual fault: the workflow completes, the owner is empty, and nobody was told.
            </p>

            <h3 id="test-returning" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test a returning buyer or seller</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Send a second enquiry using the details of a contact who already has an agent. A new inquiry is not always a new contact, so routing that works for strangers can fail for past clients.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              In our example, Ana&rsquo;s past buyer asks for a home valuation. The contact should stay with Ana, and a new seller deal should go to Ben. Five things decide whether that happens:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Is the contact updated or duplicated?</strong> Contact Deduplication Preferences decide. HighLevel looks for a match on a first field, which is email by default, and can check a second field such as phone.</li>
              <li><strong className="text-[#1A2236]">Does the workflow start?</strong> If it uses the Contact Created trigger, it will not run again when the enquiry merges into an existing contact. A form trigger can fire again, but only if{' '}
                <Link href="/blog/gohighlevel-workflow-reentry" className="text-[#0E9BF0] hover:underline">workflow re-entry</Link> is allowed.
              </li>
              <li><strong className="text-[#1A2236]">Is a new deal created?</strong> The Duplicate Opportunity option in the workflow step can block a new deal when the contact already has one. A separate account setting controls several deals in the same pipeline. Look for closed deals as well as open ones.</li>
              <li><strong className="text-[#1A2236]">Does the old agent keep the contact?</strong> If &ldquo;Only Apply To Unassigned Contacts&rdquo; is on in Assign to User, the existing owner stays. If it is off, the contact can be reassigned.</li>
              <li><strong className="text-[#1A2236]">Does your rule say so?</strong> Decide whether past clients return to their original agent or go to a specialist.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Run it three times: the same buyer asking about a new property, the past buyer who now wants to sell, and the same email address with a different phone number.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Usual fault: the contact&rsquo;s area or enquiry type updates, but the workflow never runs, so the old agent and the old deal stay in place.
            </p>

            <h3 id="test-reassignment" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test reassignment from one agent to another</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Give a test lead to Ana, then move it to Ben in the way your team really does it. Do not stop at the contact owner. Check each of these separately:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the contact owner</li>
              <li>the opportunity owner</li>
              <li>open tasks</li>
              <li>booked showings</li>
              <li>the conversation assignment</li>
              <li>what Ana and Ben were each told</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Then look at Settings &gt; Audit Logs. They record who changed a contact or opportunity, when, and the values before and after. Entries are kept for 60 days, and access is usually limited to admins.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Do not assume that both agents are told about the change. We found no HighLevel page describing an automatic alert to the old and new agent. If you want one, build it. The Opportunity Changed trigger has an Assigned To filter that responds when a deal is reassigned.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Finish with two overwrite tests:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>Send a second enquiry from the same person. Does the workflow leave the lead with Ben or hand it to someone else?</li>
              <li>Book a showing with a third agent. Round robin calendars have a setting that assigns the contact to the person booked. Our guide explains how to{' '}
                <Link href="/blog/test-gohighlevel-appointment-reminders" className="text-[#0E9BF0] hover:underline">run a test booking</Link>.
              </li>
            </ul>

            <h3 id="test-multiple-agents" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test multiple agents and distribution rules</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If several agents share leads, send enough new contacts to complete at least one full cycle, and record the order, time and agent for each.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel round robin assignment in Assign to User can be equal or weighted. A weighted split does not alternate one lead at a time. In HighLevel&rsquo;s own example, weights of 3, 3 and 1 send leads one to three to the first user, four to six to the second and the seventh to the third. Three in a row for one agent is the documented pattern in that setup, not a fault.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              One cycle shows who is in the pool and whether the weights appear to apply. It does not prove fair GoHighLevel lead distribution over time. For that, compare several weeks of real leads. Live enquiries can also take a turn during your test, so note any that arrive.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A split does not consider who is available, local or best qualified. HighLevel says the action skips deactivated and deleted users, but an agent on vacation usually still has an active account. Test what your setup does when someone is away.
            </p>

            <h3 id="test-agent-response" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test agent response and follow-up</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Assign a test lead correctly, then ask the agent to stay silent past your agreed response time. This tests escalation, which is a separate job from assignment.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              A common design uses a Wait step set to a user&rsquo;s reply, with a timeout. If the agent replies, the lead moves on. If time runs out, the timeout path sends a reminder or alerts a manager. Check that:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the reminder and the manager&rsquo;s alert arrive</li>
              <li>the owner stays the same, unless your rule moves the lead</li>
              <li>the step waits for the assigned agent, because a reply from any user counts if you leave that field open</li>
              <li>escalation stops after a real reply</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Usual fault: the agent phones the buyer and is escalated anyway. HighLevel&rsquo;s User Replied trigger covers message channels and does not mention calls, so test whether a call stops your escalation and decide how agents should log one.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If you plan to report on response times, HighLevel&rsquo;s SLA widgets show zero until SLA is switched on under Conversations &gt; Settings &gt; SLA. GoHighLevel will not notice an inactive or absent agent unless you configure something that checks.
            </p>

            <h2 id="was-agent-told" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Was the agent told, and did they respond?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              An assigned lead, a sent alert and an agent who responded are three different facts, and each needs its own evidence. This ladder separates them, so you can say exactly how far a lead got.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 5: The evidence ladder, from assigned to responded
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it proves</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it does not prove</th>
                  </tr>
                </thead>
                <tbody>
                  {evidenceLadderTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.stage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.proves}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.notProve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Two things can mislead you here:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>A step can show as executed when the agent received nothing. HighLevel names Do Not Disturb on the user&rsquo;s profile, found under Contacts, as a common cause.</li>
              <li>An automatic text to the buyer is not an agent&rsquo;s response. HighLevel&rsquo;s own reply trigger ignores workflow and Conversation AI messages. Your team should ignore them too when judging who followed up.</li>
            </ul>

            <h2 id="assigned-cannot-see" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The agent is assigned but cannot see the lead
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the owner is right but the agent sees nothing, check their permissions. The GoHighLevel &ldquo;Only Assigned Data&rdquo; restriction limits a user to records linked to them, such as their own contacts and deals. So an agent who owns the contact but not the deal may see one and not the other. Pipeline access is a separate permission. With No Access, a pipeline is completely hidden from that user. There is a side effect for unassigned leads too: users on Only Assigned Data do not receive supported notifications about them. Always test with the agent&rsquo;s own login. An administrator can see what the agent cannot.
            </p>

            <h2 id="unassigned-leads" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to find unassigned leads in GoHighLevel
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Use at least two of the four methods below, because no single view is documented to show every GoHighLevel unassigned lead.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Conversations.</strong> Use the Assigned filter, which HighLevel says can help find unassigned conversations. It cannot show a lead that has no conversation yet.</li>
              <li><strong className="text-[#1A2236]">Contacts.</strong> Build a Smart List of recent contacts and look for an assigned-user filter with an empty option. HighLevel documents &ldquo;Is Empty&rdquo; for several field types but does not list assigned user among its examples. Confirm it in your account.</li>
              <li><strong className="text-[#1A2236]">Opportunities.</strong> The documented owner filter selects one or more named owners and shows no &ldquo;no owner&rdquo; option. As a workaround, export the list to a CSV file, check that it includes the owner, and look for blanks.</li>
              <li><strong className="text-[#1A2236]">Your own marker.</strong> Have the fallback branch add a tag, fill a custom field or move the deal to a stage called &ldquo;Needs review&rdquo;.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The fourth is the most dependable for leads that entered a workflow, because it does not rely on filtering for an empty field. It is something you build, not a GoHighLevel feature. It also misses leads that never entered a workflow, so pair it with the weekly count described under fallback design.
            </p>

            <h2 id="trace-wrong-agent" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to trace a lead that went to the wrong agent
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Start with who owns the lead now and work backwards: owner, change history, workflow steps, branch, trigger, then source. Each step rules out part of the system, so you stop guessing about which automation to edit.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Fix the lead first.</strong> Give it a responsible agent and contact the person. The investigation can wait. The buyer may not.</li>
              <li><strong className="text-[#1A2236]">Record both current owners.</strong> Note the contact owner and the opportunity owner, with screenshots.</li>
              <li><strong className="text-[#1A2236]">Open Audit Logs for the contact and the deal.</strong> Find the latest ownership change, who or what made it, when, and the previous owner.</li>
              <li><strong className="text-[#1A2236]">If the owner was right and then changed,</strong> look at what happened around that time: another workflow, a booking, a bulk edit or a colleague.</li>
              <li><strong className="text-[#1A2236]">If the owner was never right, open Execution Logs.</strong> Find the branch the lead took and the step that assigned it.</li>
              <li><strong className="text-[#1A2236]">If the wrong branch ran,</strong> compare the value stored on the contact with the condition, character by character.</li>
              <li><strong className="text-[#1A2236]">If there is no enrolment at all,</strong> check the trigger, its filters, the re-entry setting, the lead source and the integration. Our guide covers a{' '}
                <Link href="/blog/gohighlevel-form-submitted-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">form workflow that is not triggering</Link>.
              </li>
              <li><strong className="text-[#1A2236]">If the routing was right all along,</strong> the problem is notice, access or response. Check the alert step, the user&rsquo;s notification settings, Do Not Disturb and permissions.</li>
              <li><strong className="text-[#1A2236]">Look for other leads with the same problem.</strong> Search the same source, area and dates. One lead is a repair. Ten leads are a routing fault.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Work within 60 days. HighLevel keeps Execution Logs and Enrollment History and Audit Logs for 60 days. The workflow logs&rsquo; custom date range covers up to 30 days at a time, so an older case may need two searches. If two agents are disputing a lead, export the evidence now.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use each log for what it can show. Audit Logs show that an owner changed, and the order of changes. They do not explain a workflow&rsquo;s logic, and HighLevel&rsquo;s page does not say how a change made by a workflow is labelled. Match the time in the Audit Log with the time in Execution Logs to connect the two.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Here is a fictional example. A buyer enquiry for the North area should be Ana&rsquo;s, but Ben has it. Audit Logs show that Ana owned it at 9:00 and that the owner changed to Ben at 9:05. Execution Logs show that a second workflow, meant for sellers, ran at 9:05. Its trigger had no form filter. The North rule was never broken, and editing it would have created a second fault.
            </p>

            <h2 id="routing-faults" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Common routing faults and where to look
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Match what your team sees to a likely fault. Documented means that HighLevel describes the behaviour involved. Check means it is a practical possibility to test in your own account.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 6: Real estate lead routing faults in GoHighLevel
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Possible fault</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What the team sees</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to look</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Likely correction</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Basis</th>
                  </tr>
                </thead>
                <tbody>
                  {routingFaultsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.fault}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.sees}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fix}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Change one thing at a time. Repeat the same test with a new contact, then rerun one test that passed earlier, so you know the repair did not break another route. If several routes fail, or two workflows keep changing the owner, the design may need work rather than another quick fix.
            </p>

            <h2 id="fallback" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Build a fallback so no enquiry goes quiet
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A fallback gives a named person every lead that your routing rules cannot place. It is different from escalation, which acts when the assigned agent does not. You need both, and testing one does not test the other.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 7: Routing, fallback and escalation compared
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Rule</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Question it answers</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {rfeTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.rule}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.question}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">A useful fallback has:</p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>a named person, not &ldquo;the team&rdquo;, and a deputy for absences</li>
              <li>an owner or a direct alert that does not depend on an Assigned User</li>
              <li>a visible marker, such as a tag or a &ldquo;Needs review&rdquo; stage</li>
              <li>a recorded reason, such as &ldquo;area blank&rdquo;, so you can fix the pattern</li>
              <li>a daily check of everything carrying the marker</li>
              <li>a weekly count of enquiries by source, compared with contacts, deals and deals that have an owner</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The weekly count matters because a None branch can only catch leads that entered the workflow. A lead that never enrolled will not carry your marker. It appears only as a gap between what the source sent and what GoHighLevel holds. The right design depends on your team. These are starting points, not rules.
            </p>

            <h2 id="lead-assignment-checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Real estate lead assignment checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Copy this table for each round of testing. Write the expected names and stages for your own team before you start, and mark a test as passed only when the evidence matches.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Table 9: Real estate lead assignment test checklist
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Test</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence saved</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pass/Fail</th>
                  </tr>
                </thead>
                <tbody>
                  {checklistTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.test}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.expected}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                      <td className="p-3 text-[#5C6880] align-top">&#9744;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Repeat the affected tests after any change to forms, routing rules, workflows, agents, permissions, integrations, pipelines, or contact and opportunity settings. That timing is our operational advice, not a HighLevel rule.
            </p>

            <h2 id="when-to-get-help" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When to get help with your routing
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Many routing faults are small, and your own team can fix them. A wrong user in one assignment step, a missing routing field, an alert sent to the wrong person or a loose workflow filter rarely needs outside help. Correct it, retest it and move on.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Consider a specialist when:</p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {helpTriggers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Whoever you ask, share your expected-result sheet and the failed tests. It is much easier to work from &ldquo;Test D gave the seller deal to Ana&rdquo; than from &ldquo;leads are going missing&rdquo;.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GHL Scale Up is a GoHighLevel agency that sets up and troubleshoots accounts, including for real estate teams. Existing automations can often be repaired without a rebuild, and we offer{' '}
              <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">audit and troubleshooting for existing workflows</Link>. If the problems go beyond routing, start with{' '}
              <Link href="/blog/gohighlevel-account-audit" className="text-[#0E9BF0] hover:underline">what a GoHighLevel account audit includes</Link>.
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
              Know where every enquiry went
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              An enquiry is in the right hands when the contact and the deal both show the right owner, the logs show the right route, and the agent can tell you what arrived and open it. Start with one buyer test and one lead that matches no rule. Those two will show you a lot about how your routing behaves.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Not sure your leads are reaching the right agent? Tell us how your team shares enquiries and which tests failed. We can talk through your existing GoHighLevel real estate setup and identify what may need attention.
            </p>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Not sure your leads are reaching the right agent?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you trace it.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/services/gohighlevel-for-real-estate" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Book a Free Strategy Call
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                  <Phone className="w-4 h-4" />
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/gohighlevel-for-real-estate" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel for Real Estate Agents &rarr;</Link>
                <Link href="/blog/gohighlevel-setup-checklist" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Setup Checklist &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/ghl-pipeline-management" className="text-sm text-[#0E9BF0] hover:underline">Designing GoHighLevel Pipeline Stages &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-reentry" className="text-sm text-[#0E9BF0] hover:underline">Workflow Re-entry Settings &rarr;</Link>
                <Link href="/blog/gohighlevel-form-submitted-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Form Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/test-gohighlevel-appointment-reminders" className="text-sm text-[#0E9BF0] hover:underline">Test Appointment Reminders &rarr;</Link>
                <Link href="/blog/facebook-lead-ads-not-showing-in-gohighlevel" className="text-sm text-[#0E9BF0] hover:underline">Facebook Lead Ads Not Showing &rarr;</Link>
                <Link href="/blog/gohighlevel-account-audit" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Account Audit &rarr;</Link>
                <Link href="/case-studies/gohighlevel-multi-location-automation-property-website-real-estate" className="text-sm text-[#0E9BF0] hover:underline">Multi-Location Real Estate Case Study &rarr;</Link>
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
                HighLevel documentation checked on 27 December 2026. HighLevel updates its product and documentation often, so confirm menu paths in your own account. This article is general information, not legal advice.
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