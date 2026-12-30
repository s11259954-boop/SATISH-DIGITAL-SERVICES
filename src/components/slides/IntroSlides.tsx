import React from 'react';
import {
  BarChart3,
  FileSpreadsheet,
  Filter,
  TrendingUp,
  Users,
  PieChart,
  LayoutDashboard,
  FileBarChart2,
  Instagram,
  Share2,
  Megaphone,
  Youtube,
  BookOpen,
  UtensilsCrossed,
  Flag,
  Layers,
  Target,
  Compass,
  Lightbulb,
} from 'lucide-react';
import { BRAND, IMAGES } from '../../data/portfolioData';
import { BrandLockup, BrandLogoMark } from '../BrandLogo';
import { SlideChrome, SlideTitleBlock, SafeImage } from '../SlideChrome';

/* ========================================================================
   PAGE 1: PREMIUM CORPORATE COVER PAGE
   ======================================================================== */
export const Slide01Cover: React.FC = () => (
  <SlideChrome pageNumber={1} sectionLabel="" dark hideHeader hideFooter>
    <div className="relative w-full h-full bg-[#101D38] overflow-hidden">
      {/* Generated abstract data artwork spanning full frame */}
      <SafeImage
        src={IMAGES.coverAbstract}
        alt="Abstract navy and blue data visualization geometry"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Measured contrast scrim on left so typography stays razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(16,29,56,0.96) 0%, rgba(16,29,56,0.88) 48%, rgba(16,29,56,0.25) 100%)',
        }}
      />
      {/* Top & bottom precision hairlines */}
      <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#2563EB]" />

      <div className="relative z-10 h-full flex flex-col justify-between px-16 py-12">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <BrandLockup variant="dark-bg" size="md" showSubtitle={false} />
          <div className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#93C5FD]">
            Business Portfolio · 2026
          </div>
        </div>

        {/* Center Hero Typography */}
        <div className="max-w-[700px] my-auto">
          <div className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.2em] uppercase text-[#60A5FA] mb-6">
            <span>Data Analytics</span>
            <span className="w-1 h-1 rounded-full bg-[#60A5FA]" aria-hidden="true" />
            <span>Graphic Design</span>
          </div>

          <h1
            className="font-heading text-[60px] font-extrabold text-white tracking-[-0.025em] leading-[1.03] mb-6"
            style={{ textWrap: 'balance' }}
          >
            SATISH DIGITAL
            <br />
            SERVICES
          </h1>

          <div className="w-20 h-[3px] bg-[#2563EB] mb-6" />

          <p className="font-body text-[20px] font-normal text-[#E2E8F0] leading-[1.45] max-w-[540px]">
            {BRAND.tagline}
          </p>

          <p className="font-body text-[13.5px] text-[#94A3B8] leading-[1.6] max-w-[490px] mt-5">
            Structured business reporting, visual analytics dashboards, and modern
            commercial design solutions built for growing local businesses, retail
            brands, restaurants, gyms, and startups.
          </p>
        </div>

        {/* Bottom Metadata Row */}
        <div
          className="flex items-end justify-between pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.14)' }}
        >
          <div className="flex items-center gap-12">
            <div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#93C5FD] mb-1">
                Brand Owner
              </div>
              <div className="font-heading text-[14px] font-semibold text-white">
                {BRAND.owner}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#93C5FD] mb-1">
                Practice Focus
              </div>
              <div className="text-[13.5px] font-medium text-[#E2E8F0]">
                Analytics · Business Reporting · Visual Branding
              </div>
            </div>
          </div>

          <div className="font-mono text-[12px] text-[#93C5FD] tabular-nums">
            01 / 18
          </div>
        </div>
      </div>
    </div>
  </SlideChrome>
);

/* ========================================================================
   PAGE 2: ABOUT US
   ======================================================================== */
export const Slide02About: React.FC = () => {
  const focusAreas = [
    { icon: BarChart3, title: 'Data Analysis', desc: 'Structuring raw sales and operational records into clear answers.' },
    { icon: FileBarChart2, title: 'Business Reporting', desc: 'Monthly summaries that highlight performance and key trends.' },
    { icon: LayoutDashboard, title: 'Sales Dashboard', desc: 'Visual KPI views for quick revenue and product tracking.' },
    { icon: Users, title: 'Customer Insights', desc: 'Understanding buying patterns, segments, and repeat behaviour.' },
    { icon: Instagram, title: 'Social Media Design', desc: 'Consistent, on-brand posts, carousels, and story creatives.' },
    { icon: Megaphone, title: 'Business Promotion', desc: 'Offer posters, banners, and campaigns built for attention.' },
    { icon: Layers, title: 'Digital Content Creation', desc: 'Ready-to-publish visual assets tailored for online channels.' },
  ];

  return (
    <SlideChrome pageNumber={2} sectionLabel="About Us">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="02 · Brand Overview"
          title="About Satish Digital Services"
          subtitle="An emerging digital service brand dedicated to analytical clarity and purposeful commercial design."
        />

        <div className="grid grid-cols-12 gap-9 flex-1 min-h-0 items-stretch">
          {/* Left Narrative + Mission */}
          <div className="col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-[14px] leading-[1.7] text-[#202938]">
                Satish Digital Services is an emerging digital service brand focused
                on <strong>Data Analytics</strong> and{' '}
                <strong>Creative Graphic Design</strong>. Founded by{' '}
                <strong>{BRAND.owner}</strong>, the practice brings structured
                thinking and clean visual execution together under one roof.
              </p>
              <p className="text-[13.5px] leading-[1.7] text-[#556275]">
                We aim to help businesses organize their information, understand
                their performance, and build a stronger visual identity across
                digital and print touchpoints. Every project combines analytical
                thinking, creativity, and modern digital tools to deliver practical
                business solutions.
              </p>
            </div>

            <div className="bg-[#F3F6FA] p-6 rounded-xl border border-[#E2E8F0]">
              <div className="flex items-center gap-2 text-[#2563EB] text-[11px] font-semibold uppercase tracking-[0.12em] mb-2">
                <Target className="w-3.5 h-3.5" />
                Brand Mission
              </div>
              <p className="font-heading text-[14.5px] font-semibold text-[#101D38] leading-[1.55]">
                &ldquo;{BRAND.mission}&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#E2E8F0]">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] mb-0.5">
                  <Compass className="w-3.5 h-3.5" />
                  Clarity
                </div>
                <p className="text-[11px] text-[#556275] leading-snug">
                  Data explained in plain business language.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] mb-0.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Creativity
                </div>
                <p className="text-[11px] text-[#556275] leading-snug">
                  Purposeful layouts free from visual clutter.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] mb-0.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Honesty
                </div>
                <p className="text-[11px] text-[#556275] leading-snug">
                  Transparent scope and realistic deliverables.
                </p>
              </div>
            </div>
          </div>

          {/* Right Studio Photo + Focus Areas */}
          <div className="col-span-7 flex flex-col gap-5 min-h-0">
            <div className="h-[220px] rounded-xl overflow-hidden border border-[#E2E8F0] relative shrink-0">
              <SafeImage
                src={IMAGES.aboutStudio}
                alt="Clean corporate studio desk with laptop and notebook"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 flex items-end p-5"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,29,56,0) 40%, rgba(16,29,56,0.82) 100%)',
                }}
              >
                <div className="text-white">
                  <div className="text-[10px] tracking-[0.14em] uppercase text-[#93C5FD] font-semibold">
                    Independent Digital Service Practice
                  </div>
                  <div className="font-heading text-[16px] font-bold mt-0.5">
                    Structured Analytics · Purposeful Visual Communication
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-0 flex flex-col">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#101D38] mb-3">
                Core Focus Areas
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {focusAreas.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div
                      key={area.title}
                      className="flex items-start gap-3 py-2 border-b border-[#EBF0F6]"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#F3F6FA] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-heading text-[12.5px] font-semibold text-[#101D38]">
                          {area.title}
                        </div>
                        <div className="text-[11px] text-[#556275] leading-snug mt-0.5">
                          {area.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 3: OUR SERVICES
   ======================================================================== */
export const Slide03Services: React.FC = () => {
  const analyticsServices = [
    { icon: FileSpreadsheet, title: 'Excel Data Analysis', desc: 'Formulas, pivot tables, lookups, and structured summaries.' },
    { icon: BarChart3, title: 'Google Sheets Reporting', desc: 'Collaborative live trackers and clean shareable sheets.' },
    { icon: Filter, title: 'Data Cleaning', desc: 'Removing duplicates, fixing formats, and organizing raw files.' },
    { icon: TrendingUp, title: 'Sales Analysis', desc: 'Product performance, revenue trends, and seasonal comparisons.' },
    { icon: Users, title: 'Customer Analysis', desc: 'Segmenting buyers, repeat rates, and purchase frequency.' },
    { icon: FileBarChart2, title: 'Business Performance Reports', desc: 'Monthly revenue, expense, and profit clarity reports.' },
    { icon: PieChart, title: 'Data Visualization', desc: 'Clear bar, column, line, and distribution charts.' },
    { icon: LayoutDashboard, title: 'Dashboard Development', desc: 'Single-page executive views built for fast decisions.' },
  ];

  const designServices = [
    { icon: Instagram, title: 'Instagram Post Design', desc: 'Scroll-stopping square and portrait posts with clear hierarchy.' },
    { icon: Share2, title: 'Social Media Creatives', desc: 'Branded visual packs for Instagram, Facebook, and WhatsApp.' },
    { icon: Megaphone, title: 'Business Ad Posters', desc: 'Promotional offers, launch announcements, and sale graphics.' },
    { icon: Youtube, title: 'YouTube Thumbnails', desc: 'High-contrast thumbnails designed for clarity at small sizes.' },
    { icon: BookOpen, title: 'Product Catalogue Design', desc: 'Multi-page digital lookbooks and structured product sheets.' },
    { icon: UtensilsCrossed, title: 'Restaurant Menu Design', desc: 'Appetizing print and QR-ready digital dining menus.' },
    { icon: Flag, title: 'Promotional Banners', desc: 'Wide-format banners for storefronts, websites, and events.' },
    { icon: Layers, title: 'Business Branding', desc: 'Cohesive logos, color systems, typography, and guidelines.' },
  ];

  return (
    <SlideChrome pageNumber={3} sectionLabel="Our Services" bgClass="bg-[#F3F6FA]">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="03 · Service Catalog"
          title="What We Do"
          subtitle="Two complementary digital disciplines designed to help local businesses, retail brands, and startups operate smarter and stand out visually."
        />

        <div className="grid grid-cols-2 gap-8 flex-1 min-h-0">
          {/* Section A: Data Analytics */}
          <div className="bg-white rounded-xl border border-[#DDE4EE] p-6 flex flex-col">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0]">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  Section A
                </div>
                <h3 className="font-heading text-[20px] font-bold text-[#101D38] mt-0.5">
                  Data Analytics
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#101D38] flex items-center justify-center text-white">
                <BarChart3 className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-3.5 flex-1">
              {analyticsServices.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-md bg-[#F3F6FA] flex items-center justify-center text-[#2563EB] shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-heading text-[12px] font-semibold text-[#101D38] leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[10.5px] text-[#556275] leading-[1.4] mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section B: Graphic Design */}
          <div className="bg-white rounded-xl border border-[#DDE4EE] p-6 flex flex-col">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0]">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  Section B
                </div>
                <h3 className="font-heading text-[20px] font-bold text-[#101D38] mt-0.5">
                  Graphic Design
                </h3>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#2563EB] flex items-center justify-center text-white">
                <Layers className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-3.5 flex-1">
              {designServices.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-md bg-[#F3F6FA] flex items-center justify-center text-[#101D38] shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-heading text-[12px] font-semibold text-[#101D38] leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[10.5px] text-[#556275] leading-[1.4] mt-0.5">
                        {item.desc}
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
   PAGE 4: BRAND IDENTITY GUIDELINES
   ======================================================================== */
export const Slide04BrandIdentity: React.FC = () => {
  const palette = [
    { name: 'Navy Blue', role: 'Primary', hex: '#101D38', text: '#FFFFFF', usage: 'Headers, covers, authority' },
    { name: 'Royal Blue', role: 'Secondary', hex: '#2563EB', text: '#FFFFFF', usage: 'Charts, CTAs, highlights' },
    { name: 'Sky Blue', role: 'Accent', hex: '#60A5FA', text: '#101D38', usage: 'Data series, subtle cues' },
    { name: 'Soft Slate', role: 'Light Surface', hex: '#F3F6FA', text: '#101D38', usage: 'Dashboard & card canvas' },
    { name: 'Pure White', role: 'Background', hex: '#FFFFFF', text: '#101D38', usage: 'Primary open whitespace', border: true },
    { name: 'Dark Charcoal', role: 'Body Text', hex: '#202938', text: '#FFFFFF', usage: 'Readable body copy' },
  ];

  return (
    <SlideChrome pageNumber={4} sectionLabel="Brand Identity">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="04 · Visual Guidelines"
          title="Our Brand Identity"
          subtitle="A cohesive corporate system combining analytical precision with modern editorial restraint."
        />

        <div className="grid grid-cols-12 gap-7 flex-1 min-h-0">
          {/* Left: Logo System & Usage */}
          <div className="col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Primary Logo on White */}
              <div className="border border-[#DDE4EE] rounded-xl p-5 flex flex-col justify-between bg-white h-[175px]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#556275]">
                  Primary Logo · Light Canvas
                </div>
                <div className="flex items-center justify-center my-auto">
                  <BrandLockup variant="light-bg" size="sm" showSubtitle />
                </div>
                <div className="text-[10px] text-[#64748B]">
                  Use on white or light #F3F6FA surfaces
                </div>
              </div>

              {/* Secondary Logo on Dark Navy */}
              <div className="rounded-xl p-5 flex flex-col justify-between bg-[#101D38] h-[175px]">
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#93C5FD]">
                  Reversed Logo · Dark Canvas
                </div>
                <div className="flex items-center justify-center my-auto">
                  <BrandLockup variant="dark-bg" size="sm" showSubtitle />
                </div>
                <div className="text-[10px] text-[#93A5C0]">
                  Use on Navy #101D38 covers &amp; banners
                </div>
              </div>
            </div>

            {/* Logo Symbol Breakdown + Usage Rules */}
            <div className="border border-[#DDE4EE] rounded-xl p-5 bg-[#F3F6FA] flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 shrink-0">
                  <BrandLogoMark size={64} variant="color" />
                  <BrandLogoMark size={64} variant="navy" />
                  <BrandLogoMark size={64} variant="light" />
                </div>
                <div>
                  <div className="font-heading text-[13px] font-bold text-[#101D38]">
                    The &ldquo;SD&rdquo; Monogram Concept
                  </div>
                  <p className="text-[11.5px] text-[#556275] leading-[1.55] mt-1">
                    Ascending bar geometry captures Data Analytics and growth trends,
                    while the balanced geometric &ldquo;D&rdquo; frame represents
                    precision Graphic Design and structured delivery.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3.5 border-t border-[#DDE4EE] text-[10.5px]">
                <div>
                  <div className="font-semibold text-[#101D38]">Clear Space</div>
                  <div className="text-[#556275] mt-0.5">Maintain padding equal to ½ icon height around the mark.</div>
                </div>
                <div>
                  <div className="font-semibold text-[#101D38]">Minimum Size</div>
                  <div className="text-[#556275] mt-0.5">Keep mark at least 24px digital or 8mm in print.</div>
                </div>
                <div>
                  <div className="font-semibold text-[#101D38]">Integrity</div>
                  <div className="text-[#556275] mt-0.5">Do not stretch, recolor, rotate, or add drop shadows.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Color Palette & Typography */}
          <div className="col-span-6 flex flex-col gap-4">
            {/* Color Palette */}
            <div className="border border-[#DDE4EE] rounded-xl p-5 bg-white">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] mb-3">
                Brand Colour Palette
              </div>
              <div className="grid grid-cols-3 gap-3">
                {palette.map((c) => (
                  <div
                    key={c.hex}
                    className="rounded-lg overflow-hidden"
                    style={{ border: '1px solid #E2E8F0' }}
                  >
                    <div
                      className="h-14 px-3 py-2 flex items-end justify-between"
                      style={{
                        backgroundColor: c.hex,
                        color: c.text,
                        borderBottom: c.border ? '1px solid #E2E8F0' : undefined,
                      }}
                    >
                      <span className="font-mono text-[11px] font-medium">{c.hex}</span>
                    </div>
                    <div className="px-2.5 py-2 bg-white">
                      <div className="font-heading text-[11px] font-bold text-[#101D38] leading-tight">
                        {c.name}
                      </div>
                      <div className="text-[9.5px] text-[#556275] mt-0.5">
                        {c.role} · {c.usage}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography System */}
            <div className="border border-[#DDE4EE] rounded-xl p-5 bg-white flex-1 flex flex-col justify-between">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] mb-2">
                Typography Hierarchy
              </div>
              <div className="grid grid-cols-3 gap-4 items-center">
                <div className="bg-[#F3F6FA] rounded-lg p-3.5">
                  <div className="font-heading text-[32px] font-bold text-[#101D38] leading-none">
                    Aa
                  </div>
                  <div className="font-heading text-[12px] font-bold text-[#101D38] mt-2">
                    Montserrat Bold
                  </div>
                  <div className="text-[10px] text-[#556275]">
                    Headings &amp; KPI titles
                  </div>
                </div>
                <div className="bg-[#F3F6FA] rounded-lg p-3.5">
                  <div className="font-body text-[32px] font-semibold text-[#2563EB] leading-none">
                    Aa
                  </div>
                  <div className="font-body text-[12px] font-semibold text-[#101D38] mt-2">
                    Poppins SemiBold
                  </div>
                  <div className="text-[10px] text-[#556275]">
                    Subheadings &amp; labels
                  </div>
                </div>
                <div className="bg-[#F3F6FA] rounded-lg p-3.5">
                  <div className="font-body text-[32px] font-normal text-[#202938] leading-none">
                    Aa
                  </div>
                  <div className="font-body text-[12px] font-medium text-[#101D38] mt-2">
                    Poppins Regular
                  </div>
                  <div className="text-[10px] text-[#556275]">
                    Body prose &amp; notes
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-[#EBF0F6] text-[10.5px] text-[#556275]">
                <span>Visual Elements: Clean hairline grids, flat single-elevation cards, tabular numbers.</span>
                <span className="font-mono text-[#101D38] tabular-nums">12,480.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
