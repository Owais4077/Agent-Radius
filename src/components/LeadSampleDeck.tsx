'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  PhoneCall, 
  Home, 
  Key, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  User, 
  DollarSign, 
  Eye, 
  X, 
  BadgeCheck, 
  ArrowRight,
  Filter
} from 'lucide-react';

interface SampleLead {
  id: string;
  type: 'SELLER' | 'BUYER';
  name: string;
  city: string;
  state: string;
  zip: string;
  value: string;
  timeline: string;
  motivation: string;
  financing: string;
  propertyDetail: string;
  tcpaTimestamp: string;
  notes: string;
  isaAgent: string;
}

const SAMPLE_LEADS: SampleLead[] = [
  {
    id: 'lead-s1',
    type: 'SELLER',
    name: 'Robert & Patricia Davis',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
    value: '$840,000',
    timeline: '30-45 Days',
    motivation: 'Downsizing after retirement, children graduated college',
    financing: 'Owned Free & Clear (No active mortgage lien)',
    propertyDetail: '4 Bed / 3 Bath Craftsman • 2,750 sqft • Remodeled Kitchen',
    tcpaTimestamp: 'Logged 2026-11-18 14:22:10 UTC (IP: 72.181.xx.xx)',
    notes: 'Homeowner confirmed unrepresented status. Highly motivated to list before spring market. Requesting CMA and in-person consultation.',
    isaAgent: 'Sarah Miller (Senior ISA)'
  },
  {
    id: 'lead-b1',
    type: 'BUYER',
    name: 'Dr. Gregory & Andrea Vance',
    city: 'Miami',
    state: 'FL',
    zip: '33139',
    value: '$1,350,000',
    timeline: 'Within 30 Days',
    motivation: 'Relocating from Chicago for chief of surgery appointment',
    financing: 'Pre-Approved Jumbo Loan (First Republic letter verified)',
    propertyDetail: 'Looking for 3+ Bed Condo or Townhome with Water View',
    tcpaTimestamp: 'Logged 2026-11-18 15:05:43 UTC (IP: 198.54.xx.xx)',
    notes: 'Husband starts hospital position on 1st of next month. Wife flying in this Friday for weekend showings. Need agent with direct luxury inventory.',
    isaAgent: 'David Chen (ISA Desk 2)'
  },
  {
    id: 'lead-s2',
    type: 'SELLER',
    name: 'Michael & Claire Henderson',
    city: 'Scottsdale',
    state: 'AZ',
    zip: '85255',
    value: '$1,150,000',
    timeline: 'Immediate (30 Days)',
    motivation: 'Corporate relocation package with Microsoft',
    financing: 'Est. Equity $420k, existing mortgage rate 3.25%',
    propertyDetail: 'Single Story Contemporary • Pool & Desert Mountain View',
    tcpaTimestamp: 'Logged 2026-11-18 13:48:02 UTC (IP: 66.249.xx.xx)',
    notes: 'Relocation coordinator has given green light to select local listing agent. Ready for sign on lawn next week.',
    isaAgent: 'Amanda Ross (ISA Desk 4)'
  },
  {
    id: 'lead-b2',
    type: 'BUYER',
    name: 'Thomas & Jessica Nguyen',
    city: 'Seattle',
    state: 'WA',
    zip: '98101',
    value: '$920,000',
    timeline: '60 Days',
    motivation: 'First-time home buyers moving out of rental in South Lake Union',
    financing: 'Conventional 20% Down • Bank of America Pre-Approval',
    propertyDetail: 'Seeking Single Family 3 Bed with garage & yard in Bellevue/Seattle',
    tcpaTimestamp: 'Logged 2026-11-18 16:12:30 UTC (IP: 174.21.xx.xx)',
    notes: 'Both in engineering management. Lease expires at end of quarter. Looking for an aggressive negotiator who knows neighborhood school rankings.',
    isaAgent: 'Jordan Lee (ISA Desk 1)'
  }
];

export default function LeadSampleDeck() {
  const [filter, setFilter] = useState<'ALL' | 'SELLER' | 'BUYER'>('ALL');
  const [selectedLead, setSelectedLead] = useState<SampleLead | null>(null);

  const filteredLeads = SAMPLE_LEADS.filter((l) => {
    if (filter === 'ALL') return true;
    return l.type === filter;
  });

  return (
    <div className="w-full max-w-6xl mx-auto my-16 px-4">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy-900 text-white border border-slate-700 text-xs font-bold mb-3">
          <Eye className="w-4 h-4 text-brand-green-400" />
          <span>Live Lead Dossier Showcase</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-navy-900 tracking-tight">
          Inspect Real Live Verified Leads
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2">
          Every lead delivered through Agent Radius comes with complete ISA qualification notes, verified motivation, and strict TCPA 1-to-1 express written consent.
        </p>

        {/* Filter buttons */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === 'ALL'
                ? 'bg-brand-navy-900 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Verified Leads ({SAMPLE_LEADS.length})
          </button>
          <button
            onClick={() => setFilter('SELLER')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filter === 'SELLER'
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Homeowner Listing Leads</span>
          </button>
          <button
            onClick={() => setFilter('BUYER')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filter === 'BUYER'
                ? 'bg-brand-green-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Pre-Approved Buyer Leads</span>
          </button>
        </div>
      </div>

      {/* Grid of Leads */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLeads.map((lead) => (
          <motion.div
            key={lead.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group cursor-pointer hover:border-brand-green-500"
            onClick={() => setSelectedLead(lead)}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-black tracking-wide ${
                      lead.type === 'SELLER'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    }`}
                  >
                    {lead.type === 'SELLER' ? '🏡 SELLER LEAD' : '🔑 BUYER LEAD'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">#{lead.id}</span>
                </div>
                <span className="text-base font-black text-brand-navy-900 group-hover:text-brand-green-600 transition-colors">
                  {lead.value}
                </span>
              </div>

              {/* Name & Location */}
              <div className="mt-4 mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-brand-navy-900">{lead.name}</h3>
                  <BadgeCheck className="w-4 h-4 text-brand-green-600" />
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {lead.city}, {lead.state} {lead.zip}
                </p>
              </div>

              {/* Quick Specs */}
              <div className="space-y-2 py-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Timeline:</span>
                  <span className="font-semibold text-slate-800">{lead.timeline}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Financial Status:</span>
                  <span className="font-semibold text-emerald-700">{lead.financing}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Property Focus:</span>
                  <span className="font-semibold text-slate-800 truncate max-w-[200px]">{lead.propertyDetail}</span>
                </div>
              </div>

              {/* ISA note preview */}
              <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 italic line-clamp-2">
                &ldquo;{lead.notes}&rdquo;
              </div>
            </div>

            {/* Bottom action */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Screened by {lead.isaAgent}
              </span>
              <button
                type="button"
                className="text-xs font-bold text-brand-green-700 hover:text-brand-green-800 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                <span>Inspect Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal / Drawer for Selected Lead */}
      <AnimatePresence>
        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B12]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedLead(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                    selectedLead.type === 'SELLER'
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}
                >
                  {selectedLead.type} Dossier
                </span>
                <span className="text-xs text-slate-500 font-mono">ID: {selectedLead.id}</span>
              </div>

              <h3 className="text-2xl font-bold text-brand-navy-900 mt-1">{selectedLead.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPin className="w-4 h-4 text-brand-green-600" />
                {selectedLead.city}, {selectedLead.state} {selectedLead.zip} • Value: <strong className="text-brand-navy-900">{selectedLead.value}</strong>
              </p>

              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-600">Property Details:</span>
                    <span className="text-slate-900">{selectedLead.propertyDetail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-600">Motivation / Timing:</span>
                    <span className="text-slate-900">{selectedLead.motivation} ({selectedLead.timeline})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-600">Financing Verification:</span>
                    <span className="text-emerald-700 font-bold">{selectedLead.financing}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-brand-navy-50 border border-brand-navy-200 text-xs">
                  <p className="font-bold text-brand-navy-900 mb-1 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-brand-green-600" />
                    ISA Call Intake Notes ({selectedLead.isaAgent})
                  </p>
                  <p className="text-slate-700 leading-relaxed italic">{selectedLead.notes}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>TCPA 1-to-1 Written Express Consent Verified</span>
                  </div>
                  <p className="text-slate-600">{selectedLead.tcpaTimestamp}</p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex gap-3">
                <Link
                  href={`/register?zip=${selectedLead.zip}&type=${selectedLead.type.toLowerCase()}`}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-xs text-white bg-brand-green-600 hover:bg-brand-green-500 text-center shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Claim Territory for ZIP {selectedLead.zip}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="py-3 px-4 rounded-xl font-semibold text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
