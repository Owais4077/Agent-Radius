'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Compass, 
  Lock, 
  Mail, 
  UserCheck, 
  Headphones, 
  ShieldCheck, 
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  Phone,
  Building2,
  KeyRound
} from 'lucide-react';
import { UserRole } from '@/lib/types';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('agent.sarah@premierproperties.com');
  const [password, setPassword] = useState('demoSecure123');
  const [role, setRole] = useState<UserRole>('REALTOR');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (role === 'REALTOR' || role === 'TEAM_MANAGER' || role === 'BROKERAGE_ADMIN') {
        router.push('/portal/realtor');
      } else if (role === 'ISA') {
        router.push('/portal/isa');
      } else if (role === 'SUPER_ADMIN') {
        router.push('/portal/admin');
      }
    }, 450);
  };

  const handleQuickRole = (selectedRole: UserRole, demoEmail: string) => {
    setRole(selectedRole);
    setEmail(demoEmail);
    setPassword('demoSecure123');
  };

  return (
    <div className="bg-[#0B1728] min-h-screen py-12 sm:py-20 flex flex-col justify-center relative overflow-hidden text-slate-100">
      
      {/* Architectural subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-xl mx-auto px-4 w-full relative z-10">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
            <div className="w-12 h-12 rounded-2xl bg-[#0F2038] border border-[#1E3A5F] text-white flex items-center justify-center shadow-lg group-hover:border-[#156B5D] transition-colors">
              <Compass className="w-7 h-7 text-[#E7A84B] transform group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-black tracking-tight text-white">
              <span>Agent</span>
              <span className="text-[#4DAEA4]">Radius</span>
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Member & Operator Sign In
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-sm mx-auto">
            Access your assigned verified leads, live call queues, and referral ledger.
          </p>
        </div>

        {/* Demo Fast-Switch Bar with polished pill buttons */}
        <div className="bg-[#0F2038] rounded-2xl p-5 border border-[#1E3A5F] shadow-xl mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E7A84B]" />
              One-Click Interactive Demo Profiles
            </span>
            <span className="text-[10px] text-[#83CAC0] font-bold bg-[#152945] border border-[#2A5382] px-2.5 py-0.5 rounded-full">
              Click to Auto-Fill
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleQuickRole('REALTOR', 'agent.sarah@premierproperties.com')}
              className={`p-3 rounded-xl text-left border transition-all ${
                role === 'REALTOR'
                  ? 'border-[#2A9188] bg-[#156B5D]/30 text-white shadow-md ring-1 ring-[#2A9188]'
                  : 'border-[#1E3A5F] bg-[#0B1728] hover:bg-[#152945] text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <UserCheck className={`w-4 h-4 ${role === 'REALTOR' ? 'text-[#4DAEA4]' : 'text-slate-400'}`} />
                <span className="text-xs font-bold">Realtor</span>
              </div>
              <p className="text-[11px] text-slate-300 truncate">Sarah (Solo Agent)</p>
            </button>

            <button
              type="button"
              onClick={() => handleQuickRole('ISA', 'isa.marcus@agentradius.com')}
              className={`p-3 rounded-xl text-left border transition-all ${
                role === 'ISA'
                  ? 'border-[#4372A3] bg-[#2A5382]/30 text-white shadow-md ring-1 ring-[#4372A3]'
                  : 'border-[#1E3A5F] bg-[#0B1728] hover:bg-[#152945] text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Headphones className={`w-4 h-4 ${role === 'ISA' ? 'text-[#6A94C0]' : 'text-slate-400'}`} />
                <span className="text-xs font-bold">ISA Desk</span>
              </div>
              <p className="text-[11px] text-slate-300 truncate">Marcus (Caller)</p>
            </button>

            <button
              type="button"
              onClick={() => handleQuickRole('SUPER_ADMIN', 'admin@agentradius.com')}
              className={`p-3 rounded-xl text-left border transition-all ${
                role === 'SUPER_ADMIN'
                  ? 'border-[#DDA03D] bg-[#7F5016]/30 text-white shadow-md ring-1 ring-[#DDA03D]'
                  : 'border-[#1E3A5F] bg-[#0B1728] hover:bg-[#152945] text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className={`w-4 h-4 ${role === 'SUPER_ADMIN' ? 'text-[#ECC37E]' : 'text-slate-400'}`} />
                <span className="text-xs font-bold">Admin</span>
              </div>
              <p className="text-[11px] text-slate-300 truncate">Operations</p>
            </button>
          </div>
        </div>

        {/* Login Form Box - High Contrast Light Surface */}
        <div className="bg-white rounded-2xl p-7 sm:p-9 text-[#0F172A] shadow-2xl border border-slate-200">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Account Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#156B5D] font-medium text-slate-900 bg-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => alert('Password reset link sent to demo account inbox.')}
                  className="text-xs text-[#156B5D] font-semibold hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#156B5D] font-mono text-slate-900 bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Target Workspace
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#156B5D] bg-slate-50 font-medium text-slate-900"
              >
                <option value="REALTOR">Realtor Workspace (Lead Pipeline, Live Calls & Referral Ledger)</option>
                <option value="ISA">Inside Sales Agent Desk (Live Dialing, Screening & Call Handoff)</option>
                <option value="SUPER_ADMIN">Operations & Platform Admin (Territories, Pricing & Audit)</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0B1728] hover:bg-[#0F2038] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-950/20 transform hover:-translate-y-0.5"
              >
                {loading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>Enter Workspace</span>
                    <ArrowRight className="w-4 h-4 text-[#E7A84B]" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>New agent or brokerage?</span>
            <Link href="/register" className="font-bold text-[#156B5D] hover:underline flex items-center gap-1">
              <span>Apply for Territory Access</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Security badges */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#4DAEA4]" />
            256-Bit SSL Encrypted
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#4DAEA4]" />
            RESPA & TCPA Compliant
          </span>
        </div>

      </div>
    </div>
  );
}
