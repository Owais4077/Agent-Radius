'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Compass, 
  ShieldCheck, 
  Target, 
  PhoneCall, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Building2,
  Zap,
  TrendingUp,
  BarChart3,
  Star,
  Award,
  MapPin,
  Clock,
  Phone
} from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-4">
          <Compass className="w-3.5 h-3.5 text-emerald-600" />
          <span>Why Us? — The Agent Radius Vision</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-brand-navy-900 tracking-tight">
          What Make Us Different?
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          We’re not just lead finders; we’re community matchmakers, connecting realtors with opportunities that are not just in their area but in their neighborhood. Precision targeting is our game; making connections that feel like home is our aim.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core Description Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Pre-Screened & Double Verified Leads</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy-900 font-editorial">
                Connecting Realtors with Qualified Buyers and Sellers
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We offer double-verified, pre-screened leads to realtors, saving them time and effort. Our streamlined lead generation process connects agents with pre-qualified buyers/sellers through live calls, allowing them to focus on closing transactions.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Navigating the vast world of online users, we hone in on those actively seeking to buy or sell homes. Utilizing cutting-edge Google Ads and Facebook campaigns, we draw potential homeowners into our fold. When they willingly share their intentions and details through our opt-in forms, we ensure authenticity. Only then do we bridge them to you – the realtor.
              </p>
            </div>
            <div className="lg:col-span-4 bg-[#0A121E] text-white rounded-3xl p-7 text-xs space-y-3 border border-slate-800">
              <p className="font-bold text-[#83CAC0] uppercase tracking-wider text-[11px]">Real Estate Track Record</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Happy Realtors:</span>
                  <span className="font-bold text-white">1,000+</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Listings Sold:</span>
                  <span className="font-bold text-[#4DAEA4]">300+</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-800">
                  <span className="text-slate-400">Verified Leads Delivered:</span>
                  <span className="font-bold text-[#E7A84B]">3,000+</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-400">Partnered Realtor Rating:</span>
                  <span className="font-bold text-white flex items-center gap-1">
                    4.5 <Star className="w-3.5 h-3.5 fill-[#E7A84B] text-[#E7A84B]" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars from the Archived Website */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Digital Mastery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Utilizing advanced Google Ads and Facebook campaigns, we’re at the forefront of digital outreach.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Great Plans</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pay a modest fee upfront, and when you seal the deal, we share just a quarter of the success. Your growth is our joint victory!
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Regular Flow of Leads</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A steady stream of leads to keep your real estate momentum thriving across your designated operational radius.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Authentic Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every lead that comes through our door undergoes a rigorous verification process, ensuring that realtors meet genuine, motivated buyers and sellers.
            </p>
          </div>

        </div>

        {/* Operating Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-navy-900 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Zip Match Precision</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We never oversell a ZIP code. Lead volume per territory is restricted to protect the deal density and ROI of participating agents.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-navy-900 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Expert ISA Screening</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automated bots waste an agent&apos;s afternoon. Our US Inside Sales Agents personally speak with each contact to verify timeline and unrepresented status.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-navy-900 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="text-lg font-bold text-brand-navy-900">Cooperative Referral Compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every referral agreement is executed broker-to-broker under RESPA Section 8 standards, complete with full audit trail transparency.
            </p>
          </div>
        </div>

        {/* Operating Hours & Support Banner */}
        <div className="bg-gradient-to-r from-[#050B12] via-brand-navy-900 to-[#061D1A] rounded-3xl p-8 sm:p-12 text-white border border-slate-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Ready to Elevate Your Real Estate Production?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-xl">
                Our support team is available Mon–Sat (8am–7pm CST). Call <strong>949-243-8363</strong> or visit our office at 2605 South Decatur Blvd, Suite 123 Number 455, Las Vegas, NV 89102.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/register"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md"
              >
                Get Leads Now
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-brand-navy-800 hover:bg-brand-navy-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
