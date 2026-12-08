'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Target, 
  Search, 
  Headphones, 
  PhoneCall, 
  FileCheck2, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Users,
  Award,
  DollarSign,
  Globe,
  Clock,
  Compass
} from 'lucide-react';
import LiveCallTransferSimulator from '@/components/LiveCallTransferSimulator';

export default function HowItWorksPage() {
  const strategies = [
    {
      title: 'PPC Advertising',
      desc: 'We leverage Pay-Per-Click (PPC) campaigns to target relevant keywords and drive traffic to our website, capturing leads actively searching for selling their homes.',
      icon: Search,
      tag: 'Google Ads & Search'
    },
    {
      title: 'Website Networks',
      desc: 'Our extensive network of real estate websites provides a steady stream of leads. Through strategic partnerships, we ensure our listings reach a wider audience and attract motivated sellers.',
      icon: Globe,
      tag: 'Strategic Syndication'
    },
    {
      title: 'Expired Listings',
      desc: 'We actively pursue expired listings, reaching out to homeowners who previously had their properties on the market. By offering our expertise and personalized solutions, we generate leads from sellers seeking a fresh approach.',
      icon: Target,
      tag: 'High Equity Sellers'
    },
    {
      title: 'Personal Contact',
      desc: 'Building relationships is key. Our dedicated team reaches out to potential sellers through personal contact methods, such as networking events, referrals, and direct outreach, ensuring a personalized approach that resonates with homeowners.',
      icon: Users,
      tag: 'Direct Outreach'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-4">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>The Agent Radius Funnel</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-brand-navy-900 tracking-tight">
          How It Works
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          From multi-channel lead generation to double-verification and live call transfers: see how Agent Radius empowers real estate agents to focus purely on closing transactions.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Step 1: Generate Leads */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600">Stage 01</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy-900 mt-1">
              Generate Leads — We Do It So You Don&apos;t Have To
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              We generate leads for real estate agents by utilizing a variety of strategies that are proven to be effective:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strategies.map((strat, i) => {
              const Icon = strat.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
                      {strat.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-brand-navy-900">{strat.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{strat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Lead Verification */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600">Stage 02</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy-900">
                Lead Verification — You Will Get Only Double Verified Leads
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We double verify every lead before delivering them to agents. Our dedicated team of ISA’s conducts thorough calls to verify the information provided by prospects. If we determine genuine interest in buying or selling, we seamlessly transfer them over to our trusted and registered realtors. Rest assured, every lead is carefully vetted for quality and relevance.
              </p>
              <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Intent Verified (30–90 Days)
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Homeowner / Pre-Approval Checked
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  No Active Exclusive Agent
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#050B12] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <Headphones className="w-4 h-4" />
                <span>Expert ISA Screening Desk</span>
              </div>
              <h3 className="text-lg font-bold">Rigorous Human Quality Standard</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Our trained Inside Sales Agents personally speak with each homeowner and buyer prospect. Automated bots never replace genuine human conversations when screening high-stakes real estate transactions.
              </p>
            </div>
          </div>
        </div>

        {/* Live Call Simulator Integration */}
        <LiveCallTransferSimulator />

        {/* Step 3: Live Transfers & Step 4: Close the Deal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Step 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600">Stage 03</span>
              <h2 className="text-2xl font-bold text-brand-navy-900 mt-1">
                Live Transfers — Hassle Free Transfer
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                We strive to facilitate seamless communication between prospects and realtors. Through live calls, we aim to transfer prospects directly to realtors or schedule appointments based on their availability. We value the customers’ input as they share their specific requirements and preferences, ensuring a tailored approach to meet their needs. Our commitment is to provide a professional and efficient process for connecting prospects with knowledgeable realtors.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-xs font-bold text-emerald-700 flex items-center gap-1.5">
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>Direct Phone Handoff or Confirmed Calendar Slot</span>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600">Stage 04</span>
              <h2 className="text-2xl font-bold text-brand-navy-900 mt-1">
                Close the Deal — Do What You Do Best
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                We understand that your time and energy are best spent on closing deals rather than getting caught up in the complexities of lead generation and nurturing. Our mission is to empower you to focus on what you do best – closing transactions – while we take care of the marketing aspects of generating leads and warming them up.
              </p>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                By entrusting us with lead generation, you channel your efforts towards building client relationships, negotiating contracts, and delivering exceptional service.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-xs font-bold text-emerald-700 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Focus Purely on Client Service & Escrow Closing</span>
            </div>
          </div>

        </div>

        {/* Step 5: Pay at Closing Only */}
        <div className="bg-gradient-to-r from-[#050B12] via-brand-navy-900 to-[#061D1A] text-white rounded-3xl p-8 sm:p-12 border border-slate-800">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-400">Stage 05</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Pay at Closing Only — Grow with Us!
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              By partnering with us, you can secure your bread and butter – a fair and lucrative commission structure. We operate on a 25% commission model, allowing you to retain a significant <strong>75% of the commission</strong>. Our aim is to provide you with a rewarding and sustainable income stream while delivering exceptional value through our lead generation services. Join us today and reap the benefits of keeping the majority of your hard-earned commissions.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="px-8 py-3.5 rounded-xl text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 transition-all shadow-xl"
              >
                Join Agent Radius Today
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-emerald-700/80 hover:bg-emerald-700 border border-emerald-500/40 transition-all"
              >
                View Plans & Setup Credit
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
