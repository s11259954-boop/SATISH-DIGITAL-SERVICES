import React from 'react';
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
  RETAIL_SUMMARY,
  CUSTOMER_NEW_VS_RETURNING,
  CUSTOMER_SEGMENTS,
  PURCHASE_FREQUENCY,
  CATEGORY_PREFERENCE,
  COHORT_TREND,
  MONTHLY_PNL,
  REVENUE_CHANNELS,
  EXPENSE_BREAKDOWN,
} from '../../data/portfolioData';
import { SlideChrome, SlideTitleBlock } from '../SlideChrome';

const PIE_COLORS = ['#101D38', '#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#CBD5E1'];

/* ========================================================================
   PAGE 7: PROJECT 01 – RETAIL SALES ANALYTICS DASHBOARD
   ======================================================================== */
export const Slide07RetailSales: React.FC = () => {
  const methodology = [
    'Data Collection',
    'Data Cleaning',
    'Organization',
    'Data Analysis',
    'Visualization',
    'Business Insights',
  ];

  const productBarData = RETAIL_PRODUCTS.map((p) => ({
    name: p.short,
    revenueL: +(p.revenue / 100000).toFixed(2),
    units: p.units,
  }));

  return (
    <SlideChrome pageNumber={7} sectionLabel="Project 01 · Retail Sales Analytics" bgClass="bg-[#F3F6FA]">
      <div className="h-full px-14 py-6 flex flex-col">
        <SlideTitleBlock
          kicker="07 · Demonstration Project 01"
          title="Retail Sales Analysis Dashboard"
          subtitle="Objective: Analyze sample retail sales data across 6 product lines to identify top performers, revenue mix, and quarterly growth trends."
          note="Fictional Illustrative Sample Data · 12 Months"
        />

        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3.5">
            <div className="text-[10.5px] font-medium text-[#556275]">Total Revenue</div>
            <div className="font-heading text-[24px] font-bold text-[#101D38] tabular-nums mt-0.5">
              {RETAIL_SUMMARY.totalRevenue}
            </div>
            <div className="text-[10px] text-[#2563EB] font-medium tabular-nums">
              {RETAIL_SUMMARY.totalRevenueExact} exact sum
            </div>
          </div>
          <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3.5">
            <div className="text-[10.5px] font-medium text-[#556275]">Total Products Sold</div>
            <div className="font-heading text-[24px] font-bold text-[#101D38] tabular-nums mt-0.5">
              {RETAIL_SUMMARY.totalUnits}
            </div>
            <div className="text-[10px] text-[#556275] tabular-nums">
              Across 6 retail SKUs
            </div>
          </div>
          <div className="bg-[#101D38] rounded-xl px-5 py-3.5 text-white">
            <div className="text-[10.5px] font-medium text-[#93C5FD]">Top Selling Product</div>
            <div className="font-heading text-[20px] font-bold text-white mt-1 leading-tight">
              {RETAIL_SUMMARY.topRevenueProduct}
            </div>
            <div className="text-[10px] text-[#60A5FA] font-medium tabular-nums mt-0.5">
              ₹16.80 L (28.2% share)
            </div>
          </div>
          <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3.5">
            <div className="text-[10.5px] font-medium text-[#556275]">Highest Unit Volume</div>
            <div className="font-heading text-[20px] font-bold text-[#101D38] mt-1 leading-tight">
              {RETAIL_SUMMARY.topVolumeProduct}
            </div>
            <div className="text-[10px] text-[#556275] tabular-nums mt-0.5">
              920 units · Avg ₹{Number(1569).toLocaleString('en-IN')}/unit
            </div>
          </div>
        </div>

        {/* Charts Grid: Bar + Column + Pie */}
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-0 mb-3.5">
          {/* Product-wise Revenue Bar Chart */}
          <div className="col-span-5 bg-white border border-[#DDE4EE] rounded-xl p-4 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-2">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38]">
                Product-wise Revenue (₹ Lakhs)
              </div>
              <div className="text-[10px] text-[#556275]">Bar Chart</div>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={productBarData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 6, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#EBF0F6" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={78}
                    tick={{ fontSize: 10.5, fill: '#202938' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(val) => [`₹${Number(val ?? 0).toFixed(2)} L`, 'Revenue']}
                    contentStyle={{ fontSize: 11, borderRadius: 8, borderColor: '#DDE4EE' }}
                  />
                  <Bar dataKey="revenueL" fill="#2563EB" radius={[0, 4, 4, 0]} barSize={16} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quarterly Revenue Comparison Column Chart */}
          <div className="col-span-4 bg-white border border-[#DDE4EE] rounded-xl p-4 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-2">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38]">
                Quarterly Revenue Comparison
              </div>
              <div className="text-[10px] text-[#556275]">Column Chart</div>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RETAIL_QUARTERLY} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EBF0F6" vertical={false} />
                  <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#202938' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(val) => [`₹${Number(val ?? 0).toFixed(2)} L`, 'Revenue']}
                    contentStyle={{ fontSize: 11, borderRadius: 8, borderColor: '#DDE4EE' }}
                  />
                  <Bar dataKey="revenueL" fill="#101D38" radius={[4, 4, 0, 0]} barSize={34} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] text-[#556275] pt-2 border-t border-[#F1F5F9] tabular-nums">
              Q4 peak: <strong className="text-[#101D38]">₹18.30 L</strong> (+47.6% vs Q1)
            </div>
          </div>

          {/* Sales Distribution Pie Chart */}
          <div className="col-span-3 bg-white border border-[#DDE4EE] rounded-xl p-4 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-1">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38]">
                Sales Distribution
              </div>
              <div className="text-[10px] text-[#556275]">Share %</div>
            </div>
            <div className="h-[130px] shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RETAIL_PRODUCTS}
                    dataKey="share"
                    nameKey="short"
                    cx="50%"
                    cy="50%"
                    innerRadius={32}
                    outerRadius={54}
                    paddingAngle={2}
                    isAnimationActive={false}
                  >
                    {RETAIL_PRODUCTS.map((_, idx) => (
                      <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`${Number(val ?? 0)}%`, 'Share']}
                    contentStyle={{ fontSize: 11, borderRadius: 8 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[9.5px] text-[#556275] mt-1">
              {RETAIL_PRODUCTS.map((p, idx) => (
                <div key={p.short} className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-2 h-2 rounded-xs shrink-0"
                      style={{ backgroundColor: PIE_COLORS[idx] }}
                    />
                    <span className="truncate">{p.short}</span>
                  </div>
                  <span className="font-mono text-[#101D38] tabular-nums">{p.share}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 6-Step Project Methodology Strip */}
        <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3 flex items-center justify-between gap-3">
          <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2563EB] shrink-0 pr-3 border-r border-[#E2E8F0]">
            Methodology
          </div>
          <div className="grid grid-cols-6 gap-2 flex-1">
            {methodology.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#101D38] text-white text-[9.5px] font-mono font-medium flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-[11px] font-semibold text-[#101D38] truncate">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 8: PROJECT 02 – CUSTOMER BEHAVIOUR ANALYSIS
   ======================================================================== */
export const Slide08CustomerAnalytics: React.FC = () => {
  return (
    <SlideChrome pageNumber={8} sectionLabel="Project 02 · Customer Analytics">
      <div className="h-full px-14 py-6 flex flex-col">
        <SlideTitleBlock
          kicker="08 · Demonstration Project 02"
          title="Customer Behaviour Analysis"
          subtitle="Objective: Analyze a fictional sample cohort of 1,200 customers to uncover retention, purchasing frequency, and category preferences."
          note="Fictional Illustrative Sample Data · n = 1,200"
        />

        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          {/* Left Column: New vs Returning Donut + Trend */}
          <div className="col-span-4 flex flex-col gap-4 min-h-0">
            <div className="bg-[#F3F6FA] border border-[#DDE4EE] rounded-xl p-4 flex flex-col">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38] mb-1">
                New vs Returning Customers
              </div>
              <div className="flex items-center gap-4">
                <div className="w-[130px] h-[130px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={CUSTOMER_NEW_VS_RETURNING}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={38}
                        outerRadius={58}
                        strokeWidth={0}
                        isAnimationActive={false}
                      >
                        {CUSTOMER_NEW_VS_RETURNING.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 flex-1">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10.5px] text-[#556275]">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#101D38]" />
                      Returning
                    </div>
                    <div className="font-heading text-[22px] font-bold text-[#101D38] tabular-nums leading-tight">
                      62.0%
                    </div>
                    <div className="text-[10px] text-[#556275] tabular-nums">744 customers</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[10.5px] text-[#556275]">
                      <span className="w-2.5 h-2.5 rounded-xs bg-[#60A5FA]" />
                      New Buyers
                    </div>
                    <div className="font-heading text-[22px] font-bold text-[#2563EB] tabular-nums leading-tight">
                      38.0%
                    </div>
                    <div className="text-[10px] text-[#556275] tabular-nums">456 customers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cohort Trend Area Chart */}
            <div className="bg-white border border-[#DDE4EE] rounded-xl p-4 flex-1 flex flex-col min-h-0">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38] mb-2">
                Active Customer Trend (Sample)
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={COHORT_TREND} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EBF0F6" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    <Area type="monotone" dataKey="returning" name="Returning" stroke="#101D38" fill="#101D38" fillOpacity={0.12} strokeWidth={2} isAnimationActive={false} />
                    <Area type="monotone" dataKey="newCust" name="New" stroke="#2563EB" fill="#60A5FA" fillOpacity={0.18} strokeWidth={2} isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="text-[10px] text-[#556275] pt-2 border-t border-[#F1F5F9]">
                Repeat buyers grew steadily from 84 to 155 active orders/month.
              </div>
            </div>
          </div>

          {/* Center Column: Segmentation & Frequency */}
          <div className="col-span-5 flex flex-col gap-4 min-h-0">
            <div className="bg-white border border-[#DDE4EE] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="font-heading text-[12.5px] font-bold text-[#101D38]">
                  Customer Segmentation Breakdown
                </div>
                <div className="text-[10px] text-[#556275] tabular-nums">Total: 1,200</div>
              </div>
              <div className="space-y-3">
                {CUSTOMER_SEGMENTS.map((seg) => (
                  <div key={seg.segment}>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-semibold text-[#101D38]">{seg.segment}</span>
                      <span className="text-[#556275] tabular-nums">
                        {seg.count} ({seg.pct}%) · Avg {seg.avgOrders} orders/yr
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#DDE4EE] rounded-xl p-4 flex-1 flex flex-col min-h-0">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38] mb-2">
                Purchase Frequency (Orders per Year)
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PURCHASE_FREQUENCY} margin={{ top: 8, right: 10, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EBF0F6" vertical={false} />
                    <XAxis dataKey="bucket" tick={{ fontSize: 10.5, fill: '#202938' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(val) => [Number(val ?? 0), 'Customers']}
                      contentStyle={{ fontSize: 11, borderRadius: 8 }}
                    />
                    <Bar dataKey="customers" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={36} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-[10px] text-[#556275] pt-2 border-t border-[#F1F5F9]">
                Largest group places <strong>2–3 orders/year</strong> (420 buyers, 35%).
              </div>
            </div>
          </div>

          {/* Right Column: Product Preferences & Analytical Insights */}
          <div className="col-span-3 flex flex-col gap-4 min-h-0">
            <div className="bg-white border border-[#DDE4EE] rounded-xl p-4">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38] mb-3">
                Product Preferences
              </div>
              <div className="space-y-3">
                {CATEGORY_PREFERENCE.map((cat, idx) => (
                  <div key={cat.category} className="flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="font-medium text-[#202938]">{cat.category}</span>
                        <span className="font-mono font-medium text-[#101D38] tabular-nums">
                          {cat.pct}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${cat.pct}%`,
                            backgroundColor: idx === 0 ? '#101D38' : idx === 1 ? '#2563EB' : '#60A5FA',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#101D38] text-white rounded-xl p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA] mb-2">
                  Key Sample Insights
                </div>
                <ul className="space-y-3 text-[11.5px] text-[#E2E8F0] leading-[1.5]">
                  <li>
                    <strong className="text-white">Retention Strength:</strong> 62% of the sample cohort returns for repeat purchases, anchoring baseline revenue.
                  </li>
                  <li>
                    <strong className="text-white">Growth Lever:</strong> Moving even 15% of one-time buyers into 2–3 orders raises repeat base meaningfully.
                  </li>
                  <li>
                    <strong className="text-white">Reactivation Window:</strong> 168 idle accounts (14%) are suited for targeted WhatsApp or email offers.
                  </li>
                </ul>
              </div>
              <div className="text-[9.5px] text-[#93A5C0] pt-3 border-t border-white/15">
                All numbers shown are fictional demonstration figures.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/* ========================================================================
   PAGE 9: PROJECT 03 – BUSINESS PERFORMANCE REPORT
   ======================================================================== */
export const Slide09BusinessPerformance: React.FC = () => {
  return (
    <SlideChrome pageNumber={9} sectionLabel="Project 03 · Business Performance Report" bgClass="bg-[#F3F6FA]">
      <div className="h-full px-14 py-6 flex flex-col">
        <SlideTitleBlock
          kicker="09 · Demonstration Project 03"
          title="Business Performance Analysis"
          subtitle="Annual illustrative P&L overview connecting monthly revenue, expenses, profit margins, and actionable recommendations."
          note="Illustrative Sample Figures · ₹ in Lakhs / Thousands"
        />

        {/* KPI Row */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3">
            <div className="text-[10.5px] text-[#556275] font-medium">Total Revenue</div>
            <div className="font-heading text-[24px] font-bold text-[#101D38] tabular-nums">
              ₹56.00 L
            </div>
            <div className="text-[10px] text-[#2563EB] font-medium tabular-nums">
              ₹5,600k annual sum
            </div>
          </div>
          <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3">
            <div className="text-[10.5px] text-[#556275] font-medium">Total Expenses</div>
            <div className="font-heading text-[24px] font-bold text-[#101D38] tabular-nums">
              ₹36.70 L
            </div>
            <div className="text-[10px] text-[#556275] tabular-nums">
              65.5% of total revenue
            </div>
          </div>
          <div className="bg-[#101D38] rounded-xl px-5 py-3 text-white">
            <div className="text-[10.5px] text-[#93C5FD] font-medium">Estimated Profit</div>
            <div className="font-heading text-[24px] font-bold text-white tabular-nums">
              ₹19.30 L
            </div>
            <div className="text-[10px] text-[#60A5FA] font-medium tabular-nums">
              Revenue − Expenses exact
            </div>
          </div>
          <div className="bg-white border border-[#DDE4EE] rounded-xl px-5 py-3">
            <div className="text-[10.5px] text-[#556275] font-medium">Profit Margin</div>
            <div className="font-heading text-[24px] font-bold text-[#2563EB] tabular-nums">
              34.5%
            </div>
            <div className="text-[10px] text-[#556275] tabular-nums">
              Peak month: Nov (₹2.35 L)
            </div>
          </div>
        </div>

        {/* Main Charts & Tables */}
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
          {/* Monthly Financial Chart */}
          <div className="col-span-7 bg-white border border-[#DDE4EE] rounded-xl p-4 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-2">
              <div className="font-heading text-[12.5px] font-bold text-[#101D38]">
                Monthly Revenue, Expenses &amp; Profit (₹ Thousands)
              </div>
              <div className="flex items-center gap-3 text-[10px] text-[#556275]">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2 rounded-xs bg-[#101D38]" />Revenue</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2 rounded-xs bg-[#93C5FD]" />Expenses</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-[#2563EB]" />Profit</span>
              </div>
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={MONTHLY_PNL} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EBF0F6" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#202938' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Bar dataKey="revenue" name="Revenue (₹k)" fill="#101D38" radius={[3, 3, 0, 0]} barSize={13} isAnimationActive={false} />
                  <Bar dataKey="expenses" name="Expenses (₹k)" fill="#93C5FD" radius={[3, 3, 0, 0]} barSize={13} isAnimationActive={false} />
                  <Line type="monotone" dataKey="profit" name="Profit (₹k)" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 2.5, fill: '#2563EB' }} isAnimationActive={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-2.5 mt-2 border-t border-[#F1F5F9] text-[10.5px]">
              <div>
                <span className="text-[#556275]">Q1 Profit:</span>{' '}
                <strong className="font-mono text-[#101D38] tabular-nums">₹3.40 L</strong>
              </div>
              <div>
                <span className="text-[#556275]">Q4 Profit:</span>{' '}
                <strong className="font-mono text-[#101D38] tabular-nums">₹6.75 L</strong>
              </div>
              <div>
                <span className="text-[#556275]">H2 vs H1 Rev:</span>{' '}
                <strong className="font-mono text-[#2563EB] tabular-nums">+34.0%</strong>
              </div>
            </div>
          </div>

          {/* Summary Tables */}
          <div className="col-span-5 flex flex-col gap-3.5 min-h-0">
            <div className="bg-white border border-[#DDE4EE] rounded-xl p-4">
              <div className="font-heading text-[12px] font-bold text-[#101D38] mb-2">
                Revenue by Channel (Total: ₹56.00 L)
              </div>
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="text-[#64748B] border-b border-[#E2E8F0]">
                    <th className="text-left pb-1.5 font-medium">Channel</th>
                    <th className="text-right pb-1.5 font-medium">Amount</th>
                    <th className="text-right pb-1.5 font-medium">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {REVENUE_CHANNELS.map((row) => (
                    <tr key={row.channel} className="border-b border-[#F1F5F9] last:border-0">
                      <td className="py-1.5 text-[#202938]">{row.channel}</td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-[#101D38]">
                        ₹{row.amountL.toFixed(2)} L
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-[#2563EB]">
                        {row.share}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white border border-[#DDE4EE] rounded-xl p-4">
              <div className="font-heading text-[12px] font-bold text-[#101D38] mb-2">
                Expense Breakdown (Total: ₹36.70 L)
              </div>
              <table className="w-full text-[11px]">
                <tbody>
                  {EXPENSE_BREAKDOWN.map((row) => (
                    <tr key={row.category} className="border-b border-[#F1F5F9] last:border-0">
                      <td className="py-1.5 text-[#202938]">{row.category}</td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-[#101D38]">
                        ₹{row.amountL.toFixed(2)} L
                      </td>
                      <td className="py-1.5 text-right font-mono tabular-nums text-[#556275]">
                        {row.share}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#101D38] text-white rounded-xl p-3.5 mt-auto">
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA] mb-1">
                Actionable Recommendations
              </div>
              <div className="grid grid-cols-2 gap-3 text-[10.5px] text-[#E2E8F0] leading-snug">
                <div>1. Expand stock planning ahead of the Oct–Dec peak window.</div>
                <div>2. Negotiate bulk inventory terms to trim the 58% COGS share.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};
