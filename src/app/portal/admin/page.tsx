'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Users, 
  DollarSign, 
  MapPin, 
  FileText, 
  Settings, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  PhoneCall, 
  Calendar, 
  Search, 
  Plus, 
  Edit3, 
  Save, 
  X,
  History,
  Building2,
  Sliders,
  Check
} from 'lucide-react';
import { 
  INITIAL_PLANS, 
  INITIAL_TERRITORIES, 
  INITIAL_LEADS, 
  INITIAL_REFERRALS, 
  INITIAL_DISPUTES, 
  INITIAL_AUDIT_LOGS,
  INITIAL_USERS
} from '@/lib/store';
import { PlanConfig, Territory, Lead, DisputeCase, AuditLogEntry, User } from '@/lib/types';

export default function AdminPortalPage() {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'PLANS' | 'TERRITORIES' | 'LEADS' | 'DISPUTES' | 'USERS' | 'AUDIT'>('OVERVIEW');
  
  // Dynamic State allowing administrative modifications without code edits!
  const [plans, setPlans] = useState<PlanConfig[]>(INITIAL_PLANS);
  const [editingPlan, setEditingPlan] = useState<PlanConfig | null>(null);
  
  const [territories, setTerritories] = useState<Territory[]>(INITIAL_TERRITORIES);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [disputes, setDisputes] = useState<DisputeCase[]>(INITIAL_DISPUTES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);

  // New Territory Input State
  const [newZipCode, setNewZipCode] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('TX');
  const [newCapacity, setNewCapacity] = useState(1);

  // Audit Log helper
  const addAuditLog = (action: string, entityType: AuditLogEntry['entityType'], entityId: string, details: string) => {
    const entry: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorId: 'usr_admin_1',
      actorName: 'Super Administrator',
      actorRole: 'SUPER_ADMIN',
      action,
      entityType,
      entityId,
      details
    };
    setAuditLogs([entry, ...auditLogs]);
  };

  // Plan Edit Handler
  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlan) return;

    const updated = plans.map(p => p.id === editingPlan.id ? { ...editingPlan, updatedAt: new Date().toISOString() } : p);
    setPlans(updated);
    addAuditLog('PLAN_PRICING_UPDATED', 'PLAN', editingPlan.id, `Monthly fee updated to $${editingPlan.monthlyFee}, Referral rate set to ${editingPlan.advertisedReferralPercentage}%.`);
    setEditingPlan(null);
  };

  // Add Territory Handler
  const handleAddTerritory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZipCode.trim() || newZipCode.length !== 5) return;

    const newT: Territory = {
      zipCode: newZipCode.trim(),
      city: newCity.trim() || 'Metro Area',
      state: newState,
      county: 'Primary County',
      activeAgents: 0,
      maxCapacity: Number(newCapacity),
      status: 'AVAILABLE',
      medianHomePrice: '$550,000'
    };

    setTerritories([newT, ...territories]);
    addAuditLog('TERRITORY_CREATED', 'TERRITORY', newT.zipCode, `New ZIP territory ${newT.zipCode} (${newT.city}, ${newT.state}) added with capacity ${newT.maxCapacity}.`);
    setNewZipCode('');
    setNewCity('');
  };

  // Dispute Resolution Handler
  const handleResolveDispute = (disputeId: string, decision: 'APPROVED_CREDITED' | 'REJECTED') => {
    const updated = disputes.map(d => {
      if (d.id === disputeId) {
        return {
          ...d,
          status: decision,
          resolvedAt: new Date().toISOString(),
          resolutionNotes: decision === 'APPROVED_CREDITED' ? 'Admin approved replacement lead credit.' : 'Dispute rejected upon verification.'
        };
      }
      return d;
    });

    setDisputes(updated);
    addAuditLog('DISPUTE_RESOLVED', 'DISPUTE', disputeId, `Dispute marked as ${decision}. Replacement credit ledger updated.`);
  };

  return (
    <div className="bg-slate-100 min-h-screen pb-24">
      
      {/* Top Admin Header Bar */}
      <div className="bg-brand-navy-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-green-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6 text-brand-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base font-bold text-white">Super Administrator Operations Desk</h1>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-brand-green-400 border border-brand-green-500/30">
                    Master Governance
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Agent Radius Platform Control • RBAC Server Authorization Active
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Public Website
              </Link>
              <Link
                href="/portal/realtor"
                className="px-3 py-1.5 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-white text-xs font-bold"
              >
                Switch to Realtor View
              </Link>
            </div>

          </div>

          {/* Admin Navigation Tabs */}
          <div className="flex items-center gap-4 sm:gap-6 mt-6 border-t border-slate-800 pt-3 text-xs font-semibold overflow-x-auto">
            {[
              { id: 'OVERVIEW', label: 'Executive Metrics' },
              { id: 'PLANS', label: 'Pricing & Plans Editor', badge: 'Dynamic' },
              { id: 'TERRITORIES', label: 'ZIP Code Territories' },
              { id: 'LEADS', label: 'Lead Operations & Routing' },
              { id: 'DISPUTES', label: 'Dispute Resolution Desk', count: disputes.filter(d => d.status === 'SUBMITTED').length },
              { id: 'USERS', label: 'Users & Licensure' },
              { id: 'AUDIT', label: 'Audit Trail' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-2 border-b-2 transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'border-brand-green-400 text-brand-green-400 font-bold'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="bg-brand-green-900 text-brand-green-300 text-[10px] px-1.5 py-0.2 rounded font-mono">
                    {tab.badge}
                  </span>
                )}
                {typeof tab.count === 'number' && tab.count > 0 && (
                  <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Main Admin Workspace Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* TAB 1: EXECUTIVE OVERVIEW */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-6">
            
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Subscriptions</span>
                <p className="text-3xl font-black text-brand-navy-900 mt-1">42</p>
                <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">Realtor, Teams & Brokerage</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Leads Ingested</span>
                <p className="text-3xl font-black text-brand-navy-900 mt-1">{leads.length}</p>
                <span className="text-[10px] text-slate-500 mt-1 block">Multi-channel acquisition</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green-600">ISA Qualified & Transferred</span>
                <p className="text-3xl font-black text-brand-green-700 mt-1">
                  {leads.filter(l => ['QUALIFIED', 'CALL_TRANSFERRED', 'APPOINTMENT_SCHEDULED'].includes(l.status)).length}
                </p>
                <span className="text-[10px] text-brand-green-600 font-semibold mt-1 block">Double-verified prospects</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">Referral Revenue Pipeline</span>
                <p className="text-3xl font-black text-brand-navy-900 mt-1">
                  ${INITIAL_REFERRALS.reduce((s, r) => s + r.referralFeeDue, 0).toLocaleString()}
                </p>
                <span className="text-[10px] text-slate-500 mt-1 block">Accrued referral fees</span>
              </div>
            </div>

            {/* Quick Link Panes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Recent Audit Activity */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy-900">Recent Tamper-Evident Audit Activity</h3>
                  <button onClick={() => setActiveTab('AUDIT')} className="text-xs text-brand-green-700 font-semibold hover:underline">
                    View Full Audit Log →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {auditLogs.slice(0, 4).map((log) => (
                    <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-brand-navy-900 font-mono text-[11px]">{log.action}</span>
                        <span className="text-[10px] text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-slate-600 text-[11px] mt-1">{log.details}</p>
                      <p className="text-[10px] text-slate-400 mt-1 font-mono">Actor: {log.actorName} ({log.actorRole})</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pending Disputes Attention Box */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy-900">Open Lead Disputes Needing Review</h3>
                  <button onClick={() => setActiveTab('DISPUTES')} className="text-xs text-brand-green-700 font-semibold hover:underline">
                    Open Dispute Desk →
                  </button>
                </div>
                <div className="space-y-2.5">
                  {disputes.map((d) => (
                    <div key={d.id} className="p-3 bg-rose-50/50 rounded-xl border border-rose-200 text-xs flex items-center justify-between">
                      <div>
                        <span className="font-bold text-brand-navy-900">{d.prospectName}</span>
                        <span className="text-slate-500 ml-2">Reason: {d.reason.replace(/_/g, ' ')}</span>
                        <p className="text-[11px] text-slate-600 mt-0.5">{d.evidence}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        d.status === 'APPROVED_CREDITED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {d.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: PRICING & PLAN EDITOR (CONFIGURABLE WITHOUT CODE EDITS) */}
        {activeTab === 'PLANS' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-base font-bold text-brand-navy-900">Dynamic Plan & Pricing Configuration Desk</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Update setup fees, monthly fees, agent capacities, and referral percentages. Changes apply live to the public pricing page.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                CMS / Dynamic Mode Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div key={plan.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-brand-navy-900">{plan.name}</h3>
                    <button
                      type="button"
                      onClick={() => setEditingPlan(plan)}
                      className="px-2.5 py-1 rounded-lg bg-brand-navy-900 text-white text-[11px] font-bold flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit Plan</span>
                    </button>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Monthly Territory Fee:</span>
                      <span className="font-bold text-brand-navy-900 font-mono">${plan.monthlyFee.toLocaleString()}/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">One-Time Setup Fee:</span>
                      <span className="font-bold text-brand-navy-900 font-mono">${plan.setupFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Agent Seat Capacity:</span>
                      <span className="font-bold text-brand-navy-900">{plan.agentCapacity} Agent{plan.agentCapacity > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between text-brand-green-700 font-bold">
                      <span>Referral Percentage:</span>
                      <span>{plan.advertisedReferralPercentage}% at Closing</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed italic">
                    &ldquo;{plan.tagline}&rdquo;
                  </p>
                </div>
              ))}
            </div>

            {/* EDIT PLAN MODAL */}
            {editingPlan && (
              <div className="fixed inset-0 z-50 bg-brand-navy-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <h3 className="font-bold text-brand-navy-900 text-sm">
                      Edit Plan: {editingPlan.name}
                    </h3>
                    <button onClick={() => setEditingPlan(null)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSavePlan} className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Monthly Fee ($)</label>
                        <input
                          type="number"
                          value={editingPlan.monthlyFee}
                          onChange={(e) => setEditingPlan({ ...editingPlan, monthlyFee: Number(e.target.value) })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Setup Fee ($)</label>
                        <input
                          type="number"
                          value={editingPlan.setupFee}
                          onChange={(e) => setEditingPlan({ ...editingPlan, setupFee: Number(e.target.value) })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Agent Capacity (Seats)</label>
                        <input
                          type="number"
                          value={editingPlan.agentCapacity}
                          onChange={(e) => setEditingPlan({ ...editingPlan, agentCapacity: Number(e.target.value) })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Referral Rate (%)</label>
                        <input
                          type="number"
                          step="0.5"
                          value={editingPlan.advertisedReferralPercentage}
                          onChange={(e) => setEditingPlan({ ...editingPlan, advertisedReferralPercentage: Number(e.target.value) })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Tagline</label>
                      <input
                        type="text"
                        value={editingPlan.tagline}
                        onChange={(e) => setEditingPlan({ ...editingPlan, tagline: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setEditingPlan(null)}
                        className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Pricing Update</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TERRITORY & ZIP CODE MANAGEMENT */}
        {activeTab === 'TERRITORIES' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-base font-bold text-brand-navy-900">Territory Exclusivity & ZIP Capacity Manager</h2>
                <p className="text-xs text-slate-500 mt-0.5">Control agent capacity limits and lock/unlock postal ZIP codes across the US.</p>
              </div>
            </div>

            {/* Quick Add Territory Bar */}
            <form onSubmit={handleAddTerritory} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap items-center gap-3 text-xs">
              <span className="font-bold text-brand-navy-900">Add New ZIP Territory:</span>
              <input
                type="text"
                maxLength={5}
                required
                placeholder="5-Digit ZIP"
                value={newZipCode}
                onChange={(e) => setNewZipCode(e.target.value)}
                className="w-28 px-3 py-1.5 rounded-lg border border-slate-300 font-mono"
              />
              <input
                type="text"
                placeholder="City Name"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                className="w-36 px-3 py-1.5 rounded-lg border border-slate-300"
              />
              <select
                value={newState}
                onChange={(e) => setNewState(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
              >
                <option value="TX">TX</option>
                <option value="GA">GA</option>
                <option value="AZ">AZ</option>
                <option value="CO">CO</option>
                <option value="FL">FL</option>
                <option value="NC">NC</option>
                <option value="WA">WA</option>
                <option value="TN">TN</option>
              </select>
              <select
                value={newCapacity}
                onChange={(e) => setNewCapacity(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
              >
                <option value={1}>1 Agent (Exclusive)</option>
                <option value={2}>2 Agents Max</option>
                <option value={3}>3 Agents Max</option>
              </select>
              <button
                type="submit"
                className="px-4 py-1.5 bg-brand-navy-900 hover:bg-brand-navy-800 text-white font-bold rounded-lg"
              >
                Add Territory
              </button>
            </form>

            {/* Territories Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">ZIP</th>
                    <th className="py-3 px-4 font-bold">City & State</th>
                    <th className="py-3 px-4 font-bold">Active Agents</th>
                    <th className="py-3 px-4 font-bold">Max Capacity</th>
                    <th className="py-3 px-4 font-bold">Status</th>
                    <th className="py-3 px-4 font-bold text-right">Capacity Toggle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {territories.map((t) => (
                    <tr key={t.zipCode} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-mono font-bold text-brand-navy-900">{t.zipCode}</td>
                      <td className="py-3 px-4">{t.city}, {t.state}</td>
                      <td className="py-3 px-4 font-semibold">{t.activeAgents}</td>
                      <td className="py-3 px-4 font-semibold">{t.maxCapacity}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.status === 'AVAILABLE' ? 'bg-emerald-100 text-emerald-800' :
                          t.status === 'LIMITED' ? 'bg-amber-100 text-amber-800' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = territories.map(item => {
                              if (item.zipCode === t.zipCode) {
                                const newStatus = item.status === 'AVAILABLE' ? 'RESERVED' : 'AVAILABLE';
                                return { ...item, status: newStatus as any };
                              }
                              return item;
                            });
                            setTerritories(updated);
                            addAuditLog('TERRITORY_STATUS_TOGGLED', 'TERRITORY', t.zipCode, `Status toggled for ZIP ${t.zipCode}`);
                          }}
                          className="text-xs text-brand-green-700 hover:underline font-semibold"
                        >
                          Toggle Availability
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: LEAD OPERATIONS */}
        {activeTab === 'LEADS' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-base font-bold text-brand-navy-900">Lead Ingestion & Routing Operations</h2>
                <p className="text-xs text-slate-500 mt-0.5">Audit lead attribution, TCPA consent events, and assigned partner agents.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">Prospect</th>
                    <th className="py-3 px-4 font-bold">Type</th>
                    <th className="py-3 px-4 font-bold">ZIP</th>
                    <th className="py-3 px-4 font-bold">Acquisition Source</th>
                    <th className="py-3 px-4 font-bold">Assigned Agent</th>
                    <th className="py-3 px-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {leads.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-bold text-brand-navy-900">{l.firstName} {l.lastName}</td>
                      <td className="py-3 px-4">{l.leadType}</td>
                      <td className="py-3 px-4 font-mono">{l.zipCode}</td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{l.source}</td>
                      <td className="py-3 px-4 font-semibold text-brand-green-700">{l.assignedAgentName || 'Unassigned Queue'}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                          {l.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: DISPUTE DESK */}
        {activeTab === 'DISPUTES' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="pb-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-brand-navy-900">Lead Dispute Resolution & Replacement Credit Desk</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Review subscriber dispute evidence against the 48-hour lead replacement policy.
              </p>
            </div>

            <div className="space-y-4">
              {disputes.map((d) => (
                <div key={d.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-brand-navy-900 text-sm">{d.prospectName}</span>
                      <span className="text-slate-500 ml-2">Filed by: {d.agentName}</span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      d.status === 'APPROVED_CREDITED' ? 'bg-emerald-100 text-emerald-800' :
                      d.status === 'REJECTED' ? 'bg-rose-100 text-rose-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {d.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                    <p className="font-semibold text-brand-navy-900">Dispute Reason: {d.reason.replace(/_/g, ' ')}</p>
                    <p className="text-slate-600 italic">&ldquo;{d.evidence}&rdquo;</p>
                  </div>

                  {d.status === 'SUBMITTED' && (
                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleResolveDispute(d.id, 'REJECTED')}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100"
                      >
                        Reject Dispute
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResolveDispute(d.id, 'APPROVED_CREDITED')}
                        className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                      >
                        Approve & Grant Replacement Credit
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: USERS & LICENSURE */}
        {activeTab === 'USERS' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="pb-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-brand-navy-900">User Licensure & Role Governance</h2>
              <p className="text-xs text-slate-500 mt-0.5">Enforce real estate commission license checks and portal roles.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">User</th>
                    <th className="py-3 px-4 font-bold">Role</th>
                    <th className="py-3 px-4 font-bold">Brokerage</th>
                    <th className="py-3 px-4 font-bold">License #</th>
                    <th className="py-3 px-4 font-bold">State</th>
                    <th className="py-3 px-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-bold text-brand-navy-900">{u.name}</td>
                      <td className="py-3 px-4 font-semibold">{u.role}</td>
                      <td className="py-3 px-4">{u.brokerageName || 'Agent Radius Internal'}</td>
                      <td className="py-3 px-4 font-mono">{u.licenseNumber || 'N/A'}</td>
                      <td className="py-3 px-4">{u.licenseState || 'HQ'}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: TAMPER-EVIDENT AUDIT TRAIL */}
        {activeTab === 'AUDIT' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="pb-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-brand-navy-900">Immutable Event Audit Trail</h2>
                <p className="text-xs text-slate-500 mt-0.5">Records all financial, territory, lead assignment, and plan changes.</p>
              </div>
              <span className="font-mono text-[11px] text-slate-400">Total Events: {auditLogs.length}</span>
            </div>

            <div className="space-y-3">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-brand-navy-900">{log.action}</span>
                    <span className="font-mono text-[11px] text-slate-500">{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="text-slate-700">{log.details}</p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    Actor: {log.actorName} ({log.actorRole}) • Entity: {log.entityType} ({log.entityId})
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
