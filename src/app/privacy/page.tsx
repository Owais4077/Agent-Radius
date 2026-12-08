'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Attorney Review Disclaimer Banner */}
        <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Draft Legal Notice for US Counsel Review</p>
            <p className="mt-0.5 leading-relaxed text-amber-800">
              The following document is a preliminary operational draft prepared for review by qualified US real estate and privacy legal counsel. It reflects platform data handling principles, TCPA compliance mechanisms, and prospect privacy rights, but must be formally ratified before production launch.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8 text-slate-700 text-sm leading-relaxed">
          
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600">Draft Document v2026.1</span>
            <h1 className="text-3xl font-extrabold text-brand-navy-900 mt-1">Privacy Policy</h1>
            <p className="text-xs text-slate-400 mt-1">Last Updated / Reviewed: May 18, 2026</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">1. Information We Collect</h2>
            <p>
              Agent Radius collects information from two distinct user categories: (1) Licensed real estate professionals who register for platform memberships, and (2) Consumer home buyers and sellers who submit inquiries through our advertising campaigns and landing page funnels.
            </p>
            <p>
              <strong>Professional Member Information:</strong> Full legal name, professional email address, business telephone number, real estate license number and issuing state, brokerage affiliation, billing details, and target ZIP code preferences.
            </p>
            <p>
              <strong>Prospect Information:</strong> Contact name, phone number, email address, property address or target area, moving timeframe, estimated price or budget, and voluntarily supplied financing indicators.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">2. Telemarketing Consent & TCPA Compliance</h2>
            <p>
              Agent Radius strictly adheres to the Telephone Consumer Protection Act (47 U.S.C. § 227) and FCC regulations regarding telemarketing calls and text messaging. When a consumer submits an inquiry through our digital campaigns, we capture:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li>Exact 1-to-1 express written consent language presented to the consumer.</li>
              <li>Cryptographic timestamp of the consent submission.</li>
              <li>IP address, browser user-agent, and landing page URL.</li>
              <li>Verification logs demonstrating human ISA interaction prior to live transfer.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">3. How Information Is Shared</h2>
            <p>
              Agent Radius does not sell personal consumer data to generic multi-party marketing aggregators. Consumer prospect data is shared strictly and exclusively with the licensed real estate professional, team, or brokerage assigned to the designated target ZIP code territory under an executed referral agreement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">4. Call Recording & Consent Disclosures</h2>
            <p>
              Telephone calls between Inside Sales Agents (ISAs), consumers, and real estate agents may be recorded or monitored for quality assurance, training, and consent compliance. An automated or verbal disclosure is provided at the commencement of each call pursuant to federal and applicable state two-party consent laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">5. Opt-Out & Suppression Rights</h2>
            <p>
              Consumers and agent members may request access, modification, or complete deletion of their personal information at any time. Consumers may revoke telemarketing consent by replying &ldquo;STOP&rdquo; to any SMS communication or emailing <span className="font-mono text-brand-navy-900">privacy@agentradius.com</span>. We maintain an internal Do-Not-Call (DNC) suppression registry updated in real time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">6. Security Measures</h2>
            <p>
              We implement industry-standard encryption protocols (TLS 1.3 in transit and AES-256 at rest), role-based administrative access controls, and multi-factor authentication for platform operators to safeguard personal data.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-200 text-xs text-slate-400">
            For privacy inquiries or data rights requests, contact: <span className="font-medium text-slate-600">compliance@agentradius.com</span>
          </div>

        </div>

      </div>
    </div>
  );
}
