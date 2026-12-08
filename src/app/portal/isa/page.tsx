'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Headphones, 
  Phone, 
  PhoneCall, 
  PhoneForwarded, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  UserCheck, 
  Search, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Check,
  X,
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import { INITIAL_LEADS, INITIAL_USERS } from '@/lib/store';
import { Lead, QualificationRecord, CallTransferRecord } from '@/lib/types';

export default function ISAPortalPage() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(INITIAL_LEADS[0]);
  
  // Daily Productivity Counters
  const [stats, setStats] = useState({
    assigned: 18,
    attempted: 14,
    reached: 9,
    qualified: 6,
    transferred: 3,
    appointmentsBooked: 2,
    disqualified: 1
  });

  // Call & Transfer state
  const [callActive, setCallActive] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [transferInProgress, setTransferInProgress] = useState(false);
  const [transferComplete, setTransferComplete] = useState(false);

  // Qualification form fields for active lead
  const [intentConfirmed, setIntentConfirmed] = useState(true);
  const [timeline, setTimeline] = useState('30_60_DAYS');
  const [budgetVerified, setBudgetVerified] = useState('$750,000');
  const [preApproved, setPreApproved] = useState(true);
  const [decisionMaker, setDecisionMaker] = useState(true);
  const [callOutcome, setCallOutcome] = useState<'QUALIFIED' | 'CALLBACK_REQUESTED' | 'NO_ANSWER' | 'DISQUALIFIED' | 'TRANSFERRED'>('QUALIFIED');
  const [isaNotes, setIsaNotes] = useState('Prospect confirmed downsizing. Ready for consultation with local expert.');

  // Handle Starting a Call
  const startCall = () => {
    setCallActive(true);
    setCallTimer(0);
  };

  // Handle Transfer
  const initiateWarmTransfer = () => {
    setTransferInProgress(true);
    setTimeout(() => {
      setTransferInProgress(false);
      setTransferComplete(true);
      setStats(prev => ({ ...prev, transferred: prev.transferred + 1 }));

      if (selectedLead) {
        setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, status: 'CALL_TRANSFERRED' } : l));
        setSelectedLead({ ...selectedLead, status: 'CALL_TRANSFERRED' });
      }
    }, 2000);
  };

  // Handle Submitting Qualification
  const handleSaveQualification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    const updatedLeads = leads.map(l => {
      if (l.id === selectedLead.id) {
        return {
          ...l,
          status: callOutcome === 'QUALIFIED' ? 'QUALIFIED' : l.status,
          qualificationNotes: isaNotes,
          updatedAt: new Date().toISOString()
        };
      }
      return l;
    });

    setLeads(updatedLeads);
    setStats(prev => ({
      ...prev,
      qualified: callOutcome === 'QUALIFIED' ? prev.qualified + 1 : prev.qualified
    }));
    alert('Lead qualification and call record saved to audit log.');
  };

  return (
    <div className="bg-slate-100 min-h-screen pb-20">
      
      {/* Top Header */}
      <div className="bg-brand-navy-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold text-white">Marcus Vance (Senior Inside Sales Agent)</h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Telephony Online
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Austin & Southwest Territory Queue • Mon–Sat 8AM–7PM CST Shift
                </p>
              </div>
            </div>

            {/* Daily Productivity Badges */}
            <div className="flex items-center gap-2 text-xs">
              <div className="px-3 py-1.5 rounded-lg bg-brand-navy-800 border border-slate-700 text-center">
                <span className="text-slate-400 block text-[9px] uppercase font-bold">Reached</span>
                <span className="font-bold text-white text-sm">{stats.reached}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-brand-navy-800 border border-slate-700 text-center">
                <span className="text-brand-green-400 block text-[9px] uppercase font-bold">Qualified</span>
                <span className="font-bold text-brand-green-400 text-sm">{stats.qualified}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-brand-navy-800 border border-slate-700 text-center">
                <span className="text-emerald-400 block text-[9px] uppercase font-bold">Transferred</span>
                <span className="font-bold text-emerald-400 text-sm">{stats.transferred}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-brand-navy-800 border border-slate-700 text-center">
                <span className="text-purple-400 block text-[9px] uppercase font-bold">Booked</span>
                <span className="font-bold text-purple-400 text-sm">{stats.appointmentsBooked}</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Work Queue */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-brand-navy-900">Prospect Inbound Queue</h2>
                  <p className="text-[11px] text-slate-400">Ordered by arrival timestamp</p>
                </div>
                <span className="text-xs font-bold text-brand-green-700 bg-brand-green-50 px-2 py-0.5 rounded-full">
                  {leads.length} in Queue
                </span>
              </div>

              <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
                {leads.map((lead) => {
                  const isSelected = selectedLead?.id === lead.id;
                  return (
                    <div
                      key={lead.id}
                      onClick={() => { setSelectedLead(lead); setTransferComplete(false); }}
                      className={`p-4 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-blue-50/60 border-l-4 border-blue-600'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs text-brand-navy-900">{lead.firstName} {lead.lastName}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          lead.leadType === 'SELLER' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {lead.leadType}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono">{lead.phone} • ZIP {lead.zipCode}</p>
                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100/60 text-[10px]">
                        <span className="text-slate-400">{lead.source.replace('_', ' ')}</span>
                        <span className={`font-semibold ${
                          lead.status === 'CALL_TRANSFERRED' ? 'text-emerald-600' :
                          lead.status === 'QUALIFIED' ? 'text-brand-green-600' : 'text-slate-500'
                        }`}>
                          {lead.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Active Prospect Screening & Warm Transfer Console */}
          <div className="lg:col-span-8 space-y-6">
            {selectedLead ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
                
                {/* Active Lead Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400">LEAD ID: {selectedLead.id}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        selectedLead.leadType === 'SELLER' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {selectedLead.leadType}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        TCPA Consent Verified
                      </span>
                    </div>
                    <h2 className="text-2xl font-black text-brand-navy-900 mt-1">
                      {selectedLead.firstName} {selectedLead.lastName}
                    </h2>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      {selectedLead.phone} • {selectedLead.email} • {selectedLead.city}, TX {selectedLead.zipCode}
                    </p>
                  </div>

                  {/* Calling Actions */}
                  <div className="flex items-center gap-2">
                    {callActive ? (
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1.5 bg-rose-100 text-rose-800 font-mono text-xs font-bold rounded-lg animate-pulse flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-600" />
                          <span>Call In Progress (03:42)</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setCallActive(false)}
                          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg"
                        >
                          End Call
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={startCall}
                        className="px-4 py-2 bg-brand-green-600 hover:bg-brand-green-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Initiate Dialing</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Assigned Agent Box */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-navy-900 text-white flex items-center justify-center font-bold">
                      SJ
                    </div>
                    <div>
                      <p className="font-bold text-brand-navy-900">Assigned Realtor: Sarah Jenkins</p>
                      <p className="text-slate-500">Premier Austin Realty • Direct Phone: (512) 555-0142</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>Agent Available on Cell</span>
                  </div>
                </div>

                {/* Telephony Warm Transfer Section */}
                <div className="p-5 rounded-xl bg-gradient-to-r from-brand-navy-900 to-brand-navy-800 text-white space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <PhoneForwarded className="w-5 h-5 text-brand-amber-400" />
                      <h3 className="font-bold text-sm">3-Way Warm Call Transfer Engine</h3>
                    </div>
                    <span className="text-[11px] text-slate-300">Whisper briefing enabled</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Once the prospect confirms intent, initiate the warm transfer. The system connects Sarah Jenkins on line 2, plays the 30-second whisper brief, and conferences in the prospect seamlessly.
                  </p>

                  {transferComplete ? (
                    <div className="p-3 bg-emerald-900/60 border border-emerald-500/50 rounded-xl text-xs flex items-center gap-2 text-emerald-300">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                      <span>Warm transfer successfully completed to Sarah Jenkins. Call logged in audit records.</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={transferInProgress}
                      onClick={initiateWarmTransfer}
                      className="w-full py-2.5 px-4 rounded-xl bg-brand-green-600 hover:bg-brand-green-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      {transferInProgress ? (
                        <span>Dialing Sarah Jenkins & Whispering Brief...</span>
                      ) : (
                        <>
                          <PhoneForwarded className="w-4 h-4" />
                          <span>Execute Warm Transfer to Sarah Jenkins</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Qualification Rubric Form */}
                <form onSubmit={handleSaveQualification} className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy-900">
                    Mandatory Qualification Checklist
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Intent Verified</label>
                      <select
                        value={intentConfirmed ? 'YES' : 'NO'}
                        onChange={(e) => setIntentConfirmed(e.target.value === 'YES')}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                      >
                        <option value="YES">Yes - Motivated Buyer / Seller</option>
                        <option value="NO">No - Casual Browser (Disqualify)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Expected Moving Timeline</label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                      >
                        <option value="IMMEDIATE">Immediate (Under 30 days)</option>
                        <option value="30_60_DAYS">30 to 60 days</option>
                        <option value="60_90_DAYS">60 to 90 days</option>
                        <option value="LONG_TERM">Over 90 days (Follow-up)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Budget / Home Value Range</label>
                      <input
                        type="text"
                        value={budgetVerified}
                        onChange={(e) => setBudgetVerified(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Financing / Equity Status</label>
                      <select
                        value={preApproved ? 'PRE_APPROVED' : 'CASH'}
                        onChange={(e) => setPreApproved(e.target.value === 'PRE_APPROVED')}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                      >
                        <option value="PRE_APPROVED">Pre-Approved with Major Lender</option>
                        <option value="CASH">Verified Cash Funds / Free & Clear</option>
                        <option value="FHA_VA">FHA / VA Financing</option>
                        <option value="NOT_YET">Needs Lender Referral</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">Final Call Outcome</label>
                      <select
                        value={callOutcome}
                        onChange={(e) => setCallOutcome(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold text-brand-navy-900"
                      >
                        <option value="QUALIFIED">Qualified (Ready for Agent Followup / Booking)</option>
                        <option value="TRANSFERRED">Warm Transfer Completed Live</option>
                        <option value="CALLBACK_REQUESTED">Callback Requested by Prospect</option>
                        <option value="NO_ANSWER">No Answer (Auto-Queue for Retry)</option>
                        <option value="DISQUALIFIED">Disqualified (Unqualified / Bad Info)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">Detailed ISA Call Notes</label>
                      <textarea
                        rows={3}
                        value={isaNotes}
                        onChange={(e) => setIsaNotes(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold text-xs shadow-sm"
                    >
                      Save Call & Update Record
                    </button>
                  </div>
                </form>

              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center text-slate-400">
                Select a lead from the work queue to begin ISA qualification.
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
