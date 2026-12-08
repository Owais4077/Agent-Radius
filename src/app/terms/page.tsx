'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, FileText, Phone, Mail, MapPin } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8 text-slate-700 text-sm leading-relaxed">
          
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Official Terms & Conditions</span>
            <h1 className="text-3xl sm:text-4xl font-black text-brand-navy-900 mt-1">Terms and Conditions</h1>
            <p className="text-xs text-slate-500 mt-1">Agent Radius — US Real Estate Referral Network</p>
          </div>

          {/* Section: Guarantees & Area Leads */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Agent Radius Guarantees & Area Leads
            </h2>
            <p>
              <strong>Guarantees:</strong> Agent Radius guarantees you leads within the areas of the agent. All the leads will be sent out to the agent as soon as it is verified and ready to buy or sell real estate.
            </p>
            <p>
              <strong>Number of Leads:</strong> All the leads Agent Radius will generate in an area will be sent out to the agent, but due to market conditions we cannot guarantee specific static numbers as lead volume fluctuates according to market situations.
            </p>
            <p>
              <strong>Quality:</strong> From Agent Radius’s end, all leads will be verified and contain useful information regarding the prospects that directly helps the real estate agent close transactions.
            </p>
          </section>

          {/* Section: Sign-Up Fee, Referral Fee & Commission Rules */}
          <section className="space-y-3 p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Fees & Referral Commission Structure
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-xs text-slate-700">
              <li>
                <strong>Sign-up fee:</strong> The sign-up fee is a one-time fee that includes applicable taxes and can be refunded/credited on any closed deal done by agents in accordance with the Setup Fee Credit Procedure.
              </li>
              <li>
                <strong>Duplicate leads:</strong> If a lead comes from our marketing channel but was an existing prospect of ours, the agent/broker is obligated to pay the referral fee as the connection originates from our sources.
              </li>
              <li>
                <strong>Referral fee billing:</strong> The referral fee of 25% will be billed as soon as the agent gets paid. The fee of 25% will always be calculated from the gross commission on that side of the transaction.
              </li>
              <li>
                <strong>Dual-sided transactions:</strong> If a lead is both selling and buying at the same time, the agent will pay commission on both sides.
              </li>
              <li>
                <strong>Referral agreement:</strong> Agents will be signing the formal cooperative broker referral agreement for all dispatched leads.
              </li>
              <li>
                <strong>Price points:</strong> Leads will be delivered across the agent’s contracted area regardless of price point, as we dispatch all verified leads promptly as they are screened.
              </li>
            </ul>
          </section>

          {/* Section: Agent Obligations & Confidentiality */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Agent Obligations & Confidentiality
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-xs text-slate-700">
              <li>Agents pay a one-time sign-up fee that is invested directly in marketing to generate buyer and seller leads in their contracted operational territory.</li>
              <li>Agents agree to diligently work and follow up with all leads that are dispatched to them.</li>
              <li>Agents can always refer other producing agents to the Agent Radius network.</li>
              <li>All agent and broker information will remain strictly confidential and private.</li>
              <li>Agents can leave Agent Radius anytime they wish, but are obligated to serve the clients previously transferred to them and honor referral agreements for 24 months.</li>
              <li>If an agent changes their sponsoring brokerage, they must notify Agent Radius at least <strong>1 month prior</strong> to ensure proper referral licensing alignment.</li>
            </ul>
          </section>

          {/* Official Contact Footer */}
          <div className="pt-6 border-t border-slate-200 text-xs text-slate-500 space-y-2">
            <p className="font-bold text-brand-navy-900">Agent Radius — US Real Estate Referral Network</p>
            <p>Office: 2605 South Decatur Blvd, Suite 123 Number 455, Las Vegas, NV 89102 USA</p>
            <p>Support Phone: 949-243-8363 • Mon–Sat (8am–7pm CST) • support@agentradius.com</p>
          </div>

        </div>

      </div>
    </div>
  );
}
