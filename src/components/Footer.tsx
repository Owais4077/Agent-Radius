import React from 'react';
import Link from 'next/link';
import { Compass, Phone, Mail, Clock, ShieldCheck, MapPin, AlertCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050B12] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Distinction */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-green-600 flex items-center justify-center text-white shadow-md">
                <Compass className="w-6 h-6 text-brand-amber-400" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-black tracking-tight text-white">Agent</span>
                  <span className="text-xl font-black tracking-tight text-brand-green-400">Radius</span>
                </div>
                <span className="text-[10px] tracking-wider uppercase text-slate-400 font-semibold">US Real Estate Referral Network</span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              We offer double-verified, pre-screened leads to realtors, saving them time and effort. Our streamlined lead generation connects agents with pre-qualified buyers/sellers through live calls, allowing them to focus on closing transactions.
            </p>


            {/* Official Archived Contact & Office Information */}
            <div className="space-y-2.5 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-amber-400 flex-shrink-0" />
                <span>Operating Hours: Mon–Sat (8am–7pm CST)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href="tel:9492438363" className="hover:text-emerald-400 font-semibold text-white transition-colors">
                  Radius Support: 949-243-8363
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href="mailto:support@agentradius.com" className="hover:text-emerald-400 transition-colors">
                  support@agentradius.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">
                  OFFICE: 2605 South Decatur Blvd, Suite 123 Number 455, Las Vegas, NV 89102 USA
                </span>
              </div>
            </div>
          </div>

          {/* Platform & Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/how-it-works" className="hover:text-brand-green-400 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-brand-green-400 transition-colors">
                  Realtor Plans & Pricing
                </Link>
              </li>
              <li>
                <Link href="/coverage" className="hover:text-brand-green-400 transition-colors flex items-center gap-1.5">
                  <span>Zip Match Leads</span>
                  <span className="text-[10px] bg-emerald-900 text-emerald-300 px-1.5 py-0.2 rounded font-bold">Check</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-green-400 transition-colors">
                  Why Us? (About Us)
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand-green-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-green-400 transition-colors">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Operational Portals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Portals & Workflows</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/portal/realtor" className="hover:text-brand-green-400 transition-colors flex items-center justify-between">
                  <span>Realtor Portal</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Live</span>
                </Link>
              </li>
              <li>
                <Link href="/portal/isa" className="hover:text-brand-green-400 transition-colors flex items-center justify-between">
                  <span>ISA Call Operations</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Live</span>
                </Link>
              </li>
              <li>
                <Link href="/portal/admin" className="hover:text-brand-green-400 transition-colors flex items-center justify-between">
                  <span>Super Admin Console</span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Live</span>
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-brand-green-400 transition-colors">
                  Member Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-brand-green-400 transition-colors text-amber-400 font-semibold">
                  Get Started (Enrollment) →
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Regulatory Review */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Legal & Policies</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-brand-green-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-green-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-brand-green-400 transition-colors">
                  Refund & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-brand-green-400 transition-colors">
                  Cookie Policy
                </Link>
              </li>

            </ul>
          </div>

        </div>

        {/* Legal Disclaimer & Copyright with authentic archived text */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <p>
              Copyright © 2023–{new Date().getFullYear()} Agent Radius. By Adhoox. All Rights Reserved. US Real Estate Referral Network.
            </p>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Las Vegas, NV 89102</span>
            <span>•</span>
            <span>Nationwide US Coverage</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
