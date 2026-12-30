import React from 'react';
import { IMAGES } from '../../data/portfolioData';
import { SlideChrome, SlideTitleBlock, SafeImage } from '../SlideChrome';

/* ========================================================================
   PAGE 10: RESTAURANT & FOOD BRANDING
   ======================================================================== */
export const Slide10RestaurantDesign: React.FC = () => (
  <SlideChrome pageNumber={10} sectionLabel="Restaurant & Food Branding">
    <div className="h-full px-14 py-7 flex flex-col">
      <SlideTitleBlock
        kicker="10 · Graphic Design Showcase"
        title="Restaurant & Food Branding"
        subtitle="Commercial promotional posters, special dining menus, combo offers, and festive campaigns designed to drive footfall and online orders."
        note="Sample Concept Designs"
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Design 1: Signature Dining Promo Poster */}
        <div
          id="export-design-restaurant"
          className="col-span-4 rounded-xl overflow-hidden relative border border-[#DDE4EE] flex flex-col"
        >
          <SafeImage
            src={IMAGES.restaurantHero}
            alt="Gourmet restaurant dish promotional poster"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,29,56,0.72) 0%, rgba(16,29,56,0.12) 48%, rgba(16,29,56,0.92) 100%)',
            }}
          />
          <div className="relative z-10 p-6 flex flex-col justify-between h-full text-white">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FCD34D]">
                Weekend Special · Dining
              </div>
              <div className="font-heading text-[26px] font-extrabold leading-[1.08] mt-1.5">
                Chef&rsquo;s Saffron Platter
              </div>
            </div>
            <div>
              <div className="flex items-end justify-between border-t border-white/25 pt-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-[#E2E8F0]">
                    Complete Platter
                  </div>
                  <div className="font-heading text-[26px] font-extrabold text-[#FCD34D] tabular-nums leading-none mt-1">
                    ₹499
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-semibold text-white">Dine-In &amp; Delivery</div>
                  <div className="text-[9.5px] text-[#CBD5E1]">Fri – Sun · 6 PM Onwards</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Design 2: Burger Combo Offer Poster */}
        <div
          id="export-design-burger"
          className="col-span-4 rounded-xl overflow-hidden relative border border-[#DDE4EE]"
        >
          <SafeImage
            src={IMAGES.restaurantBurger}
            alt="Gourmet burger combo offer poster"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,15,18,0.86) 0%, rgba(15,15,18,0.1) 52%, rgba(15,15,18,0.85) 100%)',
            }}
          />
          <div className="relative z-10 p-6 flex flex-col justify-between h-full text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
                  Lunch Combo Offer
                </div>
                <div className="font-heading text-[28px] font-extrabold leading-[1.02] mt-1">
                  SMASH &amp;
                  <br />
                  SIP DEAL
                </div>
              </div>
              <div className="bg-[#2563EB] text-white px-2.5 py-2 rounded-lg text-center">
                <div className="font-heading text-[15px] font-extrabold leading-none">20%</div>
                <div className="text-[8.5px] uppercase tracking-[0.1em]">OFF</div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/20">
              <div className="text-[10.5px] text-[#E2E8F0]">Double Burger · Fries · Citrus Cooler</div>
              <div className="font-heading text-[18px] font-bold text-white tabular-nums">₹349</div>
            </div>
          </div>
        </div>

        {/* Design 3: Structured Menu Card + Festival Offer Stack */}
        <div className="col-span-4 flex flex-col gap-4 min-h-0">
          {/* Special Menu Card */}
          <div className="bg-[#101D38] text-white rounded-xl p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/15">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                  Menu Card Sample
                </span>
                <span className="text-[10px] text-[#93A5C0]">Evening Bistro</span>
              </div>
              <div className="space-y-2.5 text-[11.5px]">
                {[
                  { item: 'Herb-Crusted Flatbread', price: '₹280', note: 'Roasted garlic & olive oil' },
                  { item: 'Saffron Risotto Bowl', price: '₹420', note: 'Seasonal grilled greens' },
                  { item: 'Classic Smash Burger', price: '₹260', note: 'Toasted brioche & house dip' },
                  { item: 'Citrus Mint Cooler', price: '₹140', note: 'Chilled mocktail carafe' },
                ].map((m) => (
                  <div key={m.item} className="flex items-baseline justify-between gap-2 pb-2 border-b border-white/10 last:border-0">
                    <div>
                      <div className="font-heading font-semibold text-white">{m.item}</div>
                      <div className="text-[9.5px] text-[#93A5C0]">{m.note}</div>
                    </div>
                    <div className="font-mono text-[#60A5FA] tabular-nums shrink-0">{m.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Festival Offer Post */}
          <div className="bg-[#F3F6FA] border border-[#DDE4EE] rounded-xl p-5 flex flex-col justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              Festival Offer Creative
            </div>
            <div className="flex items-end justify-between mt-1.5">
              <div>
                <div className="font-heading text-[20px] font-extrabold text-[#101D38] leading-tight">
                  Festive Family Feast
                </div>
                <div className="text-[11px] text-[#556275] mt-0.5">
                  Complimentary dessert on orders above ₹1,200
                </div>
              </div>
              <div className="font-mono text-[11px] font-semibold text-[#101D38] shrink-0">
                IG · Print
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideChrome>
);

/* ========================================================================
   PAGE 11: CLOTHING & RETAIL GRAPHIC DESIGN
   ======================================================================== */
export const Slide11FashionDesign: React.FC = () => (
  <SlideChrome pageNumber={11} sectionLabel="Fashion & Retail Designs" bgClass="bg-[#F3F6FA]">
    <div className="h-full px-14 py-7 flex flex-col">
      <SlideTitleBlock
        kicker="11 · Graphic Design Showcase"
        title="Fashion & Retail Designs"
        subtitle="Editorial sale posters, new arrival campaigns, product advertisements, and seasonal discount creatives crafted for modern retail stores."
        note="Sample Concept Designs"
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Main Lookbook Campaign Poster */}
        <div
          id="export-design-fashion"
          className="col-span-5 rounded-xl overflow-hidden border border-[#DDE4EE] relative bg-[#EAE6DF]"
        >
          <SafeImage
            src={IMAGES.fashionLookbook}
            alt="Minimalist navy linen blazer fashion campaign"
            className="w-full h-full object-cover object-top"
          />
          <div
            className="absolute inset-0 flex flex-col justify-between p-7"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,29,56,0.12) 0%, rgba(16,29,56,0) 45%, rgba(16,29,56,0.88) 100%)',
            }}
          >
            <div className="flex items-center justify-between text-[#101D38]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                New Arrival · SS26
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em]">
                Editorial
              </span>
            </div>
            <div className="text-white">
              <div className="text-[10.5px] uppercase tracking-[0.18em] text-[#93C5FD]">
                Tailored Essentials
              </div>
              <div className="font-heading text-[34px] font-extrabold leading-[1.05] mt-1">
                NAVY LINEN
                <br />
                COLLECTION
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/25 text-[11px]">
                <span>In Stores &amp; Online Catalogue</span>
                <span className="font-semibold text-[#93C5FD]">From ₹2,499</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: 2x2 Retail Creative Grid */}
        <div className="col-span-7 grid grid-cols-2 gap-4 min-h-0">
          {/* End of Season Sale Poster */}
          <div className="bg-[#101D38] text-white rounded-xl p-6 flex flex-col justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
              Retail Sale Poster
            </div>
            <div>
              <div className="font-heading text-[44px] font-extrabold leading-none text-white tabular-nums">
                40% <span className="text-[22px] text-[#60A5FA]">OFF</span>
              </div>
              <div className="font-heading text-[16px] font-bold mt-2">
                End-of-Season Edit
              </div>
              <p className="text-[11px] text-[#CBD5E1] mt-1">
                Selected menswear, blazers &amp; everyday shirts while stocks last.
              </p>
            </div>
            <div className="text-[10px] text-[#93C5FD] pt-3 border-t border-white/15 uppercase tracking-[0.12em]">
              Clean Contrast · Bold Discount Hierarchy
            </div>
          </div>

          {/* New Arrival Announcement */}
          <div className="bg-white border border-[#DDE4EE] rounded-xl p-6 flex flex-col justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              Product Announcement
            </div>
            <div>
              <div className="font-heading text-[24px] font-extrabold text-[#101D38] leading-[1.1]">
                Weekend Wardrobe Refresh
              </div>
              <p className="text-[11.5px] text-[#556275] mt-2 leading-[1.5]">
                Clean grid layouts designed for Instagram carousels and WhatsApp broadcast catalogues.
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#EBF0F6] text-[10.5px] font-semibold text-[#101D38]">
              <span>Sizes S · M · L · XL</span>
              <span className="text-[#2563EB]">Shop Now →</span>
            </div>
          </div>

          {/* Festival Discount Post */}
          <div className="bg-[#2563EB] text-white rounded-xl p-6 flex flex-col justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DBEAFE]">
              Festival Discount Post
            </div>
            <div>
              <div className="font-heading text-[26px] font-extrabold leading-[1.08]">
                Festive Style Savings
              </div>
              <div className="text-[12px] text-[#EFF6FF] mt-2">
                Flat ₹500 off on purchases of ₹2,999+ across new festive arrivals.
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/25 text-[10.5px]">
              <span className="font-mono">CODE: FESTIVE500</span>
              <span className="text-[#DBEAFE]">Limited Period</span>
            </div>
          </div>

          {/* Brand Card / Store Tag Aesthetic */}
          <div className="bg-white border border-[#DDE4EE] rounded-xl p-6 flex flex-col justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#556275]">
              Deliverable Formats
            </div>
            <div className="space-y-2.5 text-[11.5px]">
              {[
                { format: 'Instagram Feed Post', size: '1080 × 1350 px' },
                { format: 'Storefront Display Poster', size: 'A3 / A2 Print' },
                { format: 'WhatsApp Promo Card', size: '1080 × 1080 px' },
                { format: 'Digital Lookbook PDF', size: '16:9 / A4' },
              ].map((item) => (
                <div key={item.format} className="flex items-center justify-between border-b border-[#F1F5F9] pb-1.5 last:border-0">
                  <span className="font-medium text-[#101D38]">{item.format}</span>
                  <span className="font-mono text-[10.5px] text-[#556275] tabular-nums">{item.size}</span>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-[#2563EB] font-medium">
              Print-ready CMYK &amp; crisp RGB digital exports
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideChrome>
);

/* ========================================================================
   PAGE 12: GYM & FITNESS GRAPHIC DESIGN
   ======================================================================== */
export const Slide12GymDesign: React.FC = () => (
  <SlideChrome pageNumber={12} sectionLabel="Fitness & Gym Promotions" dark>
    <div className="h-full px-14 py-7 flex flex-col text-white">
      <div className="flex items-end justify-between gap-6 mb-5">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#60A5FA] mb-1">
            12 · Graphic Design Showcase
          </div>
          <h2 className="font-heading text-[30px] font-bold tracking-[-0.02em] leading-[1.12] text-white">
            Fitness &amp; Gym Promotions
          </h2>
          <p className="text-[13.5px] text-[#93A5C0] mt-1.5">
            High-impact membership offers, workout event posters, and bold social media assets for modern fitness studios.
          </p>
        </div>
        <div className="text-[11px] font-medium text-[#93A5C0] pb-1">
          Sample Concept Designs
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Hero Gym Membership Poster */}
        <div
          id="export-design-gym"
          className="col-span-5 rounded-xl overflow-hidden relative border border-white/15"
        >
          <SafeImage
            src={IMAGES.gymHero}
            alt="Athletic fitness studio training poster"
            className="w-full h-full object-cover object-top"
          />
          <div
            className="absolute inset-0 p-7 flex flex-col justify-between"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,29,56,0.82) 0%, rgba(16,29,56,0.08) 45%, rgba(16,29,56,0.94) 100%)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
                Strength &amp; Conditioning
              </span>
              <span className="font-mono text-[10px] text-[#CBD5E1]">EST. 2026</span>
            </div>
            <div>
              <div className="font-heading text-[40px] font-extrabold leading-[0.98] text-white">
                TRAIN
                <br />
                <span className="text-[#60A5FA]">CONSISTENT.</span>
              </div>
              <div className="flex items-end justify-between mt-4 pt-3 border-t border-white/25">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.14em] text-[#CBD5E1]">
                    Quarterly Membership
                  </div>
                  <div className="font-heading text-[24px] font-extrabold text-white tabular-nums leading-tight">
                    ₹3,999
                  </div>
                </div>
                <div className="bg-[#2563EB] text-white text-[10.5px] font-semibold px-4 py-2 rounded-md">
                  Free Trial Pass
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Showcase Cards */}
        <div className="col-span-7 flex flex-col gap-4 min-h-0">
          {/* Top Membership Tiers Visual */}
          <div className="bg-white/6 border border-white/12 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-heading text-[14px] font-bold text-white">
                Sample Membership Pricing Graphic
              </div>
              <div className="text-[10px] text-[#93C5FD] uppercase tracking-[0.12em]">
                Instagram &amp; Reception Standee
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3.5">
              {[
                { plan: 'Monthly', price: '₹1,499', detail: 'Full floor + cardio access' },
                { plan: 'Quarterly', price: '₹3,999', detail: 'Includes 1 form-check session', highlight: true },
                { plan: 'Annual', price: '₹12,999', detail: 'Best value · Freeze option' },
              ].map((tier) => (
                <div
                  key={tier.plan}
                  className="rounded-lg p-4"
                  style={{
                    backgroundColor: tier.highlight ? '#2563EB' : 'rgba(255,255,255,0.06)',
                    border: tier.highlight ? '1px solid #60A5FA' : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div className="text-[10px] uppercase tracking-[0.14em] text-[#DBEAFE] font-semibold">
                    {tier.plan}
                  </div>
                  <div className="font-heading text-[24px] font-extrabold text-white tabular-nums mt-1">
                    {tier.price}
                  </div>
                  <div className="text-[10.5px] text-[#E2E8F0] mt-1 leading-snug">
                    {tier.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Split: Event Announcement + Social Carousel */}
          <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
            <div className="bg-white text-[#101D38] rounded-xl p-6 flex flex-col justify-between">
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                Workout Event Poster
              </div>
              <div>
                <div className="font-heading text-[26px] font-extrabold leading-[1.06]">
                  Saturday Mobility &amp; Core Camp
                </div>
                <p className="text-[11.5px] text-[#556275] mt-2 leading-snug">
                  60-minute guided community session · Open to beginners &amp; members.
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] text-[10.5px] font-semibold">
                <span>7:00 AM · Main Studio</span>
                <span className="text-[#2563EB]">25 Slots</span>
              </div>
            </div>

            <div className="bg-[#162749] border border-[#2563EB]/40 rounded-xl p-6 flex flex-col justify-between">
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                Gym Branding Principles
              </div>
              <ul className="space-y-2.5 text-[11.5px] text-[#E2E8F0] leading-snug">
                <li>Bold condensed typography engineered for instant glance readability.</li>
                <li>High-contrast dark palettes with cool blue rim lighting.</li>
                <li>Consistent templates for class schedules, trainer intros &amp; offers.</li>
              </ul>
              <div className="text-[10px] text-[#93A5C0] pt-2.5 border-t border-white/10">
                Print posters · Story reels · Gym ID cards
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideChrome>
);

/* ========================================================================
   PAGE 13: SOCIAL MEDIA CREATIVE COLLECTION
   ======================================================================== */
export const Slide13SocialMedia: React.FC = () => (
  <SlideChrome pageNumber={13} sectionLabel="Social Media Creative Collection">
    <div className="h-full px-14 py-7 flex flex-col">
      <SlideTitleBlock
        kicker="13 · Multi-Format Grid"
        title="Social Media Creative Collection"
        subtitle="A cohesive cross-industry collection of Instagram posts, vertical stories, business announcements, and promotional creatives."
        note="Sample Concept Grid"
      />

      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Card 1: Instagram Post — Analytics Tip */}
        <div className="col-span-3 bg-[#101D38] text-white rounded-xl p-5 flex flex-col justify-between">
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
            Instagram Post · 1:1
          </div>
          <div>
            <div className="font-heading text-[20px] font-extrabold leading-[1.15]">
              3 Numbers Every Shop Owner Should Track Weekly
            </div>
            <div className="mt-3 space-y-1.5 text-[10.5px] text-[#CBD5E1]">
              <div>01. Top 5 selling items</div>
              <div>02. Average order value</div>
              <div>03. Repeat buyer rate</div>
            </div>
          </div>
          <div className="text-[9.5px] text-[#93C5FD] pt-2.5 border-t border-white/15">
            Satish Digital Services
          </div>
        </div>

        {/* Card 2: Restaurant Story (Vertical Photo) */}
        <div className="col-span-3 rounded-xl overflow-hidden relative border border-[#DDE4EE]">
          <SafeImage
            src={IMAGES.restaurantBurger}
            alt="Restaurant story creative"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 p-4 flex flex-col justify-between text-white"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,29,56,0.72) 0%, transparent 45%, rgba(16,29,56,0.88) 100%)',
            }}
          >
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FCD34D]">
              IG Story · 9:16
            </div>
            <div>
              <div className="font-heading text-[18px] font-extrabold leading-tight">
                Friday Combo Night
              </div>
              <div className="text-[10.5px] text-[#E2E8F0] mt-0.5">
                Flat 20% off direct orders
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Retail Announcement */}
        <div className="col-span-3 bg-[#F3F6FA] border border-[#DDE4EE] rounded-xl p-5 flex flex-col justify-between">
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            Business Announcement
          </div>
          <div className="h-[115px] rounded-lg overflow-hidden my-2">
            <SafeImage
              src={IMAGES.fashionLookbook}
              alt="Retail launch preview"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <div className="font-heading text-[15px] font-bold text-[#101D38] leading-tight">
              New Store Opening Soon
            </div>
            <div className="text-[10.5px] text-[#556275] mt-1">
              Exclusive preview weekend &amp; early-bird lookbook launch.
            </div>
          </div>
        </div>

        {/* Card 4: Festival Creative */}
        <div className="col-span-3 bg-[#2563EB] text-white rounded-xl p-5 flex flex-col justify-between">
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#DBEAFE]">
            Festival Post
          </div>
          <div>
            <div className="font-heading text-[24px] font-extrabold leading-[1.1]">
              Wishing You Growth &amp; Prosperity
            </div>
            <p className="text-[11px] text-[#EFF6FF] mt-2 leading-snug">
              Clean festive greeting template adaptable with your logo and brand palette.
            </p>
          </div>
          <div className="text-[9.5px] text-[#DBEAFE] pt-2.5 border-t border-white/25">
            Customizable Template
          </div>
        </div>

        {/* Second Row: 2 Wide Landscape Creatives */}
        <div className="col-span-6 rounded-xl overflow-hidden border border-[#DDE4EE] bg-white flex">
          <div className="w-[46%] relative overflow-hidden">
            <SafeImage
              src={IMAGES.restaurantHero}
              alt="Food advertisement banner"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[54%] p-5 flex flex-col justify-between">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              Advertisement Banner · Web &amp; WhatsApp
            </div>
            <div>
              <div className="font-heading text-[18px] font-bold text-[#101D38] leading-tight">
                Authentic Flavours, Freshly Plated Every Evening
              </div>
              <p className="text-[11px] text-[#556275] mt-1.5 leading-snug">
                Balanced text-to-photo ratio keeps promotional banners readable on mobile screens.
              </p>
            </div>
            <div className="text-[10.5px] font-semibold text-[#101D38]">
              Order Direct · Reserve a Table →
            </div>
          </div>
        </div>

        <div className="col-span-6 rounded-xl overflow-hidden border border-[#DDE4EE] bg-[#101D38] text-white flex">
          <div className="w-[58%] p-5 flex flex-col justify-between">
            <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
              Coaching &amp; Gym Promo Graphic
            </div>
            <div>
              <div className="font-heading text-[19px] font-extrabold leading-tight">
                Start Your Consistency Plan This Month
              </div>
              <p className="text-[11px] text-[#CBD5E1] mt-1.5 leading-snug">
                Adaptable layout for coaching institutes, workshops, and fitness studios.
              </p>
            </div>
            <div className="text-[10.5px] font-semibold text-[#60A5FA]">
              Enroll Now · Limited Batch
            </div>
          </div>
          <div className="w-[42%] relative overflow-hidden">
            <SafeImage
              src={IMAGES.gymHero}
              alt="Fitness promo card"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  </SlideChrome>
);
