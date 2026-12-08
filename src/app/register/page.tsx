'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  Building2, 
  MapPin, 
  FileCheck2, 
  CreditCard,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { INITIAL_PLANS, INITIAL_TERRITORIES } from '@/lib/store';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preSelectedPlan = searchParams.get('plan') || 'plan_realtor';
  const preSelectedZip = searchParams.get('zip') || '';

  const [step, setStep] = useState(1);
  const [selectedPlanId, setSelectedPlanId] = useState(preSelectedPlan);
  
  // Registration state
  const [agentDetails, setAgentDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    licenseNumber: '',
    licenseState: 'TX',
    brokerageName: '',
    managingBrokerName: '',
    managingBrokerEmail: '',
  });

  // Territory state
  const [targetZips, setTargetZips] = useState(preSelectedZip ? [preSelectedZip] : ['78701']);
  const [newZipInput, setNewZipInput] = useState('');
  const [zipValidationMsg, setZipValidationMsg] = useState('');

  // Agreement state
  const [agreementAccepted, setAgreementAccepted] = useState(false);
  const [w9Acknowledged, setW9Acknowledged] = useState(false);
  const [signatureName, setSignatureName] = useState('');

  // Payment mock state
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const selectedPlan = INITIAL_PLANS.find(p => p.id === selectedPlanId) || INITIAL_PLANS[0];

  const handleAddZip = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newZipInput.trim().replace(/\D/g, '');
    if (clean.length !== 5) {
      setZipValidationMsg('Please enter a valid 5-digit US ZIP code.');
      return;
    }
    if (targetZips.includes(clean)) {
      setZipValidationMsg('This ZIP code is already in your selection.');
      return;
    }
    if (targetZips.length >= selectedPlan.agentCapacity * 3) {
      setZipValidationMsg(`Your ${selectedPlan.name} includes up to ${selectedPlan.agentCapacity * 3} primary ZIP codes.`);
      return;
    }

    setTargetZips([...targetZips, clean]);
    setNewZipInput('');
    setZipValidationMsg('');
  };

  const handleRemoveZip = (zip: string) => {
    setTargetZips(targetZips.filter(z => z !== zip));
  };

  const handleCompleteEnrollment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 1000);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step Indicator Header */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-extrabold text-brand-navy-900 tracking-tight">
              Agent Territory Onboarding
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Join the Agent Radius referral network in 5 simple verification steps
            </p>
          </div>

          <div className="flex items-center justify-between max-w-2xl mx-auto relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 -z-0" />
            
            {[
              { num: 1, label: 'Plan' },
              { num: 2, label: 'License' },
              { num: 3, label: 'Territory' },
              { num: 4, label: 'Agreement' },
              { num: 5, label: 'Payment' },
            ].map((s) => {
              const active = step === s.num;
              const done = step > s.num;
              return (
                <div key={s.num} className="relative z-10 flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    done 
                      ? 'bg-emerald-600 text-white' 
                      : active 
                        ? 'bg-brand-navy-900 text-white ring-4 ring-brand-green-100' 
                        : 'bg-white border border-slate-300 text-slate-400'
                  }`}>
                    {done ? '✓' : s.num}
                  </div>
                  <span className={`text-[10px] font-semibold mt-1.5 ${
                    active ? 'text-brand-navy-900 font-bold' : 'text-slate-400'
                  }`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP CONTENT CONTAINER */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          
          {/* STEP 1: PLAN SELECTION */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-brand-navy-900">Step 1: Choose Your Territory Plan</h2>
                <p className="text-xs text-slate-500 mt-1">Select the operational package that fits your current team size and territory scope.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {INITIAL_PLANS.map((plan) => {
                  const isSelected = selectedPlanId === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`p-5 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-2 border-brand-green-600 bg-brand-green-50/30 shadow-md'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-sm text-brand-navy-900">{plan.name}</h3>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {plan.agentCapacity} Seat{plan.agentCapacity > 1 ? 's' : ''}
                        </span>
                      </div>
                      <p className="text-2xl font-black text-brand-navy-900">${plan.monthlyFee.toLocaleString()}<span className="text-xs font-normal text-slate-500">/mo</span></p>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed min-h-[36px]">{plan.tagline}</p>
                      
                      <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-brand-green-700 font-semibold">
                        Reference Referral: {plan.advertisedReferralPercentage}% at closing
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span>
                  Setup fee for <strong>{selectedPlan.name}</strong> is ${selectedPlan.setupFee.toLocaleString()} (one-time) and secures your territory launch package.
                </span>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <span>Continue to Agent Verification</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: AGENT & LICENSE VERIFICATION */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-brand-navy-900">Step 2: Real Estate Licensure & Contact Details</h2>
                <p className="text-xs text-slate-500 mt-1">To ensure compliance with state real estate commissions, we verify all agent licenses before lead routing.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={agentDetails.fullName}
                    onChange={(e) => setAgentDetails({ ...agentDetails, fullName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Direct Mobile Phone (For Warm Transfers) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(512) 555-0142"
                    value={agentDetails.phone}
                    onChange={(e) => setAgentDetails({ ...agentDetails, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@premierproperties.com"
                    value={agentDetails.email}
                    onChange={(e) => setAgentDetails({ ...agentDetails, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Issuing State *</label>
                  <select
                    value={agentDetails.licenseState}
                    onChange={(e) => setAgentDetails({ ...agentDetails, licenseState: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500 bg-white"
                  >
                    <option value="TX">Texas (TREC)</option>
                    <option value="GA">Georgia (GREC)</option>
                    <option value="AZ">Arizona (ADRE)</option>
                    <option value="CO">Colorado (DORA)</option>
                    <option value="FL">Florida (FREC)</option>
                    <option value="NC">North Carolina (NCREC)</option>
                    <option value="WA">Washington (WREC)</option>
                    <option value="TN">Tennessee (TREC)</option>
                    <option value="OTHER">Other State</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">State License Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. TX-742918"
                    value={agentDetails.licenseNumber}
                    onChange={(e) => setAgentDetails({ ...agentDetails, licenseNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Brokerage Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Premier Austin Realty"
                    value={agentDetails.brokerageName}
                    onChange={(e) => setAgentDetails({ ...agentDetails, brokerageName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Managing Broker of Record Name</label>
                  <input
                    type="text"
                    placeholder="e.g. John Henderson"
                    value={agentDetails.managingBrokerName}
                    onChange={(e) => setAgentDetails({ ...agentDetails, managingBrokerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Managing Broker Email Address</label>
                  <input
                    type="email"
                    placeholder="broker@premierproperties.com"
                    value={agentDetails.managingBrokerEmail}
                    onChange={(e) => setAgentDetails({ ...agentDetails, managingBrokerEmail: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <span>Select Target Territories</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: TERRITORY ZIP SELECTION */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-brand-navy-900">Step 3: Select Target ZIP Codes</h2>
                <p className="text-xs text-slate-500 mt-1">Designate the 5-digit US postal ZIP codes where you want your buyer and seller campaigns active.</p>
              </div>

              {/* Add ZIP form */}
              <form onSubmit={handleAddZip} className="flex gap-2">
                <div className="relative flex-grow">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="Enter 5-digit ZIP (e.g. 78701)"
                    value={newZipInput}
                    onChange={(e) => setNewZipInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-navy-900 hover:bg-brand-navy-800 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Add Territory
                </button>
              </form>

              {zipValidationMsg && (
                <p className="text-xs text-amber-700 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                  {zipValidationMsg}
                </p>
              )}

              {/* Selected ZIPs list */}
              <div>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                  Selected Target Territories ({targetZips.length} of {selectedPlan.agentCapacity * 3} included):
                </p>
                <div className="flex flex-wrap gap-2">
                  {targetZips.map((zip) => (
                    <div
                      key={zip}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-brand-navy-900 font-bold"
                    >
                      <MapPin className="w-3.5 h-3.5 text-brand-green-600" />
                      <span>ZIP {zip}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveZip(zip)}
                        className="text-slate-400 hover:text-rose-600 font-bold ml-1"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 space-y-1">
                <p className="font-bold">Territory Capacity Verified</p>
                <p>Selected ZIP codes currently hold open capacity. Upon completion of onboarding, territory reservations are locked for your account.</p>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-2.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  <span>Review Referral Agreement</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: BROKER REFERRAL AGREEMENT & SIGNATURE */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-brand-navy-900">Step 4: Real Estate Referral Agreement Acceptance</h2>
                <p className="text-xs text-slate-500 mt-1">Review the broker-to-broker referral agreement governing closed transactions and compensation.</p>
              </div>

              {/* Agreement Document Scroll Container */}
              <div className="h-64 overflow-y-auto p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-700 space-y-3 leading-relaxed font-mono">
                <p className="font-bold text-center text-brand-navy-900 text-sm">
                  STANDARD COOPERATIVE REAL ESTATE BROKERAGE REFERRAL AGREEMENT
                </p>
                <p className="text-center text-slate-400 text-[10px]">
                  Draft Version 2026.1 — Subject to RESPA Section 8 & State Real Estate Commission Rules
                </p>
                <p>
                  <strong>1. PARTIES:</strong> This Cooperative Referral Agreement is entered into between Agent Radius Platform (Referring Entity) and {agentDetails.brokerageName || '[Brokerage Name on File]'} (Receiving Brokerage), for the benefit of licensed agent {agentDetails.fullName || '[Agent Name]'}.
                </p>
                <p>
                  <strong>2. REFERRAL FEE STRUCTURE:</strong> Upon the successful closing of escrow on any real property transaction resulting from a prospect referred and qualified by Agent Radius, Receiving Brokerage agrees to remit to Referring Entity a cooperative referral fee equal to <strong>{selectedPlan.advertisedReferralPercentage}%</strong> of the gross commission received by Receiving Brokerage.
                </p>
                <p>
                  <strong>3. TIMELINE & REPORTING:</strong> Receiving Brokerage agrees to report transaction milestones (under contract, scheduled closing, escrow number) in the Realtor Portal within 5 business days of contract execution. Referral compensation shall be disbursed via escrow check or direct ACH within ten (10) calendar days of closing.
                </p>
                <p>
                  <strong>4. NO EARNEST MONEY / FALLOUT LIABILITY:</strong> If a prospective transaction cancels or terminates without closing, no referral fee is earned or due.
                </p>
                <p>
                  <strong>5. RESPA COMPLIANCE:</strong> The parties mutually certify that all referral payments represent lawful payments between licensed real estate brokerage entities pursuant to 12 U.S.C. § 2607(c).
                </p>
              </div>

              {/* Checkboxes & Signature */}
              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreementAccepted}
                    onChange={(e) => setAgreementAccepted(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500"
                  />
                  <span>
                    I confirm that I am authorized by my managing broker of record to enter into cooperative broker referral agreements and agree to the {selectedPlan.advertisedReferralPercentage}% closing referral fee terms.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={w9Acknowledged}
                    onChange={(e) => setW9Acknowledged(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500"
                  />
                  <span>
                    I acknowledge that an executed IRS Form W-9 from my brokerage will be uploaded prior to first escrow disbursement.
                  </span>
                </label>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Electronic Signature (Type Full Legal Name) *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sarah Jenkins"
                    value={signatureName}
                    onChange={(e) => setSignatureName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-serif italic text-brand-navy-900 focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  disabled={!agreementAccepted || !signatureName.trim()}
                  onClick={() => setStep(5)}
                  className={`px-6 py-2.5 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all ${
                    agreementAccepted && signatureName.trim()
                      ? 'bg-brand-green-600 hover:bg-brand-green-700'
                      : 'bg-slate-300 cursor-not-allowed'
                  }`}
                >
                  <span>Proceed to Final Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: PAYMENT & COMPLETION */}
          {step === 5 && (
            <div className="space-y-6">
              {isComplete ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-brand-navy-900">Territory Enrollment Confirmed!</h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Welcome to Agent Radius, <strong>{agentDetails.fullName || 'Partner'}</strong>. Your territory reservation for ZIP codes (<strong>{targetZips.join(', ')}</strong>) is secured.
                  </p>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 max-w-md mx-auto text-xs text-left text-slate-600 space-y-1.5">
                    <p><strong>Package:</strong> {selectedPlan.name} (${selectedPlan.monthlyFee}/mo)</p>
                    <p><strong>License:</strong> {agentDetails.licenseNumber || 'TX-742918'} ({agentDetails.licenseState})</p>
                    <p><strong>Referral Schedule:</strong> {selectedPlan.advertisedReferralPercentage}% at escrow closing</p>
                    <p><strong>Next Step:</strong> Our ISA Lead Desk is configuring your warm transfer routing number.</p>
                  </div>
                  <div className="pt-4">
                    <Link
                      href="/portal/realtor"
                      className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs shadow-md transition-colors"
                    >
                      <span>Access Your Realtor Portal</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-brand-navy-900">Step 5: Account Activation & Checkout</h2>
                    <p className="text-xs text-slate-500 mt-1">Review the financial order summary and activate your territory subscription.</p>
                  </div>

                  {/* Order Summary Box */}
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2.5">
                    <div className="flex justify-between pb-2 border-b border-slate-200 font-bold text-brand-navy-900">
                      <span>{selectedPlan.name} ({selectedPlan.agentCapacity} Agent Seat)</span>
                      <span>${selectedPlan.monthlyFee.toLocaleString()}/mo</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>One-Time Campaign Setup & ISA Provisioning:</span>
                      <span className="font-semibold text-brand-navy-900">${selectedPlan.setupFee.toLocaleString()}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>100% Setup Fee Credit Guarantee: Credited back against your closing referral fees.</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Target ZIP Territory Count:</span>
                      <span className="font-semibold text-brand-navy-900">{targetZips.length} ZIPs ({targetZips.join(', ')})</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-black text-brand-navy-900">
                      <span>Total Due Today:</span>
                      <span className="text-brand-green-700">${(selectedPlan.monthlyFee + selectedPlan.setupFee).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Payment Form Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Corporate or Business Credit Card
                      </label>
                      <div className="relative">
                        <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:ring-2 focus:ring-brand-green-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Expiration</label>
                        <input
                          type="text"
                          defaultValue="08 / 28"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">CVC Code</label>
                        <input
                          type="text"
                          defaultValue="782"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-brand-navy-900 text-white rounded-xl text-[11px] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                    <span>256-bit encrypted checkout. PCI-DSS compliant payment processing.</span>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleCompleteEnrollment}
                      className="px-8 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
                    >
                      {isProcessing ? (
                        <span>Authorizing & Reserving Territory...</span>
                      ) : (
                        <>
                          <span>Activate Territory & Complete Order</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="text-center space-y-2">
          <div className="w-8 h-8 border-4 border-brand-green-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-500">Loading Agent Registration Portal...</p>
        </div>
      </div>
    }>
      <RegisterForm />
    </Suspense>
  );
}
