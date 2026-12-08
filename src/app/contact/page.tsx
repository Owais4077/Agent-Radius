'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Phone, 
  Mail, 
  Clock, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  Building2
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    targetZips: '',
    roleType: 'INDIVIDUAL_REALTOR',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please provide your name, email, and phone number.');
      return;
    }

    setLoading(true);

    // Simulate reliable submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-100 text-brand-green-800 text-xs font-bold mb-4">
          <Mail className="w-3.5 h-3.5 text-brand-green-600" />
          <span>Direct Contact Desk</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-navy-900 tracking-tight">
          Speak With Our Territory Team
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          Questions regarding ZIP code availability, team routing setups, or custom brokerage packages? Reach out below.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-brand-navy-900 text-white rounded-2xl p-8 shadow-xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Direct Support & Contact Info</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Our operations team supports licensed real estate agents, team leaders, and brokerages nationwide.
              </p>

              <div className="space-y-4 pt-2 text-xs">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-brand-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Radius Support Phone</p>
                    <a href="tel:9492438363" className="text-emerald-400 font-mono mt-0.5 block hover:underline font-bold">
                      949-243-8363
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brand-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Partner & Support Inquiries</p>
                    <a href="mailto:support@agentradius.com" className="text-slate-300 font-mono mt-0.5 block hover:underline">
                      support@agentradius.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brand-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Operating Hours</p>
                    <p className="text-slate-300 mt-0.5">Mon–Sat (8am–7pm CST)</p>
                    <p className="text-slate-400 text-[11px]">Sunday: Closed</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Office Headquarters</p>
                    <p className="text-slate-300 mt-0.5">2605 South Decatur Blvd</p>
                    <p className="text-slate-400 text-[11px]">Suite 123 Number 455, Las Vegas, NV 89102 USA</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 leading-relaxed flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                <span>All prospect communications comply with federal and state telemarketing regulations.</span>
              </div>
            </div>

            {/* Quick Link Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-brand-navy-900">Are you ready to join now?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                If you already know your target ZIP codes, you can complete the online agent registration in under 3 minutes.
              </p>
              <Link
                href="/register"
                className="inline-block text-xs font-bold text-brand-green-700 hover:text-brand-green-800 underline"
              >
                Proceed to Agent Registration Wizard →
              </Link>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-navy-900">Message Received</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. A territory representative has received your inquiry and will contact you via phone or email during standard support hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        company: '',
                        targetZips: '',
                        roleType: 'INDIVIDUAL_REALTOR',
                        message: ''
                      });
                    }}
                    className="inline-block px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-bold text-brand-navy-900 mb-1">Inquiry & Territory Request</h2>
                  <p className="text-xs text-slate-500 mb-6">Complete the form below and an agent director will reply promptly.</p>

                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. sarah@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(512) 555-0142"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Brokerage / Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Keller Williams / eXp / Compass"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Organization Type
                      </label>
                      <select
                        value={formData.roleType}
                        onChange={(e) => setFormData({ ...formData, roleType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-white"
                      >
                        <option value="INDIVIDUAL_REALTOR">Individual Realtor / Solo Agent</option>
                        <option value="TEAM_LEADER">Real Estate Team Leader</option>
                        <option value="BROKERAGE_ADMIN">Brokerage Principal / Managing Broker</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Desired Target ZIP Codes
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 78701, 78704, 78746"
                        value={formData.targetZips}
                        onChange={(e) => setFormData({ ...formData, targetZips: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Message / Questions
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Please let us know your current production volume, territory questions, or specific requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green-500"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-6 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      {loading ? (
                        <span>Submitting Inquiry...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Consultation Request</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center leading-normal">
                    By submitting this form, you authorize Agent Radius to communicate with you via phone, email, or SMS regarding territory availability. Consent can be revoked at any time.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
