'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Compass, 
  Menu, 
  X, 
  ChevronDown, 
  UserCheck, 
  Headphones, 
  ShieldCheck, 
  ArrowRight,
  Phone,
  Flame
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Realtor', href: '/pricing' },
    { name: 'Why Us?', href: '/about' },
    { name: 'How it works', href: '/how-it-works' },
    { name: 'Zip Match Leads', href: '/coverage' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Get in Touch', href: '/contact' },
  ];

  const portals = [
    { name: 'Realtor Portal', desc: 'Assigned leads & pipeline tracker', href: '/portal/realtor', icon: UserCheck, color: 'text-brand-green-600' },
    { name: 'ISA Operations', desc: 'Call queues & qualification desks', href: '/portal/isa', icon: Headphones, color: 'text-blue-600' },
    { name: 'Super Admin', desc: 'Territories, pricing & audit governance', href: '/portal/admin', icon: ShieldCheck, color: 'text-brand-navy-700' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      {/* Top micro banner with authentic archived details */}
      <div className="bg-[#050B12] text-white text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-slate-200">US Real Estate Referral Network • Pre-Screened & Double Verified Leads</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300 text-[11px]">
            <span>Mon–Sat 8AM–7PM CST</span>
            <span className="hidden md:inline">|</span>
            <a href="tel:9492438363" className="hover:text-emerald-400 transition-colors flex items-center gap-1 font-semibold text-white">
              <Phone className="w-3 h-3 text-emerald-400" />
              Radius Support: 949-243-8363
            </a>
            <span className="hidden md:inline">|</span>
            <a href="mailto:support@agentradius.com" className="hover:text-emerald-400 transition-colors text-slate-300">
              support@agentradius.com
            </a>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#08121C] flex items-center justify-center text-white shadow-md group-hover:bg-emerald-600 transition-colors">
              <Compass className="w-6 h-6 text-amber-400 transform group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900">Agent</span>
                <span className="text-xl font-black tracking-tight text-emerald-600">Radius</span>
              </div>
              <span className="text-[10px] tracking-wider uppercase text-slate-600 font-extrabold">Double Verified Leads</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-brand-green-600 font-bold'
                      : 'text-slate-600 hover:text-brand-navy-900'
                  }`}
                >
                  {link.name}
                  {link.badge && (
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-green-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action CTAs & Portal Switcher */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Operational Portals Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setPortalDropdownOpen(!portalDropdownOpen)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                aria-expanded={portalDropdownOpen}
              >
                <span>Demo Portals</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${portalDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {portalDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2"
                  onMouseLeave={() => setPortalDropdownOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Role-Based Platform Portals
                  </div>
                  {portals.map((portal) => {
                    const Icon = portal.icon;
                    return (
                      <Link
                        key={portal.name}
                        href={portal.href}
                        onClick={() => setPortalDropdownOpen(false)}
                        className="flex items-start gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <div className={`p-2 rounded-lg bg-slate-100 mt-0.5 ${portal.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-brand-navy-900">{portal.name}</div>
                          <div className="text-[11px] text-slate-500 leading-tight">{portal.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="p-2 border-t border-slate-100 bg-slate-50/50 mt-1">
                    <Link
                      href="/login"
                      onClick={() => setPortalDropdownOpen(false)}
                      className="block text-center text-xs font-bold text-brand-green-700 hover:text-brand-green-800 py-1"
                    >
                      Sign In with Role Switcher →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/login"
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-brand-navy-900 transition-colors"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-green-600 to-emerald-600 hover:from-brand-green-500 hover:to-emerald-500 shadow-md shadow-emerald-900/20 hover:shadow-lg transition-all"
            >
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span>Get Leads Now</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/register"
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-brand-green-600"
            >
              Get Leads
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-brand-navy-900 hover:bg-slate-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
                Operational Portals
              </div>
              <div className="space-y-1">
                {portals.map((p) => (
                  <Link
                    key={p.name}
                    href={p.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <span>{p.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 text-center text-xs font-bold text-slate-700 bg-slate-100 rounded-xl"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 text-center text-xs font-bold text-white bg-brand-green-600 rounded-xl shadow-md"
              >
                Get Leads Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
