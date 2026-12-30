import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Table2,
  Filter,
  TrendingUp,
  Users,
  PieChart,
  FileBarChart2,
  LayoutDashboard,
  Instagram,
  Share2,
  Megaphone,
  Youtube,
  BookOpen,
  UtensilsCrossed,
  Flag,
  Layers,
  Target,
  Eye,
  ArrowRight,
  X,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';
import { BRAND, IMAGES } from '../../data/portfolioData';
import {
  ANALYTICS_SERVICES,
  DESIGN_SERVICES,
  ANALYTICS_SKILLS,
  DESIGN_SKILLS,
  ServiceItem,
} from '../../data/websiteData';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FileSpreadsheet,
  Table2,
  Filter,
  TrendingUp,
  Users,
  PieChart,
  FileBarChart2,
  LayoutDashboard,
  Instagram,
  Share2,
  Megaphone,
  Youtube,
  BookOpen,
  UtensilsCrossed,
  Flag,
  Layers,
};

export const AboutSection: React.FC = () => {
  const coreValues = [
    { name: 'Creativity', desc: 'Clean, purposeful visual design built to communicate clearly.' },
    { name: 'Accuracy', desc: 'Every total, chart, and report checked carefully against source data.' },
    { name: 'Quality', desc: 'Modern typography, disciplined spacing, and print-ready exports.' },
    { name: 'Transparency', desc: 'Honest communication on scope, tools, and realistic timelines.' },
    { name: 'Continuous Learning', desc: 'Steady growth across modern analytics and creative workflows.' },
  ];

  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
                About Us
              </div>
              <h2
                className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
                style={{ textWrap: 'balance' }}
              >
                About Satish Digital Services
              </h2>
              <p className="text-[15px] text-[#202938] leading-[1.75] mt-5">
                Satish Digital Services is an emerging digital service brand focused
                on <strong>Data Analytics</strong> and{' '}
                <strong>Creative Graphic Design</strong>. Founded by{' '}
                <strong>{BRAND.owner}</strong>, our aim is to help businesses
                understand their data, improve their digital presence, and communicate
                their ideas through professional design.
              </p>
              <p className="text-[14.5px] text-[#556275] leading-[1.75] mt-3.5">
                We combine analytical thinking, creativity, and modern digital tools
                to develop useful digital solutions tailored for local businesses,
                restaurants, gyms, coaching institutes, retail shops, and startups.
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#F3F6FA] border border-[#E2E8F0] rounded-xl p-5">
                <div className="flex items-center gap-2 text-[#2563EB] text-[11px] font-semibold uppercase tracking-[0.12em] mb-2">
                  <Target className="w-4 h-4" />
                  Mission
                </div>
                <p className="text-[13.5px] font-medium text-[#101D38] leading-[1.6]">
                  To provide useful, creative and data-driven digital solutions.
                </p>
              </div>
              <div className="bg-[#101D38] text-white rounded-xl p-5">
                <div className="flex items-center gap-2 text-[#60A5FA] text-[11px] font-semibold uppercase tracking-[0.12em] mb-2">
                  <Eye className="w-4 h-4" />
                  Vision
                </div>
                <p className="text-[13.5px] font-medium text-[#E2E8F0] leading-[1.6]">
                  To become a trusted digital services brand for businesses.
                </p>
              </div>
            </div>
          </div>

          {/* Right Studio Photo + Core Values */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-[#DDE4EE] h-[250px] sm:h-[290px]">
              <img
                src={IMAGES.aboutStudio}
                alt="Minimalist digital studio workspace with laptop and notebook"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div>
              <h3 className="font-heading text-[14px] font-bold uppercase tracking-[0.08em] text-[#101D38] mb-3.5">
                Core Values
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coreValues.map((val, idx) => (
                  <div
                    key={val.name}
                    className={`border border-[#E2E8F0] rounded-xl p-4 bg-white ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#2563EB]">
                        0{idx + 1}.
                      </span>
                      <span className="font-heading text-[13.5px] font-bold text-[#101D38]">
                        {val.name}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#556275] leading-relaxed mt-1">
                      {val.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const renderCard = (service: ServiceItem) => {
    const Icon = ICON_MAP[service.iconName] || Layers;
    const isAnalytics = service.category === 'analytics';
    return (
      <div
        key={service.id}
        className="group bg-white border border-[#DDE4EE] hover:border-[#2563EB]/50 rounded-xl p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-[0_12px_30px_-18px_rgba(16,29,56,0.22)]"
      >
        <div>
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors ${
              isAnalytics
                ? 'bg-[#101D38] text-white group-hover:bg-[#2563EB]'
                : 'bg-[#F3F6FA] text-[#2563EB] group-hover:bg-[#101D38] group-hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <h4 className="font-heading text-[15px] font-bold text-[#101D38] leading-snug">
            {service.title}
          </h4>
          <p className="text-[13px] text-[#556275] leading-[1.6] mt-2">
            {service.shortDesc}
          </p>
        </div>
        <button
          onClick={() => setSelectedService(service)}
          className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2563EB] hover:text-[#101D38] transition-colors cursor-pointer self-start"
        >
          Learn More
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  };

  return (
    <section id="services" className="bg-[#F3F6FA] py-20 lg:py-24 border-y border-[#E2E8F0]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="max-w-[680px]">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
            Our Services
          </div>
          <h2
            className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
            style={{ textWrap: 'balance' }}
          >
            Practical Digital Services Built Around Clarity &amp; Impact
          </h2>
          <p className="text-[14.5px] text-[#556275] mt-3 leading-[1.65]">
            Choose standalone analytics reports, social media design packs, or combine
            both disciplines for a stronger business presentation.
          </p>
        </div>

        {/* Category A: Data Analytics */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D5DEEA]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#101D38] text-white flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                  Category A
                </div>
                <h3 className="font-heading text-[22px] font-bold text-[#101D38] leading-tight">
                  Data Analytics
                </h3>
              </div>
            </div>
            <p className="text-[13px] text-[#556275]">
              Structured spreadsheets, reports, visuals, and KPI dashboards
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ANALYTICS_SERVICES.map(renderCard)}
          </div>
        </div>

        {/* Category B: Graphic Design */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D5DEEA]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                  Category B
                </div>
                <h3 className="font-heading text-[22px] font-bold text-[#101D38] leading-tight">
                  Graphic Design
                </h3>
              </div>
            </div>
            <p className="text-[13px] text-[#556275]">
              Social creatives, promotional posters, menus, catalogues, and branding
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DESIGN_SERVICES.map(renderCard)}
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#101D38]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-[540px] w-full p-6 sm:p-8 shadow-2xl border border-[#DDE4EE] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-lg hover:bg-[#F3F6FA] flex items-center justify-center text-[#556275] hover:text-[#101D38] cursor-pointer"
              aria-label="Close service details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-1.5">
              {selectedService.category === 'analytics'
                ? 'Data Analytics Service'
                : 'Graphic Design Service'}
            </div>
            <h3 className="font-heading text-[24px] font-bold text-[#101D38]">
              {selectedService.title}
            </h3>
            <p className="text-[14px] text-[#556275] leading-[1.65] mt-3">
              {selectedService.detailIntro}
            </p>

            <div className="mt-6 pt-5 border-t border-[#EBF0F6] space-y-4">
              <div>
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#101D38] mb-2.5">
                  Typical Deliverables
                </div>
                <ul className="space-y-2">
                  {selectedService.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-center gap-2.5 text-[13.5px] text-[#202938]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F3F6FA] rounded-xl p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#556275]">
                  Best Suited For
                </div>
                <div className="text-[13px] font-medium text-[#101D38] mt-1">
                  {selectedService.idealFor}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 rounded-lg border border-[#DDE4EE] text-[13px] font-medium text-[#556275] hover:bg-[#F3F6FA] cursor-pointer"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedService(null);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-lg bg-[#101D38] hover:bg-[#2563EB] text-white text-[13px] font-semibold transition-colors"
              >
                Enquire About This Service
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const SkillsSection: React.FC = () => (
  <section id="skills" className="bg-white py-20 lg:py-24">
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
        <div className="max-w-[650px]">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
            Skills &amp; Tools
          </div>
          <h2
            className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
            style={{ textWrap: 'balance' }}
          >
            Honest Capabilities, Transparent Growth
          </h2>
          <p className="text-[14.5px] text-[#556275] mt-2.5 leading-[1.65]">
            We list tools plainly—no inflated percentages or unverified proficiency
            claims. Core spreadsheet and design tools are applied across sample
            projects while coding tools remain in active learning.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Data Analytics Tools */}
        <div className="border border-[#DDE4EE] rounded-2xl p-6 sm:p-8 bg-[#F3F6FA]">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#D5DEEA]">
            <h3 className="font-heading text-[20px] font-bold text-[#101D38]">
              Data Analytics
            </h3>
            <span className="text-[11.5px] font-medium text-[#556275]">
              6 Focus Areas
            </span>
          </div>
          <div className="space-y-3">
            {ANALYTICS_SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="font-heading text-[14.5px] font-bold text-[#101D38]">
                    {skill.name}
                  </div>
                  <div className="text-[12.5px] text-[#556275] mt-0.5">
                    {skill.note}
                  </div>
                </div>
                <span
                  className={`text-[11.5px] font-semibold whitespace-nowrap shrink-0 ${
                    skill.stage === 'Working Tool'
                      ? 'text-[#101D38]'
                      : 'text-[#2563EB]'
                  }`}
                >
                  {skill.stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Graphic Design Tools */}
        <div className="border border-[#DDE4EE] rounded-2xl p-6 sm:p-8 bg-[#F3F6FA]">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#D5DEEA]">
            <h3 className="font-heading text-[20px] font-bold text-[#101D38]">
              Graphic Design
            </h3>
            <span className="text-[11.5px] font-medium text-[#556275]">
              6 Focus Areas
            </span>
          </div>
          <div className="space-y-3">
            {DESIGN_SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="font-heading text-[14.5px] font-bold text-[#101D38]">
                    {skill.name}
                  </div>
                  <div className="text-[12.5px] text-[#556275] mt-0.5">
                    {skill.note}
                  </div>
                </div>
                <span className="text-[11.5px] font-semibold text-[#101D38] whitespace-nowrap shrink-0">
                  {skill.stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
