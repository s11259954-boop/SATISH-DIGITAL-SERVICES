import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Mail,
  Instagram,
  Phone,
  Globe,
  MapPin,
  ArrowRight,
  MessageSquare,
  FolderOpen,
  ClipboardList,
  PenTool,
  RefreshCw,
  CheckCircle2,
  Edit3,
} from 'lucide-react';
import {
  BRAND,
  IMAGES,
  ContactInfo,
  RETAIL_PRODUCTS,
  MONTHLY_PNL,
} from '../../data/portfolioData';
import { BrandLockup, BrandLogoMark } from '../BrandLogo';
import { SlideChrome, SlideTitleBlock, SafeImage } from '../SlideChrome';

/* ========================================================================
   PAGE 14: DATA INFOGRAPHICS — DATA MEETS DESIGN
   ======================================================================== */
export const Slide14DataInfographics: React.FC = () => {
  const miniQuarterly = [
    { q: 'Q1', rev: 11.15 },
    { q: 'Q2', rev: 12.80 },
    { q: 'Q3', rev: 14.35 },
    { q: 'Q4', rev: 17.70 },
  ];

  const topProducts = RETAIL_PRODUCTS.slice(0, 4);
  const maxUnits = Math.max(...topProducts.map((p) => p.units));

  return (
    <SlideChrome pageNumber={14} sectionLabel="Data Meets Design · Infographics" bgClass="bg-[#F3F6FA]">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="14 · Visual Storytelling"
          title="Data Meets Design"
          subtitle="Turning raw spreadsheets into clean, visual infographics that business owners, teams, and social audiences understand in seconds."
          note="Illustrative Sample Data"
        />

        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          {/* Infographic 1: Annual Snapshot Poster */}
          <div
            id="export-design-infographic"
            className="col-span-4 bg-[#101D38] text-white rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                Sales Performance Infographic
              </div>
              <div className="font-heading text-[22px] font-extrabold leading-tight mt-1">
                2026 Retail Snapshot
              </div>
            </div>

            <div className="space-y-4 my-auto py-3">
              <div className="pb-3 border-b border-white/15">
                <div className="text-[10.5px] text-[#93C5FD]">Annual Revenue (Sample)</div>
                <div className="font-heading text-[32px] font-extrabold tabular-nums leading-none mt-1">
                  ₹56.00 L
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] text-[#93C5FD]">Est. Profit</div>
                  <div className="font-heading text-[22px] font-bold text-[#60A5FA] tabular-nums">
                    ₹19.30 L
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#93C5FD]">Profit Margin</div>
                  <div className="font-heading text-[22px] font-bold text-white tabular-nums">
                    34.5%
                  </div>
                </div>
              </div>
              <div className="h-[100px] pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={miniQuarterly} margin={{ top: 4, right: 0, left: -24, bottom: 0 }}>
                    <XAxis dataKey="q" tick={{ fontSize: 10, fill: '#93C5FD' }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip
                      formatter={(val) => [`₹${Number(val ?? 0).toFixed(2)} L`, 'Revenue']}
                      contentStyle={{ fontSize: 10.5, borderRadius: 6, color: '#101D38' }}
                    />
                    <Bar dataKey="rev" fill="#60A5FA" radius={[4, 4, 0, 0]} barSize={28} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="text-[9.5px] text-[#93A5C0]">
              H2 revenue contributed 57.2% of annual sample turnover.
            </div>
          </div>

          {/* Right Column: Customer + Product + Monthly Visual Cards */}
          <div className="col-span-8 flex flex-col gap-4 min-h-0">
            {/* Top Row: 2 Infographic Cards */}
            <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
              <div className="bg-white border border-[#DDE4EE] rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    Customer Insights Graphic
                  </div>
                  <div className="font-heading text-[16px] font-bold text-[#101D38] mt-1">
                    Who Drives Repeat Business?
                  </div>
                </div>
                <div className="flex items-center gap-6 my-3">
                  <div>
                    <div className="font-heading text-[40px] font-extrabold text-[#101D38] tabular-nums leading-none">
                      62%
                    </div>
                    <div className="text-[11px] font-medium text-[#556275] mt-1">
                      Returning buyers
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between text-[10.5px]">
                      <span className="text-[#556275]">Loyal Regulars</span>
                      <span className="font-mono font-semibold text-[#101D38]">26%</span>
                    </div>
                    <div className="flex justify-between text-[10.5px]">
                      <span className="text-[#556275]">Growing Buyers</span>
                      <span className="font-mono font-semibold text-[#2563EB]">36%</span>
                    </div>
                    <div className="flex justify-between text-[10.5px]">
                      <span className="text-[#556275]">First-Time</span>
                      <span className="font-mono font-semibold text-[#60A5FA]">24%</span>
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-[#556275] pt-2 border-t border-[#F1F5F9]">
                  Sample cohort: 1,200 customers · Clear social-ready stat layout.
                </div>
              </div>

              <div className="bg-white border border-[#DDE4EE] rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    Product Volume Infographic
                  </div>
                  <div className="font-heading text-[16px] font-bold text-[#101D38] mt-1">
                    Units Sold by Top Category
                  </div>
                </div>
                <div className="space-y-2.5 my-2">
                  {topProducts.map((p, idx) => (
                    <div key={p.short}>
                      <div className="flex justify-between text-[10.5px] mb-1">
                        <span className="font-medium text-[#101D38]">{p.name}</span>
                        <span className="font-mono tabular-nums text-[#556275]">{p.units} units</span>
                      </div>
                      <div className="h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(p.units / maxUnits) * 100}%`,
                            backgroundColor: idx === 0 ? '#2563EB' : '#101D38',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-[#556275] pt-2 border-t border-[#F1F5F9]">
                  Visualizes volume vs revenue so teams prioritize smartly.
                </div>
              </div>
            </div>

            {/* Bottom Wide Monthly Report Strip */}
            <div className="bg-white border border-[#DDE4EE] rounded-xl p-5 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <div className="font-heading text-[14px] font-bold text-[#101D38]">
                  Monthly Profit Trajectory (Sample P&amp;L · ₹ Thousands)
                </div>
                <div className="text-[10px] font-medium text-[#2563EB]">
                  Jan: ₹95k → Nov Peak: ₹235k
                </div>
              </div>
              <div className="h-[108px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MONTHLY_PNL} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EBF0F6" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#202938' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9.5, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(val) => [`₹${Number(val ?? 0)}k`, 'Est. Profit']}
                      contentStyle={{ fontSize: 11, borderRadius: 8 }}
                    />
                    <Bar dataKey="profit" fill="#2563EB" radius={[3, 3, 0, 0]} barSize={26} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 15: PROJECT CASE STUDIES (Clearly labelled Sample Case Studies)
   ======================================================================== */
export const Slide15CaseStudies: React.FC = () => {
  const cases = [
    {
      num: '01',
      title: 'Retail Sales Analysis',
      type: 'Data Analytics · Sample Case Study',
      objective: 'Help a local electronics retailer identify which SKUs generate revenue versus high order volume.',
      problem: 'Sales records were spread across daily sheets with no monthly summary or product comparison.',
      tools: 'Excel, Pivot Tables, Charts',
      process: 'Clean duplicates → Standardize SKUs → Build KPI summary → Visualize trends.',
      deliverable: '1-page Sales Dashboard & SKU Performance PDF.',
      value: 'Clearer restocking focus and visibility into seasonal Q4 demand spikes.',
    },
    {
      num: '02',
      title: 'Restaurant Promotional Design',
      type: 'Graphic Design · Sample Case Study',
      objective: 'Refresh a restaurant’s weekend combo offers and digital menu to look appetizing and consistent.',
      problem: 'Unstructured phone-edited flyers lacked clear pricing hierarchy and visual polish on Instagram.',
      tools: 'Layout Design, Typography, Color Systems',
      process: 'Define offer hierarchy → Select food imagery → Build print/social suite → Export ready files.',
      deliverable: 'Menu card layout, 2 promo posters & IG story creative.',
      value: 'Stronger first impression online and faster offer comprehension for diners.',
    },
    {
      num: '03',
      title: 'Business Performance Reporting',
      type: 'Analytics + Design · Sample Case Study',
      objective: 'Translate monthly income and expense entries into an owner-friendly executive summary.',
      problem: 'Store owner tracked total cash inflow without separating expenses or estimating true net margin.',
      tools: 'Google Sheets, Excel, PDF Reporting',
      process: 'Organize P&L rows → Reconcile totals → Compute margins → Design visual report.',
      deliverable: 'Monthly Performance PDF with KPI cards & recommendations.',
      value: 'Instant clarity on cost drivers (COGS 58%) and quarterly profit progression.',
    },
  ];

  return (
    <SlideChrome pageNumber={15} sectionLabel="Project Case Studies">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="15 · Our Project Approach"
          title="Sample Project Case Studies"
          subtitle="Structured blueprints demonstrating how we approach real business challenges. Clearly labeled as sample scenarios, not completed client engagements."
          note="Sample Case Studies · Not Client Claims"
        />

        <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
          {cases.map((cs) => (
            <div
              key={cs.num}
              className="bg-[#F3F6FA] border border-[#DDE4EE] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#DDE4EE]">
                  <span className="font-mono text-[12px] font-medium text-[#2563EB]">
                    Case Study {cs.num}
                  </span>
                  <span className="text-[10px] font-medium text-[#556275]">
                    {cs.type.split(' · ')[0]}
                  </span>
                </div>

                <h3 className="font-heading text-[18px] font-bold text-[#101D38] leading-snug mb-4">
                  {cs.title}
                </h3>

                <div className="space-y-3 text-[11.5px]">
                  <div>
                    <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                      Project Objective
                    </div>
                    <p className="text-[#202938] leading-[1.48] mt-0.5">{cs.objective}</p>
                  </div>
                  <div>
                    <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#556275]">
                      Problem Statement
                    </div>
                    <p className="text-[#556275] leading-[1.48] mt-0.5">{cs.problem}</p>
                  </div>
                  <div>
                    <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#556275]">
                      Tools Used
                    </div>
                    <p className="text-[#101D38] font-medium mt-0.5">{cs.tools}</p>
                  </div>
                  <div>
                    <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#556275]">
                      Work Process
                    </div>
                    <p className="text-[#556275] leading-[1.45] mt-0.5">{cs.process}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#DDE4EE] rounded-lg p-3.5 mt-4 space-y-2">
                <div>
                  <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#101D38]">
                    Final Deliverable
                  </div>
                  <div className="text-[11px] text-[#202938] font-medium mt-0.5">
                    {cs.deliverable}
                  </div>
                </div>
                <div className="pt-2 border-t border-[#F1F5F9]">
                  <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
                    Expected Business Value
                  </div>
                  <div className="text-[10.5px] text-[#556275] leading-snug mt-0.5">
                    {cs.value}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 16: OUR WORK PROCESS (6-Step Horizontal Infographic)
   ======================================================================== */
export const Slide16WorkProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: MessageSquare,
      title: 'Understand Client Requirements',
      desc: 'Clarify business goals, audience, timeline, and desired format.',
    },
    {
      num: '02',
      icon: FolderOpen,
      title: 'Collect Necessary Information',
      desc: 'Gather raw spreadsheets, brand logos, copy, and product photos.',
    },
    {
      num: '03',
      icon: ClipboardList,
      title: 'Plan the Project',
      desc: 'Outline KPI structure, layout hierarchy, milestones, and deliverables.',
    },
    {
      num: '04',
      icon: PenTool,
      title: 'Create Design or Analyze Data',
      desc: 'Clean data, build charts, or craft clean visual layouts with precision.',
    },
    {
      num: '05',
      icon: RefreshCw,
      title: 'Review and Improve',
      desc: 'Verify number accuracy, check alignment, and incorporate feedback.',
    },
    {
      num: '06',
      icon: CheckCircle2,
      title: 'Deliver the Final Work',
      desc: 'Hand over crisp PDF, PNG, or spreadsheet files ready for immediate use.',
    },
  ];

  return (
    <SlideChrome pageNumber={16} sectionLabel="How We Work" bgClass="bg-[#F3F6FA]">
      <div className="h-full px-14 py-7 flex flex-col justify-between">
        <SlideTitleBlock
          kicker="16 · Delivery Workflow"
          title="How We Work"
          subtitle="A transparent, six-step workflow built so clients always know what is happening next and what files they will receive."
        />

        {/* Horizontal 6-Step Infographic */}
        <div className="relative my-auto">
          {/* Connecting baseline */}
          <div className="hidden md:block absolute top-[34px] left-[6%] right-[6%] h-[2px] bg-[#CBD5E1]" />

          <div className="grid grid-cols-6 gap-4 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex flex-col items-start">
                  <div className="flex items-center gap-2 mb-4 w-full">
                    <div
                      className="w-[68px] h-[68px] rounded-2xl flex items-center justify-center shrink-0 border-4 border-[#F3F6FA]"
                      style={{
                        backgroundColor: idx === 5 ? '#2563EB' : '#101D38',
                        color: '#FFFFFF',
                      }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>
                  <div className="bg-white border border-[#DDE4EE] rounded-xl p-4 w-full h-[178px] flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[11px] font-medium text-[#2563EB] mb-1">
                        Step {step.num}
                      </div>
                      <h3 className="font-heading text-[13px] font-bold text-[#101D38] leading-snug">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[11px] text-[#556275] leading-[1.48] mt-2">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Client Standards Strip */}
        <div className="grid grid-cols-3 gap-6 bg-white border border-[#DDE4EE] rounded-xl px-7 py-4">
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
              Clear Communication
            </div>
            <div className="text-[12px] text-[#202938] mt-0.5">
              Straightforward updates at each milestone—no confusing jargon.
            </div>
          </div>
          <div className="border-l border-[#E2E8F0] pl-6">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
              Accuracy First
            </div>
            <div className="text-[12px] text-[#202938] mt-0.5">
              Every chart and summary total is checked against source inputs.
            </div>
          </div>
          <div className="border-l border-[#E2E8F0] pl-6">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
              Ready-to-Use Files
            </div>
            <div className="text-[12px] text-[#202938] mt-0.5">
              Delivered in clean PDF, PNG, Excel, or presentation formats.
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 17: CONTACT US (Editable Placeholders — No Invented Details)
   ======================================================================== */
export const Slide17Contact: React.FC<{
  contact: ContactInfo;
  onEditClick?: () => void;
}> = ({ contact, onEditClick }) => {
  const contactItems = [
    { icon: Mail, label: 'Email', value: contact.email },
    { icon: Instagram, label: 'Instagram', value: contact.instagram },
    { icon: Phone, label: 'WhatsApp / Contact', value: contact.whatsapp },
    { icon: Globe, label: 'Portfolio Link', value: contact.portfolio },
    { icon: MapPin, label: 'Location', value: contact.location },
  ];

  return (
    <SlideChrome pageNumber={17} sectionLabel="Contact Us">
      <div className="h-full px-14 py-8 flex flex-col justify-between">
        <div className="grid grid-cols-12 gap-10 flex-1 items-center">
          {/* Left CTA & Brand Lockup */}
          <div className="col-span-6 space-y-6">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] mb-2">
                17 · Start a Conversation
              </div>
              <h2
                className="font-heading text-[42px] font-extrabold text-[#101D38] tracking-[-0.025em] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Let&rsquo;s Work Together
              </h2>
            </div>

            <div className="py-4 border-y border-[#E2E8F0]">
              <BrandLockup variant="light-bg" size="md" showSubtitle />
              <div className="text-[13px] text-[#556275] mt-3">
                Brand Owner:{' '}
                <strong className="text-[#101D38] font-semibold">{BRAND.owner}</strong>
              </div>
            </div>

            <p className="font-heading text-[18px] font-semibold text-[#101D38] leading-[1.45] max-w-[460px]">
              &ldquo;Have a Project in Mind? Let&rsquo;s Discuss How We Can Help Your Business.&rdquo;
            </p>

            <p className="text-[13px] text-[#556275] leading-[1.6] max-w-[450px]">
              Open to collaborating with local businesses, restaurants, gyms, coaching
              institutes, retail shops, startups, and companies for data reporting and
              creative design projects.
            </p>
          </div>

          {/* Right Editable Contact Panel */}
          <div className="col-span-6 bg-[#F3F6FA] border border-[#DDE4EE] rounded-2xl p-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="font-heading text-[15px] font-bold text-[#101D38]">
                  Direct Contact Details
                </div>
                <div className="text-[11px] text-[#556275]">
                  Editable placeholders — update before sharing PDF
                </div>
              </div>
              {onEditClick && (
                <button
                  onClick={onEditClick}
                  className="no-print flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] hover:text-[#101D38] transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Details
                </button>
              )}
            </div>

            <div className="space-y-3.5">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-white border border-[#DDE4EE] rounded-xl px-4 py-3 flex items-center gap-4"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#101D38] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#556275]">
                        {item.label}
                      </div>
                      <div className="font-heading text-[14px] font-semibold text-[#101D38] truncate mt-0.5">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 18: THANK YOU CLOSING PAGE
   ======================================================================== */
export const Slide18ThankYou: React.FC<{ contact: ContactInfo }> = ({ contact }) => (
  <SlideChrome pageNumber={18} sectionLabel="" dark hideHeader hideFooter>
    <div className="relative w-full h-full bg-[#101D38] overflow-hidden">
      <SafeImage
        src={IMAGES.coverAbstract}
        alt="Minimal navy abstract data lines"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 50%, rgba(16,29,56,0.92) 0%, rgba(16,29,56,0.82) 55%, rgba(16,29,56,0.68) 100%)',
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#2563EB]" />

      <div className="relative z-10 h-full flex flex-col justify-between px-16 py-12 text-white">
        <div className="flex items-center justify-between">
          <BrandLockup variant="dark-bg" size="sm" />
          <div className="font-mono text-[11px] text-[#93C5FD] tabular-nums">18 / 18</div>
        </div>

        <div className="my-auto max-w-[740px]">
          <div className="mb-6">
            <BrandLogoMark size={64} variant="light" />
          </div>
          <h2
            className="font-heading text-[48px] font-extrabold tracking-[-0.025em] leading-[1.08] text-white"
            style={{ textWrap: 'balance' }}
          >
            Thank You for Exploring Our Work.
          </h2>
          <div className="w-16 h-[3px] bg-[#2563EB] my-6" />
          <p className="font-body text-[20px] text-[#DBEAFE] leading-[1.45]">
            &ldquo;{BRAND.tagline}&rdquo;
          </p>
          <p className="text-[13.5px] text-[#93A5C0] mt-4 max-w-[540px] leading-relaxed">
            Reach out anytime to discuss sales dashboards, business performance
            reports, social media design packs, or complete promotional branding.
          </p>
          <div className="flex items-center gap-3 mt-7 text-[13px] font-semibold text-[#60A5FA]">
            <span>Ready to start a project with {BRAND.shortName}?</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div
          className="flex items-center justify-between pt-6 text-[12px] text-[#CBD5E1]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.14)' }}
        >
          <div className="flex items-center gap-6">
            <span>{BRAND.owner}</span>
            <span aria-hidden="true">·</span>
            <span>{contact.email}</span>
            <span aria-hidden="true">·</span>
            <span>{contact.instagram}</span>
          </div>
          <div className="text-[#93C5FD] font-medium">
            Data Analytics · Graphic Design
          </div>
        </div>
      </div>
    </div>
  </SlideChrome>
);
