'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  Building2, 
  Target, 
  Search, 
  Check, 
  HelpCircle, 
  Award, 
  ChevronRight, 
  Star, 
  Phone, 
  Headphones,
  Flame,
  BadgeCheck
} from 'lucide-react';
import { INITIAL_PLANS } from '@/lib/store';
import LiveLeadTicker from '@/components/LiveLeadTicker';
import InteractiveLeadEngine from '@/components/InteractiveLeadEngine';
import LiveCallTransferSimulator from '@/components/LiveCallTransferSimulator';
import InteractiveRoiCalculator from '@/components/InteractiveRoiCalculator';
import LeadSampleDeck from '@/components/LeadSampleDeck';

export default function HomePage() {
  const [zipInput, setZipInput] = useState('');
  const [zipResult, setZipResult] = useState<{ checked: boolean; available?: boolean; message?: string } | null>(null);

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipInput.trim() || zipInput.length < 5) return;

    const cleanZip = zipInput.trim();
    if (['78701', '78704'].includes(cleanZip)) {
      setZipResult({
        checked: true,
        available: false,
        message: `ZIP code ${cleanZip} is currently reserved by an active territory partner. You may join the waitlist or select an adjacent territory.`
      });
    } else {
      setZipResult({
        checked: true,
        available: true,
        message: `Territory coverage for ZIP code ${cleanZip} is open. Reserve your operational radius today.`
      });
    }
  };

  return (
    <div className="flex flex-col bg-[#FDFBF7] min-h-screen text-[#0F172A] font-sans selection:bg-[#E4ECF4] selection:text-[#0F2038]">
      
      {/* Real-time Ticker of Live Leads */}
      <LiveLeadTicker />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0A121E] text-white pt-16 pb-24 lg:pt-24 lg:pb-32 border-b border-[#1E2E42]">
        
        {/* Subtle architectural background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Headline & Authentic Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#102033] border border-[#233B57] text-xs font-semibold text-[#83CAC0]">
                <ShieldCheck className="w-4 h-4 text-[#4DAEA4]" />
                <span>US Real Estate Referral Network</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
                Harvest Today&apos;s Opportunities, <br />
                <span className="font-editorial italic font-normal text-[#E7A84B]">
                  Not Tomorrow&apos;s Maybe!
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                Dive into a pool of potential homeowners ready to make a move. Why chase shadows when you can engage with eager buyers and sellers today? Your next big deal is just a sign up away.
              </p>

              {/* Pre-Screened & Double Verified Leads Box (Authentic Copy) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0F1E30] border border-[#1E3A5F] text-xs sm:text-sm text-slate-300 shadow-md text-left">
                <p className="font-bold text-white mb-1">Pre-Screened & Double Verified Leads.</p>
                <p className="text-slate-300 leading-relaxed text-xs">
                  We offer double-verified, pre-screened leads to realtors, saving them time and effort. Our streamlined lead generation process connects agents with pre-qualified buyers/sellers through live calls, allowing them to focus on closing transactions.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#156B5D] hover:bg-[#105247] shadow-lg shadow-[#041815]/50 transition-all hover:-translate-y-0.5"
                >
                  <span>Get Leads Now</span>
                  <ArrowRight className="w-5 h-5 text-[#E7A84B]" />
                </Link>

                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold text-slate-200 bg-[#132338] hover:bg-[#1C3250] border border-[#233B57] transition-all"
                >
                  <span>How it works</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>

            </div>

            {/* Right: Zip Match Leads Live Search */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#0F172A] shadow-2xl border border-slate-200 relative">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-[#F0F8F6] text-[#156B5D]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-base text-[#0F172A] block">Zip Match Leads</span>
                      <span className="text-xs text-slate-500">Find leads in your operational radius</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-[#F0F8F6] text-[#156B5D] border border-[#B2E0D7] px-2.5 py-1 rounded-full uppercase">
                    Check
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                  Your locale, our focus. We dive deep into zip codes to unearth leads right in your operational radius. Enter your 5-digit US ZIP code:
                </p>

                <form onSubmit={handleZipCheck} className="mt-4 space-y-3">
                  <div className="relative">
                    <input
                      id="heroZip"
                      type="text"
                      maxLength={5}
                      placeholder="e.g. 78704, 30301, 85255"
                      value={zipInput}
                      onChange={(e) => setZipInput(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#156B5D] font-mono tracking-wider shadow-inner text-slate-900"
                    />
                    <button
                      type="submit"
                      className="absolute right-1.5 top-1.5 bottom-1.5 px-5 bg-[#0A121E] hover:bg-[#152945] text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow"
                    >
                      <Search className="w-3.5 h-3.5 text-[#E7A84B]" />
                      <span>Check</span>
                    </button>
                  </div>

                  {zipResult && (
                    <div className={`p-4 rounded-xl text-xs ${
                      zipResult.available 
                        ? 'bg-[#F0F8F6] text-[#105247] border border-[#B2E0D7]' 
                        : 'bg-[#FDF9F2] text-[#7F5016] border border-[#F4DCB0]'
                    }`}>
                      <div className="flex items-start gap-2">
                        {zipResult.available ? (
                          <CheckCircle2 className="w-4 h-4 text-[#156B5D] flex-shrink-0 mt-0.5" />
                        ) : (
                          <HelpCircle className="w-4 h-4 text-[#C98A2C] flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-semibold">{zipResult.message}</p>
                          {zipResult.available && (
                            <Link 
                              href={`/register?zip=${zipInput}`}
                              className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-[#156B5D] underline"
                            >
                              <span>Reserve Territory {zipInput} Now</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </form>

                <div className="mt-4 text-center">
                  <Link 
                    href="/coverage" 
                    className="text-xs font-bold text-[#156B5D] hover:text-[#105247] inline-flex items-center gap-1"
                  >
                    <span>Browse All Active Coverage Areas</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* AUTHENTIC METRICS BAR */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200/80 shadow-sm">
              <div className="text-3xl sm:text-5xl font-black text-[#0F172A]">1,000+</div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-2">Happy Realtors</div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200/80 shadow-sm">
              <div className="text-3xl sm:text-5xl font-black text-[#156B5D]">300+</div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-2">Listings Sold By Our Realtors</div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200/80 shadow-sm">
              <div className="text-3xl sm:text-5xl font-black text-[#C98A2C]">3,000+</div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-2">Verified Leads Delivered</div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FDFBF7] border border-slate-200/80 shadow-sm">
              <div className="text-3xl sm:text-5xl font-black text-[#0F172A] flex items-center justify-center gap-1.5">
                <span>4.5</span>
                <Star className="w-6 h-6 fill-[#C98A2C] text-[#C98A2C]" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-2">Rating From Partnered Realtors</div>
            </div>

          </div>
        </div>
      </section>

      {/* THE 4 AUTHENTIC CORE PILLARS */}
      <section className="py-20 sm:py-24 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F172A] tracking-tight">
              Pre-Screened & Double Verified Leads.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              We offer double-verified, pre-screened leads to realtors, saving them time and effort. Our streamlined lead generation process connects agents with pre-qualified buyers/sellers through live calls, allowing them to focus on closing transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Precise Home Owner Targeting */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#F0F8F6] text-[#156B5D] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-editorial text-[#0F172A]">Precise Home Owner Targeting</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Navigating the vast world of online users, we hone in on those actively seeking to buy or sell homes. Utilizing cutting-edge Google Ads and Facebook campaigns, we draw potential homeowners into our fold. When they willingly share their intentions and details through our opt-in forms, we ensure authenticity. Only then do we bridge them to you – the realtor. It’s not just about connecting dots; it’s about connecting the right ones.
              </p>
            </div>

            {/* Zip Match Leads */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#E4ECF4] text-[#1E3A5F] flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-editorial text-[#0F172A]">Zip Match Leads</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Your locale, our focus. We dive deep into zip codes to unearth leads right in your operational radius. No more sifting through irrelevant prospects; only genuine connections within your territory. When you’re with us, every lead feels like a neighbor.
              </p>
            </div>

            {/* Quality over Quantity */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#FDF9F2] text-[#C98A2C] flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-editorial text-[#0F172A]">Quality over Quantity</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Agent Radius greatly improves success rates by focusing on high-quality leads instead of quantity of leads. Our approach boosts your closing rates by focusing on premium leads that yield higher commissions.
              </p>
            </div>

            {/* Diligent Screening by Expert ISAs */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#F3F6FA] text-[#2A5382] flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-editorial text-[#0F172A]">Diligent Screening by Expert ISAs</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our skilled ISA agents personally contact each prospect, verifying crucial data for optimal lead quality. Once we’ve validated each prospect’s quality and interest, we make a live introduction and warm hand-off, saving you valuable time and effort.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* WHAT MAKE US DIFFERENT? (EXACT ARCHIVED COPY) */}
      <section className="py-20 sm:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F172A] tracking-tight">
              What Make Us Different?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
              We’re not just lead finders; we’re community matchmakers, connecting realtors with opportunities that are not just in their area but in their neighborhood. Precision targeting is our game; making connections that feel like home is our aim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="p-7 rounded-2xl bg-[#FDFBF7] border border-slate-200 space-y-2.5">
              <h3 className="text-lg font-bold font-editorial text-[#0F172A]">Digital Mastery</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Utilizing advanced Google Ads and Facebook campaigns, we’re at the forefront of digital outreach.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FDFBF7] border border-slate-200 space-y-2.5">
              <h3 className="text-lg font-bold font-editorial text-[#0F172A]">Great Plans</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pay a modest fee upfront, and when you seal the deal, we share just a quarter of the success. Your growth is our joint victory!
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FDFBF7] border border-slate-200 space-y-2.5">
              <h3 className="text-lg font-bold font-editorial text-[#0F172A]">Regular Flow of Leads</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A steady stream of leads to keep your real estate momentum thriving.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#FDFBF7] border border-slate-200 space-y-2.5">
              <h3 className="text-lg font-bold font-editorial text-[#0F172A]">Authentic Verification</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every lead that comes through our door undergoes a rigorous verification process, ensuring that realtors meet genuine, motivated buyers and sellers.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* AUTOPILOT BANNER (EXACT ARCHIVED COPY) */}
      <section className="bg-[#0A121E] text-white py-14 border-b border-[#1E2E42]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-4xl font-bold font-editorial tracking-tight text-white">
            Leads delivered to you on autopilot.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Leads delivered to you on autopilot, and with a 4.5-star rating from our partnered realtors, quality meets convenience seamlessly.
          </p>
          <div className="pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#156B5D] hover:bg-[#105247] text-white font-bold text-xs shadow-md transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-[#E7A84B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LEAD ENGINE */}
      <InteractiveLeadEngine />

      {/* LIVE 3-WAY WARM CALL AUDIO TRANSFER SIMULATOR */}
      <LiveCallTransferSimulator />

      {/* INTERACTIVE LIVE LEAD DOSSIER SHOWCASE */}
      <LeadSampleDeck />

      {/* HOW IT WORKS (EXACT ARCHIVED 4 STRATEGIES) */}
      <section className="py-20 sm:py-24 bg-[#FDFBF7] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F172A] tracking-tight">
              How it works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Generate Leads — We Do It So You Don’t Have To. We generate leads for real estate agents by utilizing a variety of strategies that are proven to be effective:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="p-7 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
              <span className="text-xs font-bold text-[#156B5D] uppercase">Strategy 01</span>
              <h3 className="text-base font-bold font-editorial text-[#0F172A]">PPC Advertising</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We leverage Pay-Per-Click (PPC) campaigns to target relevant keywords and drive traffic to our website, capturing leads actively searching for selling their homes.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
              <span className="text-xs font-bold text-[#156B5D] uppercase">Strategy 02</span>
              <h3 className="text-base font-bold font-editorial text-[#0F172A]">Website Networks</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our extensive network of real estate websites provides a steady stream of leads. Through strategic partnerships, we ensure our listings reach a wider audience and attract motivated sellers.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
              <span className="text-xs font-bold text-[#156B5D] uppercase">Strategy 03</span>
              <h3 className="text-base font-bold font-editorial text-[#0F172A]">Expired Listings</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We actively pursue expired listings, reaching out to homeowners who previously had their properties on the market. By offering our expertise and personalized solutions, we generate leads from sellers seeking a fresh approach.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-sm">
              <span className="text-xs font-bold text-[#156B5D] uppercase">Strategy 04</span>
              <h3 className="text-base font-bold font-editorial text-[#0F172A]">Personal Contact</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Building relationships is key. Our dedicated team reaches out to potential sellers through personal contact methods, such as networking events, referrals, and direct outreach, ensuring a personalized approach that resonates with homeowners.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* INTERACTIVE NET COMMISSION & ROI CALCULATOR */}
      <InteractiveRoiCalculator />

      {/* "YOUR NEXT MOVE?" - PRICING PLANS (EXACT ARCHIVED COPY) */}
      <section className="py-20 sm:py-24 bg-[#0A121E] text-white border-y border-[#1E2E42]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold font-editorial text-white tracking-tight">
              Your next move?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed max-w-2xl mx-auto">
              Choose from our tailored plans – Realtor, Team, or Brokerage, complete a swift on-boarding with a one-time fee, and gear up for a monthly influx of top-tier leads. Your success journey begins now.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INITIAL_PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  plan.isPopular 
                    ? 'bg-[#0F1E30] border-2 border-[#156B5D] shadow-2xl relative' 
                    : 'bg-[#0F1E30]/80 border border-[#1E2E42]'
                }`}
              >
                <div>
                  {plan.isPopular && (
                    <div className="inline-block px-3 py-1 bg-[#156B5D] text-white text-[11px] font-bold uppercase rounded-full mb-4 shadow">
                      Recommended
                    </div>
                  )}
                  <h3 className="text-2xl font-bold font-editorial text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mb-6 leading-relaxed">{plan.tagline}</p>

                  <div className="mb-6 pb-6 border-b border-[#1E2E42]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">${plan.setupFee.toLocaleString()}</span>
                      <span className="text-xs text-slate-400 font-semibold">one-time setup fee</span>
                    </div>
                    <div className="text-xs text-[#83CAC0] font-bold mt-2">
                      Capacity: Up to {plan.agentCapacity} Active {plan.agentCapacity === 1 ? 'Agent' : 'Agents'}
                    </div>
                    <div className="text-[11px] text-[#ECC37E] font-medium mt-1">
                      {plan.id === 'plan_brokerage' 
                        ? 'Referral Fee: Greater of 20% for Broker & 25% for Agent (Min $599)'
                        : 'Referral Fee: 25% of Gross Commission at closing'}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8 text-xs text-slate-300">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#4DAEA4] flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href={`/register?plan=${plan.id}`}
                    className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold text-center block transition-all ${
                      plan.isPopular
                        ? 'bg-[#156B5D] hover:bg-[#105247] text-white shadow-lg'
                        : 'bg-[#152945] hover:bg-[#1E3A5F] text-white border border-[#2A5382]'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Official Setup Fee Credit Procedure Box */}
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#0F1E30] border border-[#1E2E42] text-xs text-slate-300 max-w-4xl mx-auto leading-relaxed space-y-3 shadow-xl">
            <h4 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#4DAEA4]" />
              Setup Fee Credit Procedure
            </h4>
            <p className="text-slate-300">
              Agent Radius credits the one-time setup fee when the following condition is met for each purchased plan:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
              <li><strong>Individual Realtors ($499 plan):</strong> Credited the amount of $499 after your <strong>first closing</strong> with Agent Radius.</li>
              <li><strong>Teams of 10 Agents ($4,999 plan):</strong> Credited the amount of $4,999 after a total of 10 closings with Agent Radius.</li>
              <li><strong>Teams/Brokerage of 30 Agents ($12,499 plan):</strong> Credited the amount of $12,499 after a total of 30 closings with Agent Radius.</li>
            </ul>
          </div>

        </div>
      </section>

      {/* "WHAT WE HAVE DONE & WHAT OUR CUSTOMERS SAY" (EXACT ARCHIVED COPY) */}
      <section className="py-20 sm:py-24 bg-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F172A] tracking-tight">
              What we have done & what our Customers say
            </h2>
            <p className="text-sm text-slate-600 mt-3 max-w-xl mx-auto">
              At Agent Radius, we’ve pioneered precise lead targeting, and our customers’ success stories echo our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-1 text-[#C98A2C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C98A2C]" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                &ldquo;The live call transfer feature completely changed our team&apos;s workflow. Instead of chasing internet leads that never answer, our agents receive warm calls with motivated sellers ready to list.&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F172A]">Mark T. — Team Lead</span>
                <span className="text-slate-500">Austin, TX</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-1 text-[#C98A2C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C98A2C]" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                &ldquo;We closed our first listing in 78704 within 35 days of signing up. Getting the $499 setup fee credited back on the first closing made this partnership an absolute no-brainer.&rdquo;
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F172A]">Elena S. — Broker Associate</span>
                <span className="text-slate-500">Scottsdale, AZ</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold font-editorial text-[#0F172A] tracking-tight">
              FAQ
            </h2>
          </div>

          <div className="space-y-4">
            
            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-slate-200">
              <h3 className="text-base font-bold text-[#0F172A] mb-2 font-editorial">How does Agent Radius work?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We generate leads for real estate agents through PPC advertising, website networks, expired listings, and personal contact. Motivated buyers and sellers are screened by our ISA team and connected to you through live calls.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-slate-200">
              <h3 className="text-base font-bold text-[#0F172A] mb-2 font-editorial">Are territory ZIP codes exclusive?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To guarantee steady lead flow without lead degradation, we enforce strict agent capacity limits per ZIP code. Solo Realtor plans provide exclusive or near-exclusive presence in your chosen ZIPs.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-slate-200">
              <h3 className="text-base font-bold text-[#0F172A] mb-2 font-editorial">What is the Setup Fee Credit Procedure?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Agent Radius credits back the one-time setup fee upon closing transactions: individual agents receive their $499 credited back after their first closing, teams of 10 receive $4,999 after 10 closings, and brokerages receive $12,499 after 30 closings.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-6 rounded-2xl border border-slate-200">
              <h3 className="text-base font-bold text-[#0F172A] mb-2 font-editorial">How are referral fees handled at closing?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When a lead successfully closes escrow, referral compensation is processed pursuant to your signed real estate referral agreement (greater of 20% for broker and 25% for agents, minimum $599).
              </p>
            </div>

          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-xs font-bold text-[#156B5D] hover:text-[#105247]"
            >
              View Full FAQ →
            </Link>
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION (AUTHENTIC COPY & CONTACT) */}
      <section className="bg-[#0A121E] text-white py-20 relative overflow-hidden border-t border-[#1E2E42]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-bold font-editorial tracking-tight mb-4 text-white">
            Harvest Today&apos;s Opportunities, Not Tomorrow&apos;s Maybe!
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Dive into a pool of potential homeowners ready to make a move. Why chase shadows when you can engage with eager buyers and sellers today? Your next big deal is just a sign up away.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-4 rounded-xl text-sm font-bold text-white bg-[#156B5D] hover:bg-[#105247] shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              Get Leads Now
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl text-sm font-semibold text-slate-200 bg-[#132338] hover:bg-[#1C3250] border border-[#233B57] transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#4DAEA4]" />
              <span>Radius Support: 949-243-8363</span>
            </Link>
          </div>
          <div className="text-xs text-slate-400 mt-8 space-y-1">
            <p>Mon-Sat (8am-7pm CST) • support@agentradius.com • Radius Support: 949-243-8363</p>
            <p>OFFICE: 2605 South Decatur Blvd, Suite 123 Number 455, Las Vegas, NV 89102 USA</p>
          </div>
        </div>
      </section>

    </div>
  );
}
