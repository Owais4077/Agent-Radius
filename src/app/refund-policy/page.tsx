'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Policy Header */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8 text-slate-700 text-sm leading-relaxed">
          
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Official Platform Terms</span>
            <h1 className="text-3xl sm:text-4xl font-black text-brand-navy-900 mt-1">Refund & Referral Policy</h1>
            <p className="text-xs text-slate-500 mt-1">Agent Radius — US Real Estate Referral Network</p>
          </div>

          {/* Section 1: Agent / Broker Referral Terms */}
          <section className="space-y-3 p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Agent / Broker Referral Terms
            </h2>
            <p>
              Agent/broker agrees to pay Agent Radius the greater of <strong>20% for the broker</strong> and <strong>25% for agents of the Gross Commission</strong> or the Minimum Referral Fee (the “Referral Fees”) for any real estate brokerage services of any and all real estate transactions (including subsequent purchase, sale or lease commissions on any property) involving the Referral during the Referral Coverage period.
            </p>
          </section>

          {/* Section 2: Referral Fees & Minimum Fee */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Referral Fees & Minimum Referral Fees
            </h2>
            <p>
              Referral fees are tied to the Referral. The obligation for Broker to pay Referral Fees under the Referral Agreement is not subject to an Agent’s continued employment or contractor relationship with Broker and is not waived, forgiven, or nullified upon the termination of such relationship. Should an Agent enter into a real estate transaction with a Referral during the Referral Coverage Period, Broker and Agent will be jointly and severally responsible for the respective Referral Fees attached to that Referral.
            </p>
            <p className="font-semibold text-brand-navy-900">
              Minimum Referral Fees: In the event Referral Fees are less than $599 for any purchase or sale transaction, the Broker agrees the Referral Fees shall be adjusted to $599.
            </p>
          </section>

          {/* Section 3: Setup Fee */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              One-Time Setup Fee
            </h2>
            <p>
              Agent/Broker agrees to a one-time, non-refundable setup fee of:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
              <li><strong>$499</strong> to join the Agent Radius network for one user or Agent.</li>
              <li><strong>$4,999</strong> to join the Agent Radius network for a team of 10 active agents.</li>
              <li><strong>$12,499</strong> to join the Agent Radius network for a team/brokerage of 30 active agents.</li>
            </ul>
          </section>

          {/* Section 4: Setup Fee Credit Procedure (100% Reimbursed Upon Closing) */}
          <section className="space-y-3 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
            <h2 className="text-base font-bold text-emerald-900 uppercase tracking-wide flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Setup Fee Credit Procedure
            </h2>
            <p className="text-xs text-emerald-900">
              Agent Radius will credit the one-time setup fee when the following condition is met for each purchased pricing plan:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-emerald-900">
              <li><strong>Individual agents</strong> will be credited the amount of <strong>$499 after the first closing</strong> with Agent Radius.</li>
              <li><strong>Teams of 10 active agents</strong> will be credited the amount of <strong>$4,999 after a total of 10 closings</strong> with Agent Radius.</li>
              <li><strong>Teams/Brokerage of 30 active agents</strong> will be credited the amount of <strong>$12,499 after a total of 30 closings</strong> with Agent Radius.</li>
            </ul>
          </section>

          {/* Section 5: Term and Termination */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Term and Termination
            </h2>
            <p>
              The Referral Service Agreement shall become effective on the Effective Date and will remain in effect for <strong>6 months</strong> following the Effective Date and will automatically renew for successive 6-month periods until terminated by either Party pursuant to this section. Agent Radius or Agent/Broker may terminate the Agreement, with or without cause, at any time upon thirty (30) days prior written or emailed notice of termination to the other party.
            </p>
            <p>
              <strong>Effect of Termination:</strong> Termination of the Referral Agreement by either party shall have no impact on any compensation, credits or discounts, or other amounts owing or payable or that are later earned as a result of a Referral Acceptance by Broker which occurred prior to the termination of this Agreement.
            </p>
          </section>

          {/* Section 6: Cancellation Process & Policy */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-brand-navy-900 uppercase tracking-wide">
              Cancellation Process & Policy
            </h2>
            <p>
              An agent may cancel the agreement at any time without additional fees or obligations. However, the initial setup payment is only refunded in accordance with the terms listed above in the <strong>Setup Fee Credit Procedure</strong>. Cancellation prior to meeting these terms will not result in a setup fee refund.
            </p>
            <p>
              In the event of cancellation prior to 24 months of the start of the initial agreement, agent(s) are obligated to provide commissions on any prospects provided by Agent Radius. All cancellations are processed as per the terms of the referral agreement.
            </p>
            <p className="font-semibold text-brand-navy-900">
              To cancel the referral service agreement, please send an email to <a href="mailto:support@agentradius.com" className="text-emerald-700 underline">support@agentradius.com</a>.
            </p>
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
