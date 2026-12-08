'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  UserCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  Filter, 
  Search, 
  Plus, 
  FileText, 
  ChevronRight, 
  ShieldCheck, 
  ArrowUpRight,
  TrendingUp,
  X,
  MessageSquare,
  AlertTriangle,
  FileCheck2,
  RefreshCw
} from 'lucide-react';
import { 
  INITIAL_LEADS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_REFERRALS, 
  INITIAL_DISPUTES,
  INITIAL_USERS 
} from '@/lib/store';
import { Lead, LeadStatus, LeadType, DisputeCase, ReferralRecord } from '@/lib/types';

export default function RealtorPortalPage() {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [referrals, setReferrals] = useState<ReferralRecord[]>(INITIAL_REFERRALS);
  const [disputes, setDisputes] = useState<DisputeCase[]>(INITIAL_DISPUTES);
  
  // Active Tab
  const [activeTab, setActiveTab] = useState<'LEADS' | 'APPOINTMENTS' | 'REFERRALS' | 'TERRITORIES'>('LEADS');

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  // Selected Lead Drawer / Modal
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Dispute Modal State
  const [disputeModalOpen, setDisputeModalOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState<DisputeCase['reason']>('INVALID_PHONE_NUMBER');
  const [disputeEvidence, setDisputeEvidence] = useState('');
  const [disputeSuccess, setDisputeSuccess] = useState(false);

  // Transaction Status Update Modal State
  const [txModalOpen, setTxModalOpen] = useState(false);
  const [txPrice, setTxPrice] = useState(750000);
  const [txStatus, setTxStatus] = useState<'UNDER_CONTRACT' | 'CLOSED'>('UNDER_CONTRACT');

  // Filtered Leads
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = 
      `${lead.firstName} ${lead.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.zipCode.includes(searchQuery) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || lead.status === statusFilter;
    const matchesType = typeFilter === 'ALL' || lead.leadType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate Metrics
  const totalLeadsCount = leads.length;
  const qualifiedCount = leads.filter(l => ['QUALIFIED', 'APPOINTMENT_SCHEDULED', 'CALL_TRANSFERRED'].includes(l.status)).length;
  const underContractCount = leads.filter(l => l.status === 'UNDER_CONTRACT').length;
  const closedCount = leads.filter(l => l.status === 'CLOSED').length;
  const totalReferralDue = referrals.reduce((sum, r) => sum + r.referralFeeDue, 0);

  // Handle Dispute Submission
  const handleDisputeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    const newDispute: DisputeCase = {
      id: `disp_${Date.now()}`,
      leadId: selectedLead.id,
      prospectName: `${selectedLead.firstName} ${selectedLead.lastName}`,
      agentId: 'usr_realtor_1',
      agentName: 'Sarah Jenkins',
      reason: disputeReason,
      evidence: disputeEvidence,
      status: 'SUBMITTED',
      submittedAt: new Date().toISOString()
    };

    setDisputes([newDispute, ...disputes]);
    // Update lead status
    setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, status: 'DISPUTED' } : l));
    if (selectedLead) {
      setSelectedLead({ ...selectedLead, status: 'DISPUTED' });
    }

    setDisputeSuccess(true);
    setTimeout(() => {
      setDisputeSuccess(false);
      setDisputeModalOpen(false);
      setDisputeEvidence('');
    }, 1500);
  };

  // Handle Transaction Update
  const handleTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    const grossComm = txPrice * 0.03;
    const refFee = grossComm * 0.25;

    const updatedLeads = leads.map(l => l.id === selectedLead.id ? { ...l, status: txStatus } : l);
    setLeads(updatedLeads);
    setSelectedLead({ ...selectedLead, status: txStatus });

    const newReferral: ReferralRecord = {
      id: `ref_${Date.now()}`,
      leadId: selectedLead.id,
      prospectName: `${selectedLead.firstName} ${selectedLead.lastName}`,
      agentId: 'usr_realtor_1',
      agentName: 'Sarah Jenkins',
      brokerageName: 'Premier Austin Realty',
      propertyAddress: `${selectedLead.city}, TX ${selectedLead.zipCode}`,
      contractDate: new Date().toISOString().split('T')[0],
      salePrice: txPrice,
      grossCommissionPercentage: 3.0,
      grossCommissionAmount: grossComm,
      referralPercentage: 25.0,
      referralFeeDue: refFee,
      status: txStatus === 'CLOSED' ? 'CLOSED_PENDING_INVOICE' : 'PENDING_CLOSING',
      agreementVersion: 'v2026.1-Signed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setReferrals([newReferral, ...referrals]);
    setTxModalOpen(false);
  };

  return (
    <div className="bg-slate-100 min-h-screen pb-20">
      
      {/* Top Realtor Profile Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-brand-green-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                SJ
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-brand-navy-900">Sarah Jenkins</h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Active Realtor Member
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Premier Austin Realty • License #TX-742918 • Territory: 78701, 78702, 78704
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block mr-2">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Plan Subscription</p>
                <p className="text-xs font-bold text-brand-navy-900">Solo Realtor Plan ($499/mo)</p>
              </div>
              <Link
                href="/coverage"
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Expand ZIPs
              </Link>
              <button
                type="button"
                onClick={() => alert('Agent Status: Available for Live Warm Call Transfers (Mon-Sat 8AM-7PM CST)')}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>Call Ready (Online)</span>
              </button>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-6 mt-6 border-t border-slate-100 pt-3 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('LEADS')}
              className={`pb-2 border-b-2 transition-all flex items-center gap-1.5 ${
                activeTab === 'LEADS'
                  ? 'border-brand-green-600 text-brand-green-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Assigned Prospects & Leads</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px]">{leads.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('APPOINTMENTS')}
              className={`pb-2 border-b-2 transition-all flex items-center gap-1.5 ${
                activeTab === 'APPOINTMENTS'
                  ? 'border-brand-green-600 text-brand-green-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Appointments</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px]">{INITIAL_APPOINTMENTS.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('REFERRALS')}
              className={`pb-2 border-b-2 transition-all flex items-center gap-1.5 ${
                activeTab === 'REFERRALS'
                  ? 'border-brand-green-600 text-brand-green-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Referral & Closing Ledger</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px]">{referrals.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('TERRITORIES')}
              className={`pb-2 border-b-2 transition-all flex items-center gap-1.5 ${
                activeTab === 'TERRITORIES'
                  ? 'border-brand-green-600 text-brand-green-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Territory ZIP Protection</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* KPI Metric Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Leads Assigned</span>
            <p className="text-3xl font-black text-brand-navy-900 mt-1">{totalLeadsCount}</p>
            <span className="text-[10px] text-slate-500 mt-1 block">Active pipeline volume</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green-600">ISA Verified & Transferred</span>
            <p className="text-3xl font-black text-brand-green-700 mt-1">{qualifiedCount}</p>
            <span className="text-[10px] text-brand-green-600 font-semibold mt-1 block">Double-screened prospects</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">Under Contract / Pending</span>
            <p className="text-3xl font-black text-blue-700 mt-1">{underContractCount}</p>
            <span className="text-[10px] text-blue-600 font-semibold mt-1 block">Active pending escrow</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">Closed Referral Accrual</span>
            <p className="text-3xl font-black text-brand-navy-900 mt-1">${totalReferralDue.toLocaleString()}</p>
            <span className="text-[10px] text-slate-500 mt-1 block">Based on signed agreement (25%)</span>
          </div>
        </div>

        {/* TAB 1: LEADS PIPELINE */}
        {activeTab === 'LEADS' && (
          <div className="space-y-4">
            
            {/* Filter and Search Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-grow max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by prospect name, email, or ZIP..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-brand-green-500"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white text-slate-700 font-semibold"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="NEW">New</option>
                  <option value="QUALIFIED">Qualified</option>
                  <option value="APPOINTMENT_SCHEDULED">Appointment Scheduled</option>
                  <option value="CALL_TRANSFERRED">Call Transferred</option>
                  <option value="UNDER_CONTRACT">Under Contract</option>
                  <option value="CLOSED">Closed Escrow</option>
                  <option value="DISPUTED">Disputed</option>
                </select>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white text-slate-700 font-semibold"
                >
                  <option value="ALL">All Types (Buyers & Sellers)</option>
                  <option value="BUYER">Home Buyers Only</option>
                  <option value="SELLER">Home Sellers Only</option>
                </select>

                {(searchQuery || statusFilter !== 'ALL' || typeFilter !== 'ALL') && (
                  <button
                    onClick={() => { setSearchQuery(''); setStatusFilter('ALL'); setTypeFilter('ALL'); }}
                    className="text-xs text-brand-green-700 hover:underline px-2"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Leads Table & Cards */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-brand-navy-900">
                  Showing {filteredLeads.length} Leads
                </h2>
                <span className="text-[11px] text-slate-400">
                  Click any row to open full ISA qualification notes & actions
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-6 font-bold">Prospect Name</th>
                      <th className="py-3 px-6 font-bold">Type</th>
                      <th className="py-3 px-6 font-bold">Target ZIP</th>
                      <th className="py-3 px-6 font-bold">Budget / Property Value</th>
                      <th className="py-3 px-6 font-bold">Timeline</th>
                      <th className="py-3 px-6 font-bold">Status</th>
                      <th className="py-3 px-6 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-400">
                          No leads found matching your filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => (
                        <tr 
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className="hover:bg-slate-50 cursor-pointer transition-colors"
                        >
                          <td className="py-3.5 px-6 font-bold text-brand-navy-900">
                            <div>
                              <span>{lead.firstName} {lead.lastName}</span>
                              <span className="block text-[10px] text-slate-400 font-normal">{lead.phone}</span>
                            </div>
                          </td>

                          <td className="py-3.5 px-6">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                              lead.leadType === 'SELLER'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {lead.leadType}
                            </span>
                          </td>

                          <td className="py-3.5 px-6 font-mono font-medium">
                            {lead.city}, {lead.zipCode}
                          </td>

                          <td className="py-3.5 px-6 font-semibold text-slate-800">
                            {lead.budgetOrValue}
                          </td>

                          <td className="py-3.5 px-6 text-slate-600">
                            {lead.timeline}
                          </td>

                          <td className="py-3.5 px-6">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              lead.status === 'QUALIFIED' ? 'bg-emerald-100 text-emerald-800' :
                              lead.status === 'APPOINTMENT_SCHEDULED' ? 'bg-purple-100 text-purple-800' :
                              lead.status === 'CALL_TRANSFERRED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-300' :
                              lead.status === 'UNDER_CONTRACT' ? 'bg-blue-100 text-blue-800' :
                              lead.status === 'CLOSED' ? 'bg-brand-navy-100 text-brand-navy-900 font-black' :
                              lead.status === 'DISPUTED' ? 'bg-rose-100 text-rose-800' :
                              'bg-slate-100 text-slate-700'
                            }`}>
                              {lead.status.replace('_', ' ')}
                            </span>
                          </td>

                          <td className="py-3.5 px-6 text-right">
                            <button
                              type="button"
                              className="text-xs font-bold text-brand-green-700 hover:text-brand-green-800 flex items-center justify-end gap-1"
                            >
                              <span>View</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: APPOINTMENTS */}
        {activeTab === 'APPOINTMENTS' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-brand-navy-900">Confirmed ISA Bookings & Consultations</h2>
                <p className="text-xs text-slate-500">Scheduled directly into your Google / Outlook calendar by ISA representatives</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_APPOINTMENTS.map((apt) => (
                <div key={apt.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded">
                      {apt.meetingType.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      {apt.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-brand-navy-900">{apt.prospectName}</h3>
                    <p className="text-xs text-slate-500 font-mono">{apt.prospectPhone} • {apt.prospectEmail}</p>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                      <Calendar className="w-4 h-4 text-brand-green-600" />
                      <span>{new Date(apt.scheduledTime).toLocaleDateString()} at {new Date(apt.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 pl-6">{apt.timeZone}</div>
                  </div>

                  <p className="text-xs text-slate-600 italic">
                    &ldquo;{apt.notes}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: REFERRAL & CLOSING LEDGER */}
        {activeTab === 'REFERRALS' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-brand-navy-900">Brokerage Referral Agreement & Closing Statements</h2>
                <p className="text-xs text-slate-500">
                  Track closings and calculate contractual referral compensation (Ref: 25%) under your executed agreement.
                </p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                <span className="font-bold">Broker Agreement:</span> v2026.1-Signed • Premier Austin Realty
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">Property Address</th>
                    <th className="py-3 px-4 font-bold">Client</th>
                    <th className="py-3 px-4 font-bold">Contract Date</th>
                    <th className="py-3 px-4 font-bold">Sale Price</th>
                    <th className="py-3 px-4 font-bold">Gross Commission (3%)</th>
                    <th className="py-3 px-4 font-bold">Referral Fee (25%)</th>
                    <th className="py-3 px-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {referrals.map((ref) => (
                    <tr key={ref.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-brand-navy-900">
                        {ref.propertyAddress}
                      </td>
                      <td className="py-3.5 px-4">{ref.prospectName}</td>
                      <td className="py-3.5 px-4 font-mono">{ref.contractDate}</td>
                      <td className="py-3.5 px-4 font-semibold">${ref.salePrice.toLocaleString()}</td>
                      <td className="py-3.5 px-4 font-mono">${ref.grossCommissionAmount.toLocaleString()}</td>
                      <td className="py-3.5 px-4 font-black text-brand-navy-900 font-mono">
                        ${ref.referralFeeDue.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ref.status === 'CLOSED_PENDING_INVOICE'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {ref.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Past Disputes Record */}
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Lead Dispute & Replacement Credit History ({disputes.length})
              </h3>
              <div className="space-y-2">
                {disputes.map((disp) => (
                  <div key={disp.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-brand-navy-900">{disp.prospectName}</span>
                      <span className="text-slate-500 ml-2">Reason: {disp.reason.replace(/_/g, ' ')}</span>
                      <p className="text-[11px] text-slate-400 mt-0.5">{disp.evidence}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {disp.status.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: TERRITORY PROTECTION */}
        {activeTab === 'TERRITORIES' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-base font-bold text-brand-navy-900">Protected Territory ZIP Codes</h2>
              <p className="text-xs text-slate-500">Your registered territories are locked against competing subscribers</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['78701', '78702', '78704'].map((zip) => (
                <div key={zip} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-bold text-brand-navy-900">ZIP {zip}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                      Locked
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">Austin, Travis County (TX)</p>
                  <p className="text-[11px] text-slate-400">ISA Routing Active • Exclusivity Enforced</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* LEAD DETAILS DRAWER / MODAL */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-brand-navy-900/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col justify-between overflow-y-auto p-6 sm:p-8 animate-in slide-in-from-right duration-200">
            
            <div className="space-y-6">
              
              {/* Drawer Top */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      selectedLead.leadType === 'SELLER' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedLead.leadType} LEAD
                    </span>
                    <span className="text-xs font-mono text-slate-400">ID: {selectedLead.id}</span>
                  </div>
                  <h2 className="text-2xl font-black text-brand-navy-900 mt-1">
                    {selectedLead.firstName} {selectedLead.lastName}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contact Card */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <a href={`tel:${selectedLead.phone}`} className="font-bold text-brand-green-700 font-mono hover:underline">
                    {selectedLead.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Email:</span>
                  <a href={`mailto:${selectedLead.email}`} className="font-semibold text-brand-navy-900 hover:underline">
                    {selectedLead.email}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Location:</span>
                  <span className="font-semibold text-brand-navy-900">{selectedLead.city}, TX {selectedLead.zipCode}</span>
                </div>
              </div>

              {/* ISA Double-Verification Report */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-green-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-600" />
                  <span>ISA Double-Verification Summary</span>
                </h3>
                
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-lg border border-slate-200">
                    <p className="text-[10px] text-slate-400 font-semibold">Timeline Window</p>
                    <p className="font-bold text-brand-navy-900 mt-0.5">{selectedLead.timeline}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200">
                    <p className="text-[10px] text-slate-400 font-semibold">Budget / Home Value</p>
                    <p className="font-bold text-brand-navy-900 mt-0.5">{selectedLead.budgetOrValue}</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200 col-span-2">
                    <p className="text-[10px] text-slate-400 font-semibold">Financing / Equity Status</p>
                    <p className="font-bold text-brand-navy-900 mt-0.5">{selectedLead.financingStatus}</p>
                  </div>
                </div>

                <div className="p-3.5 bg-brand-green-50/50 rounded-xl border border-brand-green-200 text-xs space-y-1">
                  <p className="font-bold text-brand-green-900">ISA Intake Notes:</p>
                  <p className="text-slate-700 leading-relaxed italic">{selectedLead.qualificationNotes}</p>
                </div>
              </div>

              {/* TCPA Express Consent Record */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 space-y-1">
                <div className="flex items-center justify-between text-slate-700 font-semibold">
                  <span>1-to-1 TCPA Consent Captured:</span>
                  <span className="text-emerald-700 font-mono">VERIFIED</span>
                </div>
                <p>Timestamp: {selectedLead.consentTimestamp} • Source: {selectedLead.source}</p>
              </div>

            </div>

            {/* Action Bar Bottom */}
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${selectedLead.phone}`}
                  className="py-2.5 px-4 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Client</span>
                </a>

                <button
                  type="button"
                  onClick={() => setTxModalOpen(true)}
                  className="py-2.5 px-4 rounded-xl bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>Record Contract / Close</span>
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setDisputeModalOpen(true)}
                  className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Dispute Lead (Request Credit)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedLead(null)}
                  className="text-xs text-slate-500 hover:underline"
                >
                  Close Panel
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* DISPUTE MODAL */}
      {disputeModalOpen && selectedLead && (
        <div className="fixed inset-0 z-50 bg-brand-navy-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-bold text-brand-navy-900 text-sm flex items-center gap-2 text-rose-700">
                <AlertTriangle className="w-4 h-4" />
                <span>Submit Lead Dispute</span>
              </h3>
              <button onClick={() => setDisputeModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {disputeSuccess ? (
              <div className="py-6 text-center text-xs space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="font-bold text-brand-navy-900">Dispute Submitted for Review</p>
                <p className="text-slate-500">Case ID logged in audit trail. An admin will review and award a replacement lead credit.</p>
              </div>
            ) : (
              <form onSubmit={handleDisputeSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Dispute Reason *</label>
                  <select
                    value={disputeReason}
                    onChange={(e) => setDisputeReason(e.target.value as DisputeCase['reason'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="INVALID_PHONE_NUMBER">Disconnected or Invalid Phone Number</option>
                    <option value="OUT_OF_SERVICE_AREA">Outside of Contracted ZIP Codes</option>
                    <option value="ALREADY_REPRESENTED">Client Already Signed with Another Brokerage</option>
                    <option value="DUPLICATE_LEAD">Duplicate of Existing Platform Lead</option>
                    <option value="NOT_LOOKING_TO_TRANSACT">Not Looking to Transact (No Intent)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Evidence & Call Notes *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe call attempts, error message heard, or client statement..."
                    value={disputeEvidence}
                    onChange={(e) => setDisputeEvidence(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div className="p-3 bg-amber-50 rounded-xl text-amber-900 text-[11px] leading-relaxed">
                  Replacement credits are granted under our 48-hour dispute policy upon verification of carrier disconnected tone or address conflict.
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setDisputeModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
                  >
                    Confirm Dispute
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* RECORD TRANSACTION MODAL */}
      {txModalOpen && selectedLead && (
        <div className="fixed inset-0 z-50 bg-brand-navy-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-bold text-brand-navy-900 text-sm">
                Update Transaction & Referral Status
              </h3>
              <button onClick={() => setTxModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTxSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Transaction Stage *</label>
                <select
                  value={txStatus}
                  onChange={(e) => setTxStatus(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="UNDER_CONTRACT">Under Contract (Pending Escrow)</option>
                  <option value="CLOSED">Closed Escrow (Commission Disbursed)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Contract / Sale Price ($) *</label>
                <input
                  type="number"
                  step="5000"
                  value={txPrice}
                  onChange={(e) => setTxPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-[11px] text-slate-600">
                <div className="flex justify-between">
                  <span>Gross Commission (3.0%):</span>
                  <span className="font-bold text-brand-navy-900">${(txPrice * 0.03).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-brand-green-700 font-bold">
                  <span>Referral Due at Closing (25.0%):</span>
                  <span>${(txPrice * 0.03 * 0.25).toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTxModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
