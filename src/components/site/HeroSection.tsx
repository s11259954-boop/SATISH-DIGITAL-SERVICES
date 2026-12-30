import React from 'react';
import { ArrowRight, BarChart3, Layers, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from 'recharts';
import { BRAND, IMAGES, RETAIL_QUARTERLY } from '../../data/portfolioData';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#101D38] text-white"
    >
      {/* Subtle abstract artwork background */}
      <img
        src={IMAGES.coverAbstract}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(16,29,56,0.97) 0%, rgba(16,29,56,0.90) 52%, rgba(16,29,56,0.68) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#60A5FA]">
              <span>Data Analytics</span>
              <span aria-hidden="true">·</span>
              <span>Graphic Design</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.owner}</span>
            </div>

            <h1
              className="font-heading text-[34px] sm:text-[46px] xl:text-[54px] font-extrabold leading-[1.07] tracking-[-0.025em] text-white"
              style={{ textWrap: 'balance' }}
            >
              SMART DATA.
              <br />
              CREATIVE DESIGNS.
              <br />
              <span className="text-[#60A5FA]">BETTER BUSINESS.</span>
            </h1>

            <p className="text-[15.5px] sm:text-[17px] text-[#E2E8F0] leading-[1.65] max-w-[540px]">
              Helping businesses make smarter decisions through Data Analytics and
              build stronger digital identities through Creative Graphic Design.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/16 border border-white/20 text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </div>

            <p className="text-[12.5px] text-[#93A5C0] pt-2">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
          </div>

          {/* Right Composite Showcase: Analytics Dashboard + Design Samples */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              {/* Mini Live Analytics Dashboard Card */}
              <div className="col-span-12 bg-white text-[#101D38] rounded-2xl p-5 sm:p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] border border-white/20">
                <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-[#EBF0F6]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-[#101D38] text-white flex items-center justify-center shrink-0">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-heading text-[13.5px] font-bold text-[#101D38]">
                        Quarterly Retail Revenue Preview
                      </div>
                      <div className="text-[11px] text-[#556275]">
                        Illustrative sample dashboard · Demo data
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-heading text-[18px] font-extrabold text-[#101D38] tabular-nums">
                      ₹59.62 L
                    </div>
                    <div className="text-[10.5px] font-medium text-[#2563EB] flex items-center justify-end gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Q4 Peak
                    </div>
                  </div>
                </div>

                <div className="h-[145px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={RETAIL_QUARTERLY}
                      margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="heroRevFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="quarter"
                        tick={{ fontSize: 11, fill: '#556275' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        formatter={(val) => [`₹${Number(val ?? 0).toFixed(2)} L`, 'Revenue']}
                        contentStyle={{ fontSize: 11, borderRadius: 8, borderColor: '#DDE4EE' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenueL"
                        stroke="#2563EB"
                        strokeWidth={2.5}
                        fill="url(#heroRevFill)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Creative Design Sample Thumb 1 */}
              <div className="col-span-6 rounded-xl overflow-hidden relative h-[150px] sm:h-[168px] border border-white/15">
                <img
                  src={IMAGES.restaurantHero}
                  alt="Restaurant graphic design concept"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 p-4 flex flex-col justify-end"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,29,56,0.05) 35%, rgba(16,29,56,0.88) 100%)',
                  }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#93C5FD]">
                    Restaurant Branding
                  </div>
                  <div className="font-heading text-[13.5px] font-bold text-white leading-tight">
                    Menus &amp; Offer Posters
                  </div>
                </div>
              </div>

              {/* Creative Design Sample Thumb 2 */}
              <div className="col-span-6 rounded-xl overflow-hidden relative h-[150px] sm:h-[168px] border border-white/15">
                <img
                  src={IMAGES.fashionLookbook}
                  alt="Fashion retail campaign sample"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 p-4 flex flex-col justify-end"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,29,56,0.05) 35%, rgba(16,29,56,0.88) 100%)',
                  }}
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#93C5FD]">
                    <Layers className="w-3 h-3" />
                    Retail Campaigns
                  </div>
                  <div className="font-heading text-[13.5px] font-bold text-white leading-tight">
                    Social &amp; Lookbook Design
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Capability Bar (no fake numbers or invented clients) */}
        <div className="mt-14 pt-7 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 text-[13px]">
          <div>
            <div className="text-[#60A5FA] font-semibold text-[11px] uppercase tracking-[0.12em]">
              Analytics Focus
            </div>
            <div className="text-white font-medium mt-1">Excel, Sheets &amp; Dashboards</div>
          </div>
          <div>
            <div className="text-[#60A5FA] font-semibold text-[11px] uppercase tracking-[0.12em]">
              Design Focus
            </div>
            <div className="text-white font-medium mt-1">Social Posts, Menus &amp; Posters</div>
          </div>
          <div>
            <div className="text-[#60A5FA] font-semibold text-[11px] uppercase tracking-[0.12em]">
              Built For
            </div>
            <div className="text-white font-medium mt-1">Local Brands, Retail &amp; Startups</div>
          </div>
          <div>
            <div className="text-[#60A5FA] font-semibold text-[11px] uppercase tracking-[0.12em]">
              Approach
            </div>
            <div className="text-white font-medium mt-1">Clear, Honest &amp; Ready-to-Use</div>
          </div>
        </div>
      </div>
    </section>
  );
};
