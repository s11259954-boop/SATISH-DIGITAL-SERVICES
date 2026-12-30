import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';
import {
  RETAIL_PRODUCTS,
  RETAIL_QUARTERLY,
  CUSTOMER_NEW_VS_RETURNING,
  CUSTOMER_SEGMENTS,
  PURCHASE_FREQUENCY,
  MONTHLY_PNL,
  REVENUE_CHANNELS,
  EXPENSE_BREAKDOWN,
} from '../../data/portfolioData';
import {
  ANALYTICS_PROJECTS,
  AnalyticsProjectCard,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../../data/websiteData';

const PIE_COLORS = ['#101D38', '#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#CBD5E1'];

/* ========================================================================
   GRAPHIC DESIGN MOCKUP ARTWORK RENDERER (Used in Grid & Lightbox)
   ======================================================================== */
const DesignArtwork: React.FC<{ item: GalleryItem; expanded?: boolean }> = ({
  item,
  expanded = false,
}) => {
  const heightClass = expanded ? 'min-h-[380px] sm:min-h-[460px]' : 'h-[280px] sm:h-[300px]';

  if (item.variant === 'restaurant-platter' && item.image) {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#101D38]`}>
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 p-6 flex flex-col justify-between text-white"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,29,56,0.72) 0%, rgba(16,29,56,0.08) 48%, rgba(16,29,56,0.92) 100%)',
          }}
        >
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FCD34D]">
              Weekend Special · Dining
            </div>
            <div className={`font-heading font-extrabold leading-tight mt-1 ${expanded ? 'text-[30px]' : 'text-[22px]'}`}>
              Chef&rsquo;s Saffron Platter
            </div>
          </div>
          <div className="flex items-end justify-between border-t border-white/25 pt-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-[#E2E8F0]">Complete Platter</div>
              <div className={`font-heading font-extrabold text-[#FCD34D] tabular-nums leading-none mt-1 ${expanded ? 'text-[32px]' : 'text-[24px]'}`}>
                ₹499
              </div>
            </div>
            <div className="text-right text-[10.5px] text-[#E2E8F0]">
              Dine-In &amp; Delivery
              <br />
              Fri – Sun
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.variant === 'restaurant-burger' && item.image) {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#111318]`}>
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 p-6 flex flex-col justify-between text-white"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,14,18,0.88) 0%, rgba(12,14,18,0.08) 52%, rgba(12,14,18,0.86) 100%)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                Lunch Combo Offer
              </div>
              <div className={`font-heading font-extrabold leading-[1.04] mt-1 ${expanded ? 'text-[32px]' : 'text-[24px]'}`}>
                SMASH &amp; SIP DEAL
              </div>
            </div>
            <div className="bg-[#2563EB] text-white px-2.5 py-2 rounded-lg text-center shrink-0">
              <div className="font-heading text-[15px] font-extrabold leading-none">20%</div>
              <div className="text-[8.5px] uppercase tracking-[0.1em]">OFF</div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/20 text-[11px]">
            <span>Burger · Fries · Citrus Cooler</span>
            <span className="font-heading text-[18px] font-bold tabular-nums">₹349</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.variant === 'fashion-lookbook' && item.image) {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#EAE6DF]`}>
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div
          className="absolute inset-0 p-6 flex flex-col justify-between"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,29,56,0.08) 0%, rgba(16,29,56,0) 45%, rgba(16,29,56,0.88) 100%)',
          }}
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#101D38]">
            New Arrival · SS26
          </div>
          <div className="text-white">
            <div className={`font-heading font-extrabold leading-[1.06] ${expanded ? 'text-[32px]' : 'text-[24px]'}`}>
              NAVY LINEN COLLECTION
            </div>
            <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-white/25 text-[11px]">
              <span>Tailored Essentials</span>
              <span className="text-[#93C5FD] font-semibold">From ₹2,499</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.variant === 'gym-membership' && item.image) {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden bg-[#101D38]`}>
        <img
          src={item.image}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div
          className="absolute inset-0 p-6 flex flex-col justify-between text-white"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,29,56,0.82) 0%, rgba(16,29,56,0.08) 45%, rgba(16,29,56,0.94) 100%)',
          }}
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            Strength &amp; Conditioning
          </div>
          <div>
            <div className={`font-heading font-extrabold leading-[0.98] ${expanded ? 'text-[38px]' : 'text-[28px]'}`}>
              TRAIN
              <br />
              <span className="text-[#60A5FA]">CONSISTENT.</span>
            </div>
            <div className="flex items-end justify-between mt-3 pt-2.5 border-t border-white/25">
              <div>
                <div className="text-[9.5px] uppercase tracking-[0.12em] text-[#CBD5E1]">Quarterly Plan</div>
                <div className="font-heading text-[22px] font-extrabold tabular-nums">₹3,999</div>
              </div>
              <div className="bg-[#2563EB] text-white text-[10.5px] font-semibold px-3 py-1.5 rounded-md">
                Free Trial Pass
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.variant === 'fashion-sale') {
    return (
      <div className={`w-full ${heightClass} bg-[#101D38] text-white p-7 flex flex-col justify-between`}>
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
          Retail Sale Advertisement
        </div>
        <div>
          <div className={`font-heading font-extrabold leading-none tabular-nums ${expanded ? 'text-[64px]' : 'text-[48px]'}`}>
            40% <span className="text-[#60A5FA] text-[0.5em]">OFF</span>
          </div>
          <div className="font-heading text-[18px] font-bold mt-2">End-of-Season Edit</div>
          <p className="text-[12px] text-[#CBD5E1] mt-1.5">
            Selected blazers, shirts &amp; everyday essentials while stocks last.
          </p>
        </div>
        <div className="text-[10.5px] text-[#93C5FD] pt-3 border-t border-white/15 uppercase tracking-[0.12em]">
          In Store &amp; Online Catalogue
        </div>
      </div>
    );
  }

  if (item.variant === 'social-analytics') {
    return (
      <div className={`w-full ${heightClass} bg-[#F3F6FA] text-[#101D38] p-7 flex flex-col justify-between border-b border-[#E2E8F0]`}>
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
          Instagram Post · Educational
        </div>
        <div>
          <div className={`font-heading font-extrabold leading-[1.12] ${expanded ? 'text-[28px]' : 'text-[21px]'}`}>
            3 Weekly Numbers Every Retail Shop Should Track
          </div>
          <div className="mt-4 space-y-1.5 text-[12px] text-[#556275]">
            <div><strong className="text-[#101D38]">01.</strong> Top 5 selling products</div>
            <div><strong className="text-[#101D38]">02.</strong> Average bill / order value</div>
            <div><strong className="text-[#101D38]">03.</strong> Repeat customer percentage</div>
          </div>
        </div>
        <div className="text-[10.5px] font-semibold text-[#101D38] pt-3 border-t border-[#DDE4EE]">
          Satish Digital Services
        </div>
      </div>
    );
  }

  if (item.variant === 'restaurant-menu') {
    return (
      <div className={`w-full ${heightClass} bg-[#101D38] text-white p-7 flex flex-col justify-between`}>
        <div className="flex items-center justify-between pb-3 border-b border-white/15">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
            Evening Bistro Menu
          </span>
          <span className="text-[10px] text-[#93A5C0]">Sample Card</span>
        </div>
        <div className="space-y-3 my-auto text-[12.5px]">
          {[
            { name: 'Herb-Crusted Flatbread', price: '₹280' },
            { name: 'Saffron Risotto Bowl', price: '₹420' },
            { name: 'Classic Smash Burger', price: '₹260' },
            { name: 'Citrus Mint Cooler', price: '₹140' },
          ].map((m) => (
            <div key={m.name} className="flex justify-between items-center pb-2 border-b border-white/10 last:border-0">
              <span className="font-heading font-semibold">{m.name}</span>
              <span className="font-mono text-[#60A5FA] tabular-nums">{m.price}</span>
            </div>
          ))}
        </div>
        <div className="text-[10.5px] text-[#93A5C0]">Print &amp; QR-Ready Menu Layout</div>
      </div>
    );
  }

  if (item.variant === 'gym-pricing') {
    return (
      <div className={`w-full ${heightClass} bg-[#101D38] text-white p-6 flex flex-col justify-between`}>
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
          Membership Comparison
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-auto">
          {[
            { plan: 'Monthly', price: '₹1,499' },
            { plan: 'Quarterly', price: '₹3,999', featured: true },
            { plan: 'Annual', price: '₹12,999' },
          ].map((t) => (
            <div
              key={t.plan}
              className="rounded-lg p-3 text-center"
              style={{
                backgroundColor: t.featured ? '#2563EB' : 'rgba(255,255,255,0.08)',
                border: t.featured ? '1px solid #60A5FA' : '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div className="text-[9.5px] uppercase tracking-[0.1em] text-[#DBEAFE]">{t.plan}</div>
              <div className="font-heading text-[16px] font-extrabold tabular-nums mt-1">{t.price}</div>
            </div>
          ))}
        </div>
        <div className="text-[10.5px] text-[#93A5C0]">Reception Standee &amp; Instagram Graphic</div>
      </div>
    );
  }

  return (
    <div className={`w-full ${heightClass} bg-[#2563EB] text-white p-7 flex flex-col justify-between`}>
      <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#DBEAFE]">
        Festival Post Template
      </div>
      <div>
        <div className={`font-heading font-extrabold leading-[1.1] ${expanded ? 'text-[34px]' : 'text-[26px]'}`}>
          Wishing You Growth &amp; Prosperity
        </div>
        <p className="text-[12.5px] text-[#EFF6FF] mt-3 leading-relaxed">
          Minimal festive greeting adaptable with your brand logo, colors, and seasonal message.
        </p>
      </div>
      <div className="text-[10.5px] text-[#DBEAFE] pt-3 border-t border-white/25">
        Social Media Ready · 1080 × 1080 px
      </div>
    </div>
  );
};

/* ========================================================================
   DATA ANALYTICS PROJECTS SECTION (Interactive Demo Dashboards)
   ======================================================================== */
export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<AnalyticsProjectCard | null>(null);

  return (
    <section id="projects" className="bg-[#F3F6FA] py-20 lg:py-24 border-y border-[#E2E8F0]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div className="max-w-[660px]">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
              Data Analytics Projects
            </div>
            <h2
              className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
              style={{ textWrap: 'balance' }}
            >
              Interactive Demonstration Dashboards
            </h2>
            <p className="text-[14.5px] text-[#556275] mt-2.5 leading-[1.65]">
              Explore three complete analytics workflows built with reconciled,
              fictional sample datasets. Clearly labeled as demonstration projects
              until real client engagements are added.
            </p>
          </div>
          <div className="text-[12px] font-medium text-[#556275]">
            All figures: Illustrative Demo Data
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ANALYTICS_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-[#DDE4EE] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/50 transition-all duration-200 hover:shadow-[0_14px_34px_-20px_rgba(16,29,56,0.28)]"
            >
              <div>
                {/* Crisp Visual Preview Header */}
                <div className="h-[190px] bg-[#101D38] relative overflow-hidden p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[10.5px] text-[#93C5FD] font-semibold uppercase tracking-[0.12em]">
                    <span>{project.number} · Demo</span>
                    <span className="text-white tabular-nums">{project.metricValue}</span>
                  </div>

                  <div className="h-[110px] w-full">
                    {project.id === 'retail' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={RETAIL_QUARTERLY} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
                          <XAxis dataKey="quarter" tick={{ fontSize: 10, fill: '#93C5FD' }} axisLine={false} tickLine={false} />
                          <Bar dataKey="revenueL" fill="#60A5FA" radius={[4, 4, 0, 0]} barSize={32} isAnimationActive={false} />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                    {project.id === 'customer' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={PURCHASE_FREQUENCY} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
                          <XAxis dataKey="bucket" tick={{ fontSize: 9.5, fill: '#93C5FD' }} axisLine={false} tickLine={false} />
                          <Area type="monotone" dataKey="customers" stroke="#60A5FA" fill="#2563EB" fillOpacity={0.45} strokeWidth={2} isAnimationActive={false} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                    {project.id === 'performance' && (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={MONTHLY_PNL.slice(6)} margin={{ top: 6, right: 4, left: 4, bottom: 0 }}>
                          <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#93C5FD' }} axisLine={false} tickLine={false} />
                          <Bar dataKey="profit" fill="#60A5FA" radius={[3, 3, 0, 0]} barSize={20} isAnimationActive={false} />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="text-[11px] font-medium text-[#556275] mb-1">
                    {project.metricLabel}: <strong className="text-[#101D38] tabular-nums">{project.metricValue}</strong> · Demo Data
                  </div>
                  <h3 className="font-heading text-[20px] font-bold text-[#101D38]">
                    {project.title}
                  </h3>
                  <p className="text-[13.5px] text-[#556275] leading-[1.6] mt-2">
                    {project.shortDesc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#EBF0F6] flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-medium text-[#101D38]">
                    {project.tools.map((tool, i) => (
                      <React.Fragment key={tool}>
                        <span>{tool}</span>
                        {i < project.tools.length - 1 && (
                          <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  onClick={() => setActiveProject(project)}
                  className="w-full py-3 rounded-lg bg-[#101D38] hover:bg-[#2563EB] text-white text-[13px] font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  View Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Analytics Project Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#101D38]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-[960px] w-full p-6 sm:p-8 shadow-2xl border border-[#DDE4EE] my-auto max-h-[92vh] overflow-y-auto thin-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  {activeProject.number} · Demonstration Project (Illustrative Sample Data)
                </div>
                <h3 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#101D38] mt-1">
                  {activeProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="w-9 h-9 rounded-lg hover:bg-[#F3F6FA] flex items-center justify-center text-[#556275] hover:text-[#101D38] shrink-0 cursor-pointer"
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeProject.id === 'retail' && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="text-[11px] text-[#556275]">Total Revenue</div>
                    <div className="font-heading text-[22px] font-bold text-[#101D38] tabular-nums">₹59.62 L</div>
                  </div>
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="text-[11px] text-[#556275]">Units Sold</div>
                    <div className="font-heading text-[22px] font-bold text-[#101D38] tabular-nums">3,800</div>
                  </div>
                  <div className="bg-[#101D38] text-white rounded-xl p-4">
                    <div className="text-[11px] text-[#93C5FD]">Top Revenue SKU</div>
                    <div className="font-heading text-[16px] font-bold mt-1">Smart Watches</div>
                  </div>
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="text-[11px] text-[#556275]">Top Volume SKU</div>
                    <div className="font-heading text-[16px] font-bold text-[#101D38] mt-1">Wireless Earbuds</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="border border-[#E2E8F0] rounded-xl p-4 h-[260px] flex flex-col">
                    <div className="font-heading text-[13px] font-bold text-[#101D38] mb-2">Product Revenue (₹ Lakhs)</div>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={RETAIL_PRODUCTS.map((p) => ({ name: p.short, rev: +(p.revenue / 100000).toFixed(2) }))} layout="vertical" margin={{ left: 10, right: 16 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#EBF0F6" />
                          <XAxis type="number" tick={{ fontSize: 10.5 }} />
                          <YAxis type="category" dataKey="name" width={78} tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(v) => [`₹${Number(v ?? 0).toFixed(2)} L`, 'Revenue']} />
                          <Bar dataKey="rev" fill="#2563EB" radius={[0, 4, 4, 0]} isAnimationActive={false} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="border border-[#E2E8F0] rounded-xl p-4 h-[260px] flex flex-col">
                    <div className="font-heading text-[13px] font-bold text-[#101D38] mb-2">Revenue Share %</div>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={RETAIL_PRODUCTS} dataKey="share" nameKey="short" innerRadius={44} outerRadius={78} paddingAngle={2} isAnimationActive={false}>
                            {RETAIL_PRODUCTS.map((_, i) => (
                              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(v) => [`${Number(v ?? 0)}%`, 'Share']} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                <p className="text-[13px] text-[#556275]">
                  <strong className="text-[#101D38]">Business Insight:</strong> Q4 generated ₹18.30 L (+47.6% vs Q1 ₹12.40 L). Smart Watches lead revenue (28.2%), while Wireless Earbuds drive the most orders (920 units).
                </p>
              </div>
            )}

            {activeProject.id === 'customer' && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="border border-[#E2E8F0] rounded-xl p-4 h-[250px] flex flex-col">
                    <div className="font-heading text-[13px] font-bold text-[#101D38] mb-2">New vs Returning (n = 1,200)</div>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={CUSTOMER_NEW_VS_RETURNING} dataKey="value" nameKey="name" innerRadius={46} outerRadius={80} isAnimationActive={false}>
                            {CUSTOMER_NEW_VS_RETURNING.map((e, i) => (
                              <Cell key={i} fill={e.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="text-center text-[11.5px] text-[#556275] tabular-nums">
                      Returning: <strong className="text-[#101D38]">744 (62%)</strong> · New: <strong className="text-[#2563EB]">456 (38%)</strong>
                    </div>
                  </div>
                  <div className="border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-center space-y-4">
                    <div className="font-heading text-[13.5px] font-bold text-[#101D38]">Customer Segmentation</div>
                    {CUSTOMER_SEGMENTS.map((seg) => (
                      <div key={seg.segment}>
                        <div className="flex justify-between text-[12px] mb-1">
                          <span className="font-semibold text-[#101D38]">{seg.segment}</span>
                          <span className="text-[#556275] tabular-nums">{seg.count} ({seg.pct}%)</span>
                        </div>
                        <div className="w-full h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${seg.pct}%`, backgroundColor: seg.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[13px] text-[#556275]">
                  <strong className="text-[#101D38]">Business Insight:</strong> Repeat customers represent 62% of the sample cohort. Targeted reactivation offers for the 168 idle accounts (14%) offer a practical growth lever.
                </p>
              </div>
            )}

            {activeProject.id === 'performance' && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="text-[11px] text-[#556275]">Total Revenue</div>
                    <div className="font-heading text-[22px] font-bold text-[#101D38] tabular-nums">₹56.00 L</div>
                  </div>
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="text-[11px] text-[#556275]">Total Expenses</div>
                    <div className="font-heading text-[22px] font-bold text-[#101D38] tabular-nums">₹36.70 L</div>
                  </div>
                  <div className="bg-[#101D38] text-white rounded-xl p-4">
                    <div className="text-[11px] text-[#93C5FD]">Est. Profit</div>
                    <div className="font-heading text-[22px] font-bold tabular-nums">₹19.30 L</div>
                  </div>
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="text-[11px] text-[#556275]">Net Margin</div>
                    <div className="font-heading text-[22px] font-bold text-[#2563EB] tabular-nums">34.5%</div>
                  </div>
                </div>
                <div className="border border-[#E2E8F0] rounded-xl p-4 h-[260px] flex flex-col">
                  <div className="font-heading text-[13px] font-bold text-[#101D38] mb-2">Monthly Revenue, Expenses &amp; Profit (₹k)</div>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={MONTHLY_PNL}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBF0F6" />
                        <XAxis dataKey="month" tick={{ fontSize: 10.5 }} />
                        <YAxis tick={{ fontSize: 10.5 }} />
                        <Tooltip />
                        <Bar dataKey="revenue" name="Revenue (₹k)" fill="#101D38" radius={[3, 3, 0, 0]} isAnimationActive={false} />
                        <Bar dataKey="expenses" name="Expenses (₹k)" fill="#93C5FD" radius={[3, 3, 0, 0]} isAnimationActive={false} />
                        <Line type="monotone" dataKey="profit" name="Profit (₹k)" stroke="#2563EB" strokeWidth={2.5} isAnimationActive={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[12px]">
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="font-heading font-bold text-[#101D38] mb-2">Revenue Channels</div>
                    {REVENUE_CHANNELS.map((c) => (
                      <div key={c.channel} className="flex justify-between py-1 border-b border-[#E2E8F0] last:border-0">
                        <span>{c.channel}</span>
                        <span className="font-mono tabular-nums">₹{c.amountL.toFixed(2)} L ({c.share}%)</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#F3F6FA] rounded-xl p-4">
                    <div className="font-heading font-bold text-[#101D38] mb-2">Expense Breakdown</div>
                    {EXPENSE_BREAKDOWN.map((c) => (
                      <div key={c.category} className="flex justify-between py-1 border-b border-[#E2E8F0] last:border-0">
                        <span>{c.category}</span>
                        <span className="font-mono tabular-nums">₹{c.amountL.toFixed(2)} L ({c.share}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

/* ========================================================================
   GRAPHIC DESIGN PORTFOLIO GALLERY (Filter Tabs + Fullscreen Lightbox)
   ======================================================================== */
export const PortfolioGallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filteredItems.length]);

  const currentLightboxItem = lightboxIdx !== null ? filteredItems[lightboxIdx] : null;

  return (
    <section id="portfolio" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-[660px]">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] mb-2">
              Graphic Design Portfolio
            </div>
            <h2
              className="font-heading text-[28px] sm:text-[36px] font-bold text-[#101D38] leading-[1.15] tracking-[-0.02em]"
              style={{ textWrap: 'balance' }}
            >
              Commercial Design Samples &amp; Concepts
            </h2>
            <p className="text-[14.5px] text-[#556275] mt-2.5 leading-[1.65]">
              Filter by category and click any creative to open the full-resolution
              preview lightbox. All samples are replaceable concept works created for
              demonstration.
            </p>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#EBF0F6]"
          role="tablist"
          aria-label="Design gallery categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIdx(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#101D38] text-white'
                    : 'bg-[#F3F6FA] text-[#556275] hover:bg-[#E2E8F0] hover:text-[#101D38]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className="group text-left bg-white border border-[#DDE4EE] rounded-2xl overflow-hidden hover:border-[#2563EB]/60 transition-all duration-200 hover:shadow-[0_14px_34px_-18px_rgba(16,29,56,0.28)] cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden w-full">
                <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                  <DesignArtwork item={item} />
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#101D38]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-medium text-[#2563EB]">
                    {item.category} · {item.format}
                  </div>
                  <h3 className="font-heading text-[16px] font-bold text-[#101D38] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-[#556275] leading-[1.55] mt-1.5">
                    {item.summary}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {currentLightboxItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1426]/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-[820px] w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-[#101D38]/85 hover:bg-[#101D38] text-white flex items-center justify-center cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <DesignArtwork item={currentLightboxItem} expanded />

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div>
                <div className="text-[11px] font-semibold text-[#2563EB]">
                  {currentLightboxItem.category} · {currentLightboxItem.format}
                </div>
                <h3 className="font-heading text-[20px] font-bold text-[#101D38] mt-0.5">
                  {currentLightboxItem.title}
                </h3>
                <p className="text-[13px] text-[#556275] mt-1 max-w-[520px]">
                  {currentLightboxItem.summary}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  className="w-10 h-10 rounded-lg border border-[#DDE4EE] flex items-center justify-center text-[#101D38] hover:bg-[#F3F6FA] cursor-pointer"
                  aria-label="Previous design"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-[12px] text-[#556275] tabular-nums px-1">
                  {lightboxIdx + 1} / {filteredItems.length}
                </span>
                <button
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredItems.length)}
                  className="w-10 h-10 rounded-lg border border-[#DDE4EE] flex items-center justify-center text-[#101D38] hover:bg-[#F3F6FA] cursor-pointer"
                  aria-label="Next design"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
