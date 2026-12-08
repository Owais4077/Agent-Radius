'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  MapPin, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  AlertCircle,
  Building,
  Sparkles
} from 'lucide-react';
import { INITIAL_TERRITORIES } from '@/lib/store';
import { Territory } from '@/lib/types';

export default function CoveragePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');

  const filteredTerritories = INITIAL_TERRITORIES.filter((t) => {
    const matchesSearch = 
      t.zipCode.includes(searchTerm) || 
      t.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.county.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesState = selectedState === 'ALL' || t.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-100 text-brand-green-800 text-xs font-bold mb-4">
          <MapPin className="w-3.5 h-3.5 text-brand-green-600" />
          <span>US Territory & ZIP Code Network</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-navy-900 tracking-tight">
          Territory Availability & Coverage
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          We protect agent lead volume by enforcing strict capacity limits on every US postal ZIP code. Check your market status or join the priority territory waitlist.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search & Filter Bar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            
            <div className="sm:col-span-8 relative">
              <label htmlFor="coverageSearch" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Search ZIP Code, City, or County
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="coverageSearch"
                  type="text"
                  placeholder="e.g. 78701, Austin, Denver, or Fulton County..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                />
              </div>
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="stateFilter" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Filter by State
              </label>
              <select
                id="stateFilter"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-white"
              >
                <option value="ALL">All States (Nationwide)</option>
                <option value="TX">Texas (TX)</option>
                <option value="GA">Georgia (GA)</option>
                <option value="AZ">Arizona (AZ)</option>
                <option value="CO">Colorado (CO)</option>
                <option value="FL">Florida (FL)</option>
                <option value="NC">North Carolina (NC)</option>
                <option value="WA">Washington (WA)</option>
                <option value="TN">Tennessee (TN)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Territory Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-brand-navy-900">
              Showing {filteredTerritories.length} Tracked Metro ZIP Codes
            </h2>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Available</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>Limited</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span>Reserved</span>
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-6 font-bold">ZIP Code</th>
                  <th className="py-3 px-6 font-bold">City & State</th>
                  <th className="py-3 px-6 font-bold">County</th>
                  <th className="py-3 px-6 font-bold">Est. Median Home Value</th>
                  <th className="py-3 px-6 font-bold">Partner Status</th>
                  <th className="py-3 px-6 font-bold text-right">Territory Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredTerritories.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      No territories match your query. You can request custom ZIP code activation during onboarding.
                    </td>
                  </tr>
                ) : (
                  filteredTerritories.map((t) => (
                    <tr key={t.zipCode} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-6 font-mono font-bold text-brand-navy-900 text-sm">
                        {t.zipCode}
                      </td>
                      <td className="py-3.5 px-6 font-medium">
                        {t.city}, {t.state}
                      </td>
                      <td className="py-3.5 px-6 text-slate-500">
                        {t.county} County
                      </td>
                      <td className="py-3.5 px-6 font-semibold text-slate-800">
                        {t.medianHomePrice || '$500,000'}
                      </td>
                      <td className="py-3.5 px-6">
                        {t.status === 'AVAILABLE' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Open Territory
                          </span>
                        )}
                        {t.status === 'LIMITED' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            1 Seat Remaining
                          </span>
                        )}
                        {t.status === 'RESERVED' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                            Fully Reserved
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        {t.status === 'RESERVED' ? (
                          <Link
                            href={`/contact?subject=Waitlist%20for%20ZIP%20${t.zipCode}`}
                            className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline"
                          >
                            Join Waitlist
                          </Link>
                        ) : (
                          <Link
                            href={`/register?zip=${t.zipCode}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-brand-green-700 hover:text-brand-green-800 bg-brand-green-50 hover:bg-brand-green-100 px-3 py-1.5 rounded-lg border border-brand-green-200 transition-colors"
                          >
                            <span>Reserve ZIP</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Territory Exclusivity Policy Notice */}
        <div className="mt-12 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-brand-green-600 flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="text-base font-bold text-brand-navy-900">
                Territory Protection & Exclusivity Guidelines
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Unlike consumer aggregators who sell the exact same contact inquiry to 5 or more competing Realtors at the exact same moment, Agent Radius respects territory integrity. In standard Realtor packages, each qualified lead is routed exclusively to one licensed agent or team. When an active agent maintains good standing, their contracted ZIP codes cannot be booked by another individual subscriber.
              </p>
              <div className="pt-2">
                <Link
                  href="/register"
                  className="text-xs font-bold text-brand-green-700 hover:underline"
                >
                  Apply for Territory Exclusivity in Your Market →
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
