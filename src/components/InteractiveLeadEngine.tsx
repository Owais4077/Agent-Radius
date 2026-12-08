'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Home, 
  Search, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Sliders, 
  Users, 
  PhoneCall, 
  Award,
  BadgeCheck,
  Building,
  Key,
  Compass
} from 'lucide-react';

export default function InteractiveLeadEngine() {
  const [activeTab, setActiveTab] = useState<'SELLER' | 'BUYER' | 'AGENT'>('SELLER');

  // Seller Calculator State
  const [address, setAddress] = useState('4812 Travis Heights Blvd, Austin, TX 78704');
  const [propertyType, setPropertyType] = useState('Single Family');
  const [beds, setBeds] = useState(3);
  const [baths, setBaths] = useState(2);
  const [sqft, setSqft] = useState(2400);
  const [condition, setCondition] = useState<'turnkey' | 'good' | 'needs_work'>('good');
  const [sellerLeadSubmitted, setSellerLeadSubmitted] = useState(false);

  // Buyer Match Engine State
  const [buyerCity, setBuyerCity] = useState('Austin, TX');
  const [buyerBudget, setBuyerBudget] = useState(750000);
  const [financingType, setFinancingType] = useState('Conventional Pre-Approved');
  const [buyerTimeline, setBuyerTimeline] = useState('Within 30 Days');
  const [buyerMatchUnlocked, setBuyerMatchUnlocked] = useState(false);

  // Agent Territory State
  const [agentZip, setAgentZip] = useState('78704');
  const [zipStatus, setZipStatus] = useState<{ checked: boolean; available: boolean; estimatedLeads: number } | null>({
    checked: true,
    available: true,
    estimatedLeads: 34
  });

  // Calculate dynamic valuation based on sqft, condition, and property type
  const baseRatePerSqft = propertyType === 'Luxury Estate' ? 420 : propertyType === 'Condo' ? 310 : 360;
  const conditionMultiplier = condition === 'turnkey' ? 1.12 : condition === 'good' ? 1.0 : 0.88;
  const estimatedValue = Math.round(sqft * baseRatePerSqft * conditionMultiplier);
  const estimatedLow = Math.round(estimatedValue * 0.96);
  const estimatedHigh = Math.round(estimatedValue * 1.05);
  const estimatedEquity = Math.round(estimatedValue * 0.44);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleSellerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerConfetti();
    setSellerLeadSubmitted(true);
  };

  const handleBuyerMatch = () => {
    triggerConfetti();
    setBuyerMatchUnlocked(true);
  };

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = agentZip.trim();
    if (['90210', '10001', '33139'].includes(clean)) {
      setZipStatus({ checked: true, available: false, estimatedLeads: 48 });
    } else {
      setZipStatus({ checked: true, available: true, estimatedLeads: Math.floor(Math.random() * 20) + 25 });
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto my-12 px-4">
      {/* Interactive Container with glowing subtle border */}
      <div className="relative rounded-3xl bg-brand-navy-900 border border-slate-700/80 shadow-2xl p-6 sm:p-10 text-white overflow-hidden backdrop-blur-xl">
        
        {/* Decorative backdrop gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Tabs */}
        <div className="relative z-10 flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy-800 border border-brand-green-500/40 text-xs font-bold text-brand-green-400 mb-3">
            <Sparkles className="w-4 h-4 text-brand-amber-400" />
            <span>Interactive Lead Intelligence Engine</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-2xl">
            Experience How High-Converting Real Estate Leads Are Created
          </h2>
          <p className="text-sm text-slate-300 mt-2 max-w-xl">
            Switch between the seller valuation tool, buyer pre-qualification match, and agent territory allocation:
          </p>

          {/* Interactive Switcher Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-6 p-1.5 rounded-2xl bg-[#050B12] border border-slate-800 w-full max-w-2xl">
            
            <button
              onClick={() => setActiveTab('SELLER')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'SELLER'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-900/40 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-brand-navy-900'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>🏡 Seller Leads & Valuation</span>
            </button>

            <button
              onClick={() => setActiveTab('BUYER')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'BUYER'
                  ? 'bg-gradient-to-r from-brand-green-500 to-emerald-600 text-white shadow-lg shadow-brand-green-900/40 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-brand-navy-900'
              }`}
            >
              <Key className="w-4 h-4" />
              <span>🔑 Pre-Approved Buyer Leads</span>
            </button>

            <button
              onClick={() => setActiveTab('AGENT')}
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'AGENT'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-900/40 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-brand-navy-900'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>📍 Exclusive Territory Claim</span>
            </button>

          </div>
        </div>

        {/* Tab 1: SELLER VALUATION & LEAD CAPTURE */}
        <AnimatePresence mode="wait">
          {activeTab === 'SELLER' && (
            <motion.div
              key="seller-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left: Input Form Controls */}
                <div className="lg:col-span-6 space-y-4 bg-[#050B12]/70 p-6 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4" /> Home Valuation Parameters
                    </span>
                    <span className="text-[11px] text-slate-400">Public MLS & CAD Algorithm</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Property Address & Target ZIP
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-navy-900 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                        placeholder="e.g. 1204 Oak Ridge Dr, Dallas, TX 75201"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Property Type</label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-brand-navy-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                      >
                        <option value="Single Family">Single Family Home</option>
                        <option value="Luxury Estate">Luxury Estate</option>
                        <option value="Condo">Modern Condo</option>
                        <option value="Townhouse">Townhome</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Bedrooms / Baths</label>
                      <div className="flex gap-2">
                        <select
                          value={beds}
                          onChange={(e) => setBeds(Number(e.target.value))}
                          className="w-1/2 px-2 py-2 rounded-xl bg-brand-navy-900 border border-slate-700 text-white text-xs"
                        >
                          <option value={2}>2 Beds</option>
                          <option value={3}>3 Beds</option>
                          <option value={4}>4 Beds</option>
                          <option value={5}>5+ Beds</option>
                        </select>
                        <select
                          value={baths}
                          onChange={(e) => setBaths(Number(e.target.value))}
                          className="w-1/2 px-2 py-2 rounded-xl bg-brand-navy-900 border border-slate-700 text-white text-xs"
                        >
                          <option value={1.5}>1.5 Ba</option>
                          <option value={2}>2 Ba</option>
                          <option value={3}>3 Ba</option>
                          <option value={4}>4+ Ba</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Square Footage Slider */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-semibold">Living Area (Sq Ft)</span>
                      <span className="font-bold text-amber-400">{sqft.toLocaleString()} sqft</span>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={5500}
                      step={50}
                      value={sqft}
                      onChange={(e) => setSqft(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                    />
                  </div>

                  {/* Condition Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Property Condition</label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setCondition('turnkey')}
                        className={`py-2 px-2 rounded-lg border text-center transition-all ${
                          condition === 'turnkey'
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                            : 'border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        ✨ Turnkey / Updated
                      </button>
                      <button
                        type="button"
                        onClick={() => setCondition('good')}
                        className={`py-2 px-2 rounded-lg border text-center transition-all ${
                          condition === 'good'
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                            : 'border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        🏡 Good / Standard
                      </button>
                      <button
                        type="button"
                        onClick={() => setCondition('needs_work')}
                        className={`py-2 px-2 rounded-lg border text-center transition-all ${
                          condition === 'needs_work'
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                            : 'border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        🔨 Needs Updates
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 pt-1">
                    *Our AI & ISA qualification pipeline cross-references live MLS solds and active buyer demand index.
                  </p>
                </div>

                {/* Right: Real-time Live Result Card */}
                <div className="lg:col-span-6 bg-gradient-to-br from-[#050B12] to-brand-navy-900 p-6 sm:p-8 rounded-2xl border border-amber-500/30 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                          <DollarSign className="w-5 h-5" />
                        </span>
                        <div>
                          <p className="text-xs text-slate-400">Estimated Market Valuation</p>
                          <p className="text-2xl sm:text-3xl font-black text-white">
                            ${estimatedLow.toLocaleString()} - ${estimatedHigh.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                        High Demand
                      </span>
                    </div>

                    {/* Breakdown metrics */}
                    <div className="grid grid-cols-2 gap-4 my-5">
                      <div className="p-3 rounded-xl bg-brand-navy-900 border border-slate-800">
                        <span className="text-[11px] text-slate-400 block">Est. Owner Equity (44%)</span>
                        <span className="text-base font-bold text-amber-400">${estimatedEquity.toLocaleString()}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-brand-navy-900 border border-slate-800">
                        <span className="text-[11px] text-slate-400 block">Active Buyer Pool in ZIP</span>
                        <span className="text-base font-bold text-emerald-400">42 Pre-Approved Buyers</span>
                      </div>
                      <div className="p-3 rounded-xl bg-brand-navy-900 border border-slate-800">
                        <span className="text-[11px] text-slate-400 block">Average Days on Market</span>
                        <span className="text-base font-bold text-white">19 Days</span>
                      </div>
                      <div className="p-3 rounded-xl bg-brand-navy-900 border border-slate-800">
                        <span className="text-[11px] text-slate-400 block">Lead Qualification Grade</span>
                        <span className="text-base font-bold text-cyan-400">Tier A+ (Ready 30d)</span>
                      </div>
                    </div>

                    {/* Lead Conversion Verification Callout */}
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-2.5 mb-5">
                      <BadgeCheck className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <p>
                        <strong>How Agent Radius Delivers This Seller:</strong> Our ISA calls the homeowner, verifies mortgage status, timeline, and absence of listing agent, then transfers the warm call live to your phone.
                      </p>
                    </div>
                  </div>

                  {sellerLeadSubmitted ? (
                    <div className="p-4 rounded-xl bg-[#061D1A]/80 border border-emerald-600 text-center space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                      <p className="font-bold text-sm text-emerald-200">Full CMA Dossier & ISA Call Script Ready!</p>
                      <p className="text-xs text-slate-300">
                        This seller lead is prepared for live transfer to the exclusive territory partner for 78704.
                      </p>
                      <Link
                        href="/register?zip=78704&type=seller"
                        className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
                      >
                        <span>Claim This Territory & Receive Incoming Calls</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <form onSubmit={handleSellerSubmit}>
                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-slate-900 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-900/50 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Simulate Seller Lead Generation & Transfer</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}

                </div>

              </div>
            </motion.div>
          )}

          {/* Tab 2: BUYER QUALIFICATION & MATCH ENGINE */}
          {activeTab === 'BUYER' && (
            <motion.div
              key="buyer-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Controls */}
                <div className="lg:col-span-5 space-y-4 bg-[#050B12]/70 p-6 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Key className="w-4 h-4" /> Buyer Screening Engine
                    </span>
                    <span className="text-[11px] text-slate-400">Pre-Approved Buyers</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Target Metro Market</label>
                    <input
                      type="text"
                      value={buyerCity}
                      onChange={(e) => setBuyerCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-navy-900 border border-slate-700 text-white text-xs sm:text-sm"
                    />
                  </div>

                  {/* Budget Slider */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-semibold">Max Purchasing Budget</span>
                      <span className="font-bold text-emerald-400">${buyerBudget.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min={350000}
                      max={2200000}
                      step={25000}
                      value={buyerBudget}
                      onChange={(e) => setBuyerBudget(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Financing Status</label>
                    <select
                      value={financingType}
                      onChange={(e) => setFinancingType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-brand-navy-900 border border-slate-700 text-white text-xs"
                    >
                      <option value="Conventional Pre-Approved">Conventional Mortgage (Pre-Approved with Letter)</option>
                      <option value="Cash Buyer">100% Verified Cash / Proof of Funds</option>
                      <option value="Jumbo Pre-Underwritten">Jumbo Loan (Underwritten)</option>
                      <option value="VA / FHA Approved">VA / FHA Pre-Approved</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Move-In Horizon</label>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {['Within 30 Days', '30 - 60 Days', '60 - 90 Days', 'Flexible Relocation'].map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setBuyerTimeline(time)}
                          className={`py-2 px-2.5 rounded-lg border text-center transition-all ${
                            buyerTimeline === time
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                              : 'border-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleBuyerMatch}
                    className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-brand-green-600 hover:bg-brand-green-500 flex items-center justify-center gap-2 transition-all mt-4"
                  >
                    <Users className="w-4 h-4" />
                    <span>Run ISA Buyer Match Query</span>
                  </button>
                </div>

                {/* Right: Matched Live Buyer Cards */}
                <div className="lg:col-span-7 space-y-3.5">
                  <div className="flex items-center justify-between px-1">
                    <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Live Verified Buyer Match Candidates ({buyerCity})
                    </p>
                    <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> 100% Unrepresented By Agents
                    </span>
                  </div>

                  {/* Sample Buyer Card 1 */}
                  <div className="p-4 rounded-2xl bg-[#050B12] border border-slate-700/70 hover:border-emerald-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          98% MATCH
                        </span>
                        <span className="text-xs font-bold text-white">David & Elena R.</span>
                        <span className="text-[11px] text-slate-400">• Relocating from Chicago</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Targeting 3-4 Beds in {buyerCity} • Budget: <strong className="text-emerald-400">${buyerBudget.toLocaleString()}</strong>
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 pt-1">
                        <span className="bg-slate-800 px-2 py-0.5 rounded">{financingType}</span>
                        <span className="bg-slate-800 px-2 py-0.5 rounded">{buyerTimeline}</span>
                        <span className="text-emerald-400">✓ ISA Audio Screen Completed</span>
                      </div>
                    </div>

                    <Link
                      href="/register?type=buyer"
                      className="flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold bg-brand-green-600 hover:bg-brand-green-500 text-white flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>Take Live Transfer</span>
                    </Link>
                  </div>

                  {/* Sample Buyer Card 2 */}
                  <div className="p-4 rounded-2xl bg-[#050B12] border border-slate-700/70 hover:border-emerald-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          95% MATCH
                        </span>
                        <span className="text-xs font-bold text-white">Dr. Marcus Vance</span>
                        <span className="text-[11px] text-slate-400">• Hospital Department Chair</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Seeking Executive Home with Yard • Budget: <strong className="text-emerald-400">${Math.round(buyerBudget * 1.15).toLocaleString()}</strong>
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 pt-1">
                        <span className="bg-slate-800 px-2 py-0.5 rounded">All-Cash Verified</span>
                        <span className="bg-slate-800 px-2 py-0.5 rounded">30-Day Escrow</span>
                        <span className="text-emerald-400">✓ TCPA 1-to-1 Consent Logged</span>
                      </div>
                    </div>

                    <Link
                      href="/register?type=buyer"
                      className="flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold bg-brand-green-600 hover:bg-brand-green-500 text-white flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>Take Live Transfer</span>
                    </Link>
                  </div>

                  {/* Sample Buyer Card 3 */}
                  <div className="p-4 rounded-2xl bg-[#050B12] border border-slate-700/70 hover:border-emerald-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          92% MATCH
                        </span>
                        <span className="text-xs font-bold text-white">Sarah & Liam K.</span>
                        <span className="text-[11px] text-slate-400">• First-Time Tech Buyers</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Looking for Single Family near top schools • Budget: <strong className="text-emerald-400">${Math.round(buyerBudget * 0.9).toLocaleString()}</strong>
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 pt-1">
                        <span className="bg-slate-800 px-2 py-0.5 rounded">Conventional 20% Down</span>
                        <span className="bg-slate-800 px-2 py-0.5 rounded">Looking to Tour this Weekend</span>
                      </div>
                    </div>

                    <Link
                      href="/register?type=buyer"
                      className="flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold bg-brand-green-600 hover:bg-brand-green-500 text-white flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>Take Live Transfer</span>
                    </Link>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* Tab 3: AGENT TERRITORY ALLOCATION */}
          {activeTab === 'AGENT' && (
            <motion.div
              key="agent-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold">
                    <Compass className="w-4 h-4 text-blue-400" />
                    <span>Protected ZIP Code Monopoly</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    We Only Partner With 1–2 Selected Agents Per ZIP Code
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Unlike mass portal aggregators who sell the same prospect to 6 different agents simultaneously causing price wars, Agent Radius maintains strict ZIP territory limits. Every qualified seller and buyer in your boundary routes exclusively to you.
                  </p>

                  <form onSubmit={handleZipCheck} className="pt-2">
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Verify Your Primary US ZIP Code
                    </label>
                    <div className="flex gap-2 max-w-md">
                      <input
                        type="text"
                        maxLength={5}
                        value={agentZip}
                        onChange={(e) => setAgentZip(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-4 py-3 rounded-xl bg-[#050B12] border border-slate-700 text-white text-base font-mono focus:outline-none focus:border-blue-400"
                        placeholder="e.g. 78704"
                      />
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
                      >
                        <Search className="w-4 h-4" />
                        <span>Check</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right Status Card */}
                <div className="lg:col-span-5 bg-[#050B12] p-6 sm:p-8 rounded-2xl border border-blue-500/30 shadow-xl space-y-4">
                  {zipStatus && (
                    <>
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <span className="font-mono text-sm text-slate-400">Territory: #{agentZip}</span>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          zipStatus.available 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {zipStatus.available ? 'OPEN FOR CONTRACT' : 'WAITLIST ACTIVE'}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Est. Monthly Inbound Leads:</span>
                          <span className="font-bold text-white">{zipStatus.estimatedLeads} leads/month</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Lead Composition:</span>
                          <span className="font-bold text-amber-300">45% Sellers / 55% Buyers</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Delivery Channels:</span>
                          <span className="font-bold text-emerald-400">Live Call + CRM Sync</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Cooperative Broker Agreement:</span>
                          <span className="font-bold text-white">RESPA Compliant</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800">
                        {zipStatus.available ? (
                          <Link
                            href={`/register?zip=${agentZip}`}
                            className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/60 flex items-center justify-center gap-2 transition-all"
                          >
                            <span>Reserve ZIP {agentZip} Exclusively</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        ) : (
                          <Link
                            href={`/contact?subject=Waitlist%20ZIP%20${agentZip}`}
                            className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-slate-200 bg-brand-navy-900 border border-slate-700 hover:bg-brand-navy-800 flex items-center justify-center gap-2 transition-all"
                          >
                            <span>Join Waiting List For {agentZip}</span>
                          </Link>
                        )}
                      </div>
                    </>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
