'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Check, 
  HelpCircle, 
  ShieldCheck, 
  ArrowRight, 
  FileText, 
  Calculator, 
  Info,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { INITIAL_PLANS } from '@/lib/store';

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<'PLANS' | 'CALCULATOR'>('PLANS');
  const [homePrice, setHomePrice] = useState(550000);
  const [dealsPerYear, setDealsPerYear] = useState(6);
  const commissionRate = 0.03; // 3% gross
  const referralRate = 0.25; // 25% reference

  const totalGrossCommission = homePrice * dealsPerYear * commissionRate;
  const totalReferralPaid = totalGrossCommission * referralRate;
  const netAgentCommission = totalGrossCommission - totalReferralPaid;

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy-100 text-brand-navy-900 text-xs font-bold mb-4">
          <Sparkles className="w-3.5 h-3.5 text-brand-green-600" />
          <span>Transparent Commercial Model</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-navy-900 tracking-tight">
          Territory Plans & Pricing
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          Predictable monthly territory reservation plus aligned success-based referral compensation on closed transactions.
        </p>

        {/* Tab Switcher */}
        <div className="inline-flex p-1 bg-slate-200 rounded-xl mt-8">
          <button
            onClick={() => setActiveTab('PLANS')}
            className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'PLANS'
                ? 'bg-white text-brand-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Commercial Packages
          </button>
          <button
            onClick={() => setActiveTab('CALCULATOR')}
            className={`px-5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'CALCULATOR'
                ? 'bg-white text-brand-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 text-brand-green-600" />
            <span>ROI & Commission Calculator</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {activeTab === 'PLANS' ? (
          <div>
            {/* Authentic Commercial Notice */}
            <div className="mb-10 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm text-emerald-900">100% Setup Fee Credit Guarantee Upon Closing</p>
                <p className="mt-1 leading-relaxed text-emerald-800">
                  Agent Radius credits the full one-time setup fee back upon closing: individual agents receive their $499 back after their first closing, teams of 10 receive $4,999 back after 10 closings, and brokerages receive $12,499 back after 30 closings. Referral fee is billed at closing only (25% for agents / 20% for brokerages, minimum referral fee $599).
                </p>
              </div>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {INITIAL_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`bg-white rounded-2xl p-8 border flex flex-col justify-between transition-all ${
                    plan.isPopular
                      ? 'border-2 border-brand-green-600 shadow-xl relative scale-102 lg:-translate-y-2'
                      : 'border-slate-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div>
                    {plan.isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-green-600 text-white text-[11px] font-bold uppercase tracking-wider rounded-full shadow-md">
                        Top Selected Package
                      </div>
                    )}

                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-brand-navy-900">{plan.name}</h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {plan.agentCapacity} {plan.agentCapacity === 1 ? 'Seat' : 'Seats'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mb-6 leading-relaxed min-h-[36px]">{plan.tagline}</p>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-brand-navy-900">${plan.monthlyFee.toLocaleString()}</span>
                        <span className="text-xs font-semibold text-slate-500">/ month</span>
                      </div>
                      <div className="text-xs text-slate-600 mt-2 pt-2 border-t border-slate-200/80 flex items-center justify-between">
                        <span>Onboarding / Setup:</span>
                        <span className="font-bold text-brand-navy-900">${plan.setupFee.toLocaleString()} one-time</span>
                      </div>
                      <div className="text-xs text-brand-green-700 font-semibold mt-1 flex items-center justify-between">
                        <span>Success Referral Fee:</span>
                        <span className="font-bold">{plan.advertisedReferralPercentage}% at closing</span>
                      </div>
                    </div>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Package Entitlements</h4>
                    <ul className="space-y-3 mb-8 text-xs text-slate-600">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-brand-green-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Link
                      href={`/register?plan=${plan.id}`}
                      className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold text-center block transition-all ${
                        plan.isPopular
                          ? 'bg-brand-green-600 hover:bg-brand-green-700 text-white shadow-md'
                          : 'bg-brand-navy-900 hover:bg-brand-navy-800 text-white'
                      }`}
                    >
                      Enroll in {plan.name}
                    </Link>
                    <p className="text-[10px] text-center text-slate-400 mt-2">
                      Territory subject to current ZIP capacity
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Comparison Matrix */}
            <div className="mt-16 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm overflow-x-auto">
              <h3 className="text-lg font-bold text-brand-navy-900 mb-6">Detailed Plan Comparison</h3>
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4 font-bold">Feature</th>
                    <th className="py-3 px-4 font-bold text-center">Realtor Plan</th>
                    <th className="py-3 px-4 font-bold text-center text-brand-green-700">Teams Plan</th>
                    <th className="py-3 px-4 font-bold text-center">Brokerage Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">Agent Capacity</td>
                    <td className="py-3 px-4 text-center">1 Agent</td>
                    <td className="py-3 px-4 text-center font-bold text-brand-green-700">Up to 10 Agents</td>
                    <td className="py-3 px-4 text-center">Up to 30 Agents</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">Primary ZIP Code Territories</td>
                    <td className="py-3 px-4 text-center">Up to 3 ZIP Codes</td>
                    <td className="py-3 px-4 text-center font-bold text-brand-green-700">Up to 15 ZIP Codes</td>
                    <td className="py-3 px-4 text-center">County / Metro Wide</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">ISA Double-Verification Protocol</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ Included</td>
                    <td className="py-3 px-4 text-center text-brand-green-600 font-bold">✓ Included</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ Included</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">Warm Phone Transfers & Direct Bookings</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ Direct to Cell</td>
                    <td className="py-3 px-4 text-center text-brand-green-600 font-bold">✓ Round-Robin Routing</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ Branch & Office Routing</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">Lead Dispute & Replacement Credit</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ 48-Hour Window</td>
                    <td className="py-3 px-4 text-center text-brand-green-600 font-bold">✓ Priority Review</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ Executive SLA</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">Custom ISA Scripting & Intake Questions</td>
                    <td className="py-3 px-4 text-center text-slate-400">Standard Rubric</td>
                    <td className="py-3 px-4 text-center text-slate-400">Standard Rubric</td>
                    <td className="py-3 px-4 text-center text-brand-green-600 font-bold">✓ Full Custom Script</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-semibold text-brand-navy-900">External CRM Webhook Integration</td>
                    <td className="py-3 px-4 text-center text-slate-400">CSV Export</td>
                    <td className="py-3 px-4 text-center text-brand-green-600 font-bold">✓ Webhook / Zapier</td>
                    <td className="py-3 px-4 text-center text-brand-green-600">✓ Full API & Webhook</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* ROI & Commission Calculator Tab */
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-sm max-w-4xl mx-auto">
            <div className="max-w-2xl mb-8">
              <h3 className="text-2xl font-bold text-brand-navy-900">Interactive Referral ROI Calculator</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Estimate your annual net commission earned from closed Agent Radius referrals based on your median local home price and closed transaction volume.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Average Home Sale Price: ${homePrice.toLocaleString()}
                  </label>
                  <input
                    type="range"
                    min={200000}
                    max={2000000}
                    step={25000}
                    value={homePrice}
                    onChange={(e) => setHomePrice(Number(e.target.value))}
                    className="w-full accent-brand-green-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>$200k</span>
                    <span>$1M</span>
                    <span>$2M+</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Closed Transactions Per Year: {dealsPerYear} Deals
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={24}
                    step={1}
                    value={dealsPerYear}
                    onChange={(e) => setDealsPerYear(Number(e.target.value))}
                    className="w-full accent-brand-green-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>1 Deal</span>
                    <span>12 Deals</span>
                    <span>24 Deals</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
                  <div className="flex justify-between">
                    <span>Assumed Gross Commission:</span>
                    <span className="font-semibold text-brand-navy-900">3.0%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Reference Referral Share:</span>
                    <span className="font-semibold text-brand-navy-900">25.0%</span>
                  </div>
                </div>
              </div>

              {/* Output Display Card */}
              <div className="bg-brand-navy-900 text-white rounded-2xl p-6 sm:p-8 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-green-400">Projected Financials</span>
                
                <div className="border-b border-slate-800 pb-4">
                  <p className="text-xs text-slate-400">Total Gross Commission Volume</p>
                  <p className="text-2xl font-black text-white mt-1">${Math.round(totalGrossCommission).toLocaleString()}</p>
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <p className="text-xs text-slate-400">Referral Compensation Paid to Network (25%)</p>
                  <p className="text-lg font-bold text-brand-amber-400 mt-1">-${Math.round(totalReferralPaid).toLocaleString()}</p>
                </div>

                <div className="pt-1">
                  <p className="text-xs text-brand-green-300 font-semibold">Net Retained Commission to Agent / Team</p>
                  <p className="text-3xl sm:text-4xl font-black text-emerald-400 mt-1">${Math.round(netAgentCommission).toLocaleString()}</p>
                </div>

                <Link
                  href="/register"
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-center block bg-brand-green-600 hover:bg-brand-green-500 text-white transition-all shadow-md"
                >
                  Start Closing Deals in My ZIPs →
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
