'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Sparkles, 
  ArrowRight, 
  Percent, 
  Award,
  Layers,
  PieChart
} from 'lucide-react';

export default function InteractiveRoiCalculator() {
  const [homePrice, setHomePrice] = useState(650000);
  const [leadsPerMonth, setLeadsPerMonth] = useState(15);
  const [conversionRate, setConversionRate] = useState(10); // percentage (e.g. 10%)
  const [commissionRate, setCommissionRate] = useState(2.8); // percentage (e.g. 2.8%)
  const monthlySubscriptionFee = 499; // Standard Realtor tier
  const referralSplit = 0.25; // 25% broker referral on closed deals

  // Calculations
  const closingsPerMonth = (leadsPerMonth * (conversionRate / 100));
  const commissionPerClosing = homePrice * (commissionRate / 100);
  const grossMonthlyGci = closingsPerMonth * commissionPerClosing;
  const referralDeduction = grossMonthlyGci * referralSplit;
  const netMonthlyProfit = grossMonthlyGci - referralDeduction - monthlySubscriptionFee;
  const annualNetProfit = Math.max(0, netMonthlyProfit * 12);
  const roiMultiplier = Math.round((netMonthlyProfit / monthlySubscriptionFee) * 10) / 10;

  const handleCelebrate = () => {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto my-16 px-4">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl relative overflow-hidden">
        
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-green-50 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-50 text-brand-green-700 border border-brand-green-200 text-xs font-bold mb-3">
            <Calculator className="w-4 h-4 text-brand-green-600" />
            <span>Interactive Profit & Net Commission Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy-900 tracking-tight">
            Calculate Your ROI with Agent Radius
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Model your projected closings, Gross Commission Income (GCI), and net profit based on your local market metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sliders Input Column */}
          <div className="lg:col-span-6 space-y-6 bg-slate-50 p-6 sm:p-7 rounded-2xl border border-slate-200">
            
            {/* Slider 1: Average Home Price */}
            <div>
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-700 mb-2">
                <span>Average Territory Home Price</span>
                <span className="text-brand-navy-900 font-extrabold text-base">${homePrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={300000}
                max={2500000}
                step={25000}
                value={homePrice}
                onChange={(e) => setHomePrice(Number(e.target.value))}
                className="w-full accent-brand-green-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>$300k (Entry)</span>
                <span>$1.2M (Mid-Luxury)</span>
                <span>$2.5M+ (High-End)</span>
              </div>
            </div>

            {/* Slider 2: Monthly Leads */}
            <div>
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-700 mb-2">
                <span>Qualified Leads / Mo (ISA Verified)</span>
                <span className="text-brand-green-700 font-extrabold text-base">{leadsPerMonth} Leads</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                step={1}
                value={leadsPerMonth}
                onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                className="w-full accent-brand-green-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>5 Leads</span>
                <span>15 Leads (Solo Avg)</span>
                <span>40 Leads (Team)</span>
              </div>
            </div>

            {/* Slider 3: Conversion Rate */}
            <div>
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-700 mb-2">
                <span>Closing Conversion Rate</span>
                <span className="text-brand-navy-900 font-extrabold text-base">{conversionRate}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={20}
                step={1}
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full accent-brand-green-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>5% (Conservative)</span>
                <span>10% (ISA Warm Standard)</span>
                <span>20% (Top Producer)</span>
              </div>
            </div>

            {/* Slider 4: Commission Rate */}
            <div>
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-700 mb-2">
                <span>Agent Commission Rate</span>
                <span className="text-brand-navy-900 font-extrabold text-base">{commissionRate}%</span>
              </div>
              <input
                type="range"
                min={2.0}
                max={3.5}
                step={0.1}
                value={commissionRate}
                onChange={(e) => setCommissionRate(Number(e.target.value))}
                className="w-full accent-brand-green-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>2.0%</span>
                <span>2.8% (Avg US)</span>
                <span>3.5%</span>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-500">
              💡 <em>Model note:</em> 25% referral fee is due only upon successful closing of escrow via standard broker-to-broker form. No closing = no referral fee!
            </div>

          </div>

          {/* Right Projection Card */}
          <div className="lg:col-span-6 bg-gradient-to-br from-brand-navy-900 via-brand-navy-800 to-brand-navy-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-700 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                <span className="text-xs font-bold text-brand-green-400 uppercase tracking-wider">
                  Projected Financial Return
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  {roiMultiplier > 0 ? `${roiMultiplier}x ROI Multiplier` : 'Break-Even'}
                </span>
              </div>

              {/* Main Net Profit Output */}
              <div className="my-6">
                <p className="text-xs text-slate-300">Estimated Annual Net Commission</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-brand-green-300 to-amber-300">
                    ${Math.round(annualNetProfit).toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">/year (Net)</span>
                </div>
              </div>

              {/* Monthly breakdown stats */}
              <div className="grid grid-cols-2 gap-3.5 my-6">
                <div className="p-3.5 rounded-xl bg-[#050B12]/80 border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Est. Monthly Closings</span>
                  <span className="text-lg font-bold text-white">{closingsPerMonth.toFixed(1)} Closings/mo</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#050B12]/80 border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Gross GCI / Deal</span>
                  <span className="text-lg font-bold text-amber-300">${Math.round(commissionPerClosing).toLocaleString()}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#050B12]/80 border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Monthly Gross GCI</span>
                  <span className="text-lg font-bold text-emerald-300">${Math.round(grossMonthlyGci).toLocaleString()}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#050B12]/80 border border-slate-800">
                  <span className="text-[11px] text-slate-400 block">Net Monthly Take-Home</span>
                  <span className="text-lg font-bold text-white">${Math.round(netMonthlyProfit).toLocaleString()}/mo</span>
                </div>
              </div>

              {/* Visual Split Breakdown Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Revenue Split Visualizer</span>
                  <span className="text-emerald-400 font-semibold">75% You keep • 25% Referral</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex">
                  <div className="bg-emerald-500 h-full w-3/4" title="Your Net Share (75%)" />
                  <div className="bg-amber-500 h-full w-1/4" title="Referral Network (25%)" />
                </div>
              </div>

            </div>

            <div className="pt-6 mt-6 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleCelebrate}
                className="px-5 py-3 rounded-xl bg-brand-navy-800 hover:bg-brand-navy-700 text-xs font-bold text-amber-300 border border-amber-500/40 flex items-center justify-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Celebrate Numbers 🎉</span>
              </button>

              <Link
                href="/register"
                className="flex-1 px-5 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-500 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-green-950/50"
              >
                <span>Lock In Territory For These Returns</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
