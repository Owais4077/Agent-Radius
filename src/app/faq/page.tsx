'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  PhoneCall, 
  ShieldCheck, 
  DollarSign, 
  MapPin, 
  Headphones,
  ArrowRight
} from 'lucide-react';

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({
    0: true,
    1: true
  });

  const toggleItem = (index: number) => {
    setOpenItems(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const faqs = [
    {
      category: 'LEAD_QUALIFICATION',
      question: 'How does Agent Radius qualify prospective buyers and sellers?',
      answer: 'Our US Inside Sales Agents (ISAs) make live outbound phone calls to every prospect who completes our marketing forms. The ISA walks through a structured qualification rubric verifying: (1) explicit intent to buy or sell, (2) moving timeline within 30 to 90 days, (3) verified homeownership for sellers or pre-approval/funds for buyers, and (4) that the prospect is not already bound under an exclusive agency agreement with another licensed Realtor.'
    },
    {
      category: 'LEAD_QUALIFICATION',
      question: 'Are leads shared or sold to multiple agents at the same time?',
      answer: 'No. Unlike consumer real estate aggregators who simultaneously blast the same lead to 4 or 5 competing agents, our standard Realtor model routes each qualified lead exclusively to one designated agent or team subscriber in that territory.'
    },
    {
      category: 'DELIVERY',
      question: 'How do live call transfers work?',
      answer: 'When an ISA has a qualified prospect on the phone who is ready to speak with an agent, our telephony platform checks your live availability and dials your cell. You receive a brief 30-second whisper briefing the lead details (name, budget, location, timeframe) before the ISA connects you directly with the client.'
    },
    {
      category: 'DELIVERY',
      question: 'What happens if I am in a closing or unable to take a live call transfer?',
      answer: 'If you are busy or showing properties, the ISA will transition seamlessly to scheduling a confirmed calendar appointment directly into your calendar. You will receive an SMS and email notification with all ISA notes and call transcripts.'
    },
    {
      category: 'TERRITORIES',
      question: 'How are ZIP codes allocated and protected?',
      answer: 'Territories are defined by 5-digit US postal ZIP codes. Each ZIP code is assigned a strict agent capacity limit (typically 1 to 2 agents maximum, depending on historical local transaction volume) to ensure participating agents receive adequate monthly deal flow without market saturation.'
    },
    {
      category: 'PRICING_REFERRALS',
      question: 'What are the fees associated with an Agent Radius membership?',
      answer: 'Our commercial reference model involves an upfront monthly territory reservation / onboarding fee (starting at $499/mo for solo Realtors) plus an agreed referral fee (reference 25%) payable upon successful closing of escrow. Exact commercial terms and referral percentages are formalized in the written referral agreement between your sponsoring brokerage and Agent Radius.'
    },
    {
      category: 'PRICING_REFERRALS',
      question: 'How does referral compensation comply with RESPA and real estate licensing laws?',
      answer: 'All referral fee disbursements are executed broker-to-broker pursuant to Section 8 of the Real Estate Settlement Procedures Act (RESPA), which explicitly permits cooperative brokerage-to-brokerage referral agreements between licensed entities. Agent Radius requires an executed broker referral agreement and Form W-9 prior to lead distribution.'
    },
    {
      category: 'DISPUTES_REFUNDS',
      question: 'What is the policy for invalid leads, disconnected numbers, or wrong contacts?',
      answer: 'Every subscriber has access to a built-in Lead Dispute Tool in the Realtor Portal. If a transferred prospect has a disconnected telephone number, is located outside of your contracted service area, or already has active Realtor representation, submit a dispute within 48 hours for immediate replacement lead credit review.'
    },
    {
      category: 'DISPUTES_REFUNDS',
      question: 'Can I cancel my subscription or change my target ZIP codes?',
      answer: 'Yes. You may modify your target ZIP codes at any time subject to territory availability in your requested area. Cancellation terms, notice periods, and setup fee treatments are outlined in our transparent Refund & Cancellation Policy and your subscription agreement.'
    }
  ];

  const categories = [
    { id: 'ALL', label: 'All Questions' },
    { id: 'LEAD_QUALIFICATION', label: 'Lead Qualification' },
    { id: 'DELIVERY', label: 'Transfers & Appointments' },
    { id: 'TERRITORIES', label: 'ZIP Code Territories' },
    { id: 'PRICING_REFERRALS', label: 'Pricing & Referral Agreements' },
    { id: 'DISPUTES_REFUNDS', label: 'Disputes & Cancellations' }
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'ALL' || faq.category === activeCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy-100 text-brand-navy-900 text-xs font-bold mb-4">
          <HelpCircle className="w-3.5 h-3.5 text-brand-green-600" />
          <span>Knowledge Base & Common Objections</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-navy-900 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          Clear, documented answers regarding lead verification, territory exclusivity, live call transfers, and referral contract terms.
        </p>

        {/* Search */}
        <div className="max-w-xl mx-auto mt-8 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions by keyword (e.g. referral, transfer, dispute, ZIP)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-white shadow-sm"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === c.id
                  ? 'bg-brand-navy-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Items */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
              No questions found matching your search. Try another keyword or reach out directly to our support desk.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = !!openItems[index];
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm transition-all overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-slate-50/50"
                  >
                    <span className="text-base font-bold text-brand-navy-900 leading-snug">
                      {faq.question}
                    </span>
                    <span className="p-1 rounded-full bg-slate-100 text-slate-500 flex-shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Contact fallback */}
        <div className="mt-12 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
          <h3 className="text-lg font-bold text-brand-navy-900 mb-2">Still have questions?</h3>
          <p className="text-xs text-slate-600 max-w-lg mx-auto mb-6 leading-relaxed">
            Our US territory specialists are available Monday through Saturday, 8:00 AM – 7:00 PM CST to review your specific brokerage requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs transition-colors"
            >
              Contact Sales & Support
            </Link>
            <a
              href="tel:8005550199"
              className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors"
            >
              Call (800) 555-0199
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
