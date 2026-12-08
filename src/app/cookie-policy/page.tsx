'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, Cookie } from 'lucide-react';

export default function CookiePolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Attorney Review Disclaimer Banner */}
        <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Draft Legal Document for US Legal Counsel Review</p>
            <p className="mt-0.5 leading-relaxed text-amber-800">
              This Cookie Policy discloses the use of essential and analytics tracking technologies across Agent Radius domains and advertising landing pages.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8 text-slate-700 text-sm leading-relaxed">
          
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600">Draft Document v2026.1</span>
            <h1 className="text-3xl font-extrabold text-brand-navy-900 mt-1">Cookie & Tracking Policy</h1>
            <p className="text-xs text-slate-400 mt-1">Last Updated: May 18, 2026</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">1. What Are Cookies</h2>
            <p>
              Cookies and similar tracking technologies (such as pixels, local storage, and tags) are small data files placed on your device when you visit our website or public landing pages. They allow us to recognize returning users, preserve portal login sessions, and optimize advertising campaign efficiency.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">2. Categories of Cookies We Use</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-brand-navy-900 text-xs uppercase tracking-wider mb-1">Strictly Necessary Cookies</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Required for core platform navigation, secure login authentication to the Realtor, ISA, and Admin portals, and form submission security (CSRF protection).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-brand-navy-900 text-xs uppercase tracking-wider mb-1">Performance & Analytics</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Help us understand how visitors navigate the platform, measure page load speeds, and identify technical bottlenecks to enhance user experience.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-brand-navy-900 text-xs uppercase tracking-wider mb-1">Advertising & Attribution Pixels</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Deployed on consumer inquiry pages (Google Tag Manager, Meta Pixel) to track advertising campaign conversion efficiency and verify acquisition sources.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-brand-navy-900">3. Managing Your Preferences</h2>
            <p>
              Most web browsers permit you to manage cookie settings through browser preference menus. Disabling essential cookies may impact your ability to authenticate into the Realtor, ISA, or Admin portal dashboards.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-200 text-xs text-slate-400">
            For cookie policy inquiries, contact: <span className="font-medium text-slate-600">privacy@agentradius.com</span>
          </div>

        </div>

      </div>
    </div>
  );
}
