import React from 'react';
import {
  FileSpreadsheet,
  Table2,
  Code2,
  Database,
  Filter,
  BarChart3,
  FileBarChart2,
  LayoutDashboard,
  Terminal,
  Instagram,
  Layers,
  Megaphone,
  Youtube,
  BookOpen,
  UtensilsCrossed,
  Palette,
  Sparkles,
} from 'lucide-react';
import { IMAGES } from '../../data/portfolioData';
import { SlideChrome, SlideTitleBlock, SafeImage } from '../SlideChrome';

/* ========================================================================
   PAGE 5: DATA ANALYTICS CAPABILITIES (Honest distinction: Working vs Learning)
   ======================================================================== */
export const Slide05AnalyticsSkills: React.FC = () => {
  const workingSkills = [
    {
      icon: FileSpreadsheet,
      name: 'Microsoft Excel',
      desc: 'Formulas, pivot tables, conditional formatting, XLOOKUP/VLOOKUP, and structured monthly sales sheets.',
      applied: 'Used in Retail Sales & P&L demos',
    },
    {
      icon: Table2,
      name: 'Google Sheets',
      desc: 'Cloud-based tracking sheets, automated summaries, dropdown filters, and live shareable business reports.',
      applied: 'Ideal for daily SME tracking',
    },
    {
      icon: Filter,
      name: 'Data Cleaning',
      desc: 'Standardizing dates and names, removing duplicates, handling missing entries, and validating totals.',
      applied: 'Step 2 of every analytics project',
    },
    {
      icon: BarChart3,
      name: 'Data Visualization',
      desc: 'Selecting clear bar, column, line, and pie charts with readable labels, units, and accurate scales.',
      applied: 'Demonstrated on Pages 7–9 & 14',
    },
    {
      icon: FileBarChart2,
      name: 'Business Reporting',
      desc: 'Combining KPI snapshots, variance tables, and concise written insights for non-technical owners.',
      applied: 'Structured executive summaries',
    },
    {
      icon: LayoutDashboard,
      name: 'Dashboard Development',
      desc: 'Single-view KPI layouts organizing revenue, product mix, and customer segments at a glance.',
      applied: 'Built for desktop & PDF review',
    },
  ];

  const learningSkills = [
    {
      icon: Code2,
      name: 'Python',
      stage: 'Currently Learning',
      desc: 'Building foundational fluency in scripting, loops, functions, and basic automation for repeatable data tasks.',
    },
    {
      icon: Terminal,
      name: 'Pandas',
      stage: 'Currently Learning',
      desc: 'Practicing DataFrame filtering, grouping, merging, and summary statistics on sample CSV datasets.',
    },
    {
      icon: Database,
      name: 'SQL',
      stage: 'Currently Learning',
      desc: 'Studying SELECT queries, WHERE filtering, GROUP BY aggregations, and table JOIN fundamentals.',
    },
  ];

  return (
    <SlideChrome pageNumber={5} sectionLabel="Data Analytics Capabilities">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="05 · Technical Toolkit"
          title="Data Analytics Capabilities"
          subtitle="An honest overview of core working skills applied in our portfolio projects alongside emerging technical tools currently in development."
        />

        <div className="grid grid-cols-12 gap-7 flex-1 min-h-0">
          {/* Working / Demonstrated Capabilities */}
          <div className="col-span-8 flex flex-col">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#DDE4EE]">
              <div className="font-heading text-[13px] font-bold text-[#101D38]">
                Demonstrated Working Areas
              </div>
              <div className="text-[10.5px] font-medium text-[#2563EB]">
                Applied in Portfolio Projects 01–03
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1">
              {workingSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="bg-white border border-[#DDE4EE] rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#101D38] text-white flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="font-heading text-[13.5px] font-bold text-[#101D38]">
                          {skill.name}
                        </div>
                      </div>
                      <p className="text-[11.5px] text-[#556275] leading-[1.5]">
                        {skill.desc}
                      </p>
                    </div>
                    <div className="text-[10px] font-medium text-[#2563EB] mt-2.5 pt-2 border-t border-[#F1F5F9]">
                      {skill.applied}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Currently Learning Tools */}
          <div className="col-span-4 flex flex-col">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#DDE4EE]">
              <div className="font-heading text-[13px] font-bold text-[#101D38]">
                Developing &amp; Learning
              </div>
              <div className="text-[10.5px] font-medium text-[#556275]">
                In Active Practice
              </div>
            </div>

            <div className="flex flex-col gap-3.5 flex-1">
              {learningSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="bg-[#F3F6FA] border border-[#DDE4EE] rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white border border-[#DDE4EE] text-[#2563EB] flex items-center justify-center">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="font-heading text-[14px] font-bold text-[#101D38]">
                            {skill.name}
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-[#2563EB]">
                          {skill.stage}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#556275] leading-[1.5]">
                        {skill.desc}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="bg-[#101D38] text-white rounded-xl p-4 mt-auto">
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA] mb-1">
                  Transparency Principle
                </div>
                <p className="text-[11px] text-[#E2E8F0] leading-[1.5]">
                  Project deliverables focus on proven spreadsheet, cleaning, and
                  reporting workflows. Python, Pandas, and SQL are noted as growing
                  skills—not overstated as production expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 6: CREATIVE DESIGN CAPABILITIES
   ======================================================================== */
export const Slide06DesignSkills: React.FC = () => {
  const capabilities = [
    { icon: Instagram, title: 'Social Media Post Design', note: '1:1 & 4:5 Feeds' },
    { icon: Layers, title: 'Instagram Carousel Design', note: 'Multi-slide Stories' },
    { icon: Megaphone, title: 'Advertisement Design', note: 'Print & Digital Ads' },
    { icon: Sparkles, title: 'Promotional Graphics', note: 'Sales & Festival Offers' },
    { icon: Youtube, title: 'YouTube Thumbnail Design', note: '16:9 High Contrast' },
    { icon: BookOpen, title: 'Product Catalogue', note: 'Structured Lookbooks' },
    { icon: UtensilsCrossed, title: 'Restaurant Menu', note: 'Print & QR Formats' },
    { icon: Palette, title: 'Typography & Colour', note: 'Brand Harmony' },
  ];

  return (
    <SlideChrome pageNumber={6} sectionLabel="Creative Design Capabilities" bgClass="bg-[#F3F6FA]">
      <div className="h-full px-14 py-7 flex flex-col">
        <SlideTitleBlock
          kicker="06 · Creative Toolkit"
          title="Creative Design Capabilities"
          subtitle="Structured visual communication designed to help businesses attract attention, present offers clearly, and build brand trust."
        />

        <div className="grid grid-cols-12 gap-7 flex-1 min-h-0">
          {/* Left: 8 Core Capabilities */}
          <div className="col-span-5 grid grid-cols-1 gap-2 content-start">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="bg-white border border-[#DDE4EE] rounded-lg px-4 py-2.5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-md bg-[#F3F6FA] text-[#2563EB] flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-heading text-[12px] font-bold text-[#101D38]">
                        {String(idx + 1).padStart(2, '0')}. {cap.title}
                      </div>
                    </div>
                  </div>
                  <div className="text-[10.5px] font-medium text-[#556275] whitespace-nowrap">
                    {cap.note}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Mini Design Sample Board */}
          <div className="col-span-7 grid grid-cols-12 gap-4 min-h-0">
            {/* Sample 1: YouTube Thumbnail Mockup */}
            <div className="col-span-12 h-[205px] rounded-xl overflow-hidden bg-[#101D38] relative flex border border-[#DDE4EE]">
              <div className="w-[54%] p-6 flex flex-col justify-between z-10">
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                  Sample · YouTube Thumbnail (16:9)
                </div>
                <div>
                  <div className="font-heading text-[26px] font-extrabold text-white leading-[1.08]">
                    5 EXCEL TRICKS
                  </div>
                  <div className="font-heading text-[20px] font-bold text-[#60A5FA] leading-tight mt-0.5">
                    TO SAVE HOURS
                  </div>
                </div>
                <div className="text-[11px] text-[#CBD5E1]">
                  Clear hierarchy · High contrast · Instant mobile readability
                </div>
              </div>
              <div className="w-[46%] relative overflow-hidden">
                <SafeImage
                  src={IMAGES.aboutStudio}
                  alt="Workspace thumbnail preview"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, #101D38 0%, rgba(16,29,56,0.2) 55%, rgba(16,29,56,0.05) 100%)',
                  }}
                />
              </div>
            </div>

            {/* Sample 2: Instagram Carousel Cover */}
            <div className="col-span-4 rounded-xl bg-white border border-[#DDE4EE] p-4 flex flex-col justify-between">
              <div className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                Instagram Carousel
              </div>
              <div>
                <div className="font-heading text-[18px] font-extrabold text-[#101D38] leading-[1.15]">
                  Why Clean Data Drives Better Offers
                </div>
                <p className="text-[10.5px] text-[#556275] mt-2 leading-snug">
                  Structured 5-slide educational deck designed for shares &amp; saves.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2.5 border-t border-[#EBF0F6] text-[10px] font-semibold text-[#101D38]">
                <span>Swipe 01 / 05</span>
                <span className="text-[#2563EB]">→</span>
              </div>
            </div>

            {/* Sample 3: Product Catalogue Sheet */}
            <div className="col-span-4 rounded-xl overflow-hidden border border-[#DDE4EE] bg-white flex flex-col">
              <div className="h-[118px] relative overflow-hidden">
                <SafeImage
                  src={IMAGES.fashionLookbook}
                  alt="Catalogue cover preview"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                    Product Catalogue
                  </div>
                  <div className="font-heading text-[13px] font-bold text-[#101D38] mt-0.5">
                    Linen Edit · SS26
                  </div>
                </div>
                <div className="text-[10px] text-[#556275]">
                  12-page digital &amp; print lookbook
                </div>
              </div>
            </div>

            {/* Sample 4: Restaurant Food Poster Mini */}
            <div className="col-span-4 rounded-xl overflow-hidden border border-[#DDE4EE] relative">
              <SafeImage
                src={IMAGES.restaurantHero}
                alt="Restaurant ad sample"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 p-4 flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,29,56,0.2) 0%, rgba(16,29,56,0.88) 100%)',
                }}
              >
                <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                  Menu &amp; Offer Ad
                </div>
                <div>
                  <div className="font-heading text-[14px] font-bold text-white leading-tight">
                    Chef&rsquo;s Evening Special
                  </div>
                  <div className="text-[10.5px] text-[#E2E8F0] mt-0.5">
                    Warm food focus · Clean type
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
