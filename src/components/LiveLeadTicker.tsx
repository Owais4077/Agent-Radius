'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldCheck, PhoneCall, Sparkles, MapPin } from 'lucide-react';

interface VerifiedLeadNotification {
  id: string;
  type: 'SELLER' | 'BUYER';
  city: string;
  state: string;
  amount: string;
  detail: string;
  timeAgo: string;
  status: 'TRANSFERRED' | 'QUALIFIED' | 'UNDER_CONTRACT';
}

const LIVE_LEADS: VerifiedLeadNotification[] = [
  {
    id: 'lead-1',
    type: 'SELLER',
    city: 'Austin',
    state: 'TX',
    amount: '$840,000',
    detail: 'Single Family • Motivated Downsizer • Listing in 30 Days',
    timeAgo: 'Just now',
    status: 'TRANSFERRED'
  },
  {
    id: 'lead-2',
    type: 'BUYER',
    city: 'Miami',
    state: 'FL',
    amount: '$1,250,000',
    detail: 'Pre-Approved Jumbo • Relocating Family • Wants Waterfront',
    timeAgo: '2m ago',
    status: 'QUALIFIED'
  },
  {
    id: 'lead-3',
    type: 'SELLER',
    city: 'Scottsdale',
    state: 'AZ',
    amount: '$920,000',
    detail: 'Modern Villa • Job Transfer • Appraisal Booked',
    timeAgo: '5m ago',
    status: 'TRANSFERRED'
  },
  {
    id: 'lead-4',
    type: 'BUYER',
    city: 'Denver',
    state: 'CO',
    amount: '$680,000',
    detail: 'Cash Buyer • Conventional 20% Down • Fast Close',
    timeAgo: '8m ago',
    status: 'UNDER_CONTRACT'
  },
  {
    id: 'lead-5',
    type: 'SELLER',
    city: 'Charlotte',
    state: 'NC',
    amount: '$560,000',
    detail: 'Suburban Craftsman • Equity Verified • No Broker Yet',
    timeAgo: '11m ago',
    status: 'TRANSFERRED'
  },
  {
    id: 'lead-6',
    type: 'BUYER',
    city: 'Seattle',
    state: 'WA',
    amount: '$1,100,000',
    detail: 'Tech Relocation • Pre-Underwritten • Needs 4 Beds',
    timeAgo: '14m ago',
    status: 'QUALIFIED'
  }
];

export default function LiveLeadTicker() {
  return (
    <div className="w-full bg-[#050B12] border-y border-emerald-900/40 py-2.5 overflow-hidden relative shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        
        {/* Left Live Badge */}
        <div className="flex-shrink-0 flex items-center gap-2 pr-4 sm:pr-6 border-r border-slate-700/60 z-10 bg-[#050B12]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Live Network Activity
          </span>
        </div>

        {/* Marquee Content */}
        <div className="overflow-hidden whitespace-nowrap flex items-center flex-1 ml-4 sm:ml-6 mask-fade">
          <motion.div
            className="flex items-center gap-8"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 35,
                ease: 'linear'
              }
            }}
          >
            {/* Duplicated list for seamless infinite loop */}
            {[...LIVE_LEADS, ...LIVE_LEADS].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="inline-flex items-center gap-3 bg-brand-navy-900/80 hover:bg-brand-navy-800 border border-slate-700/50 rounded-full px-3.5 py-1 text-xs text-slate-200 transition-colors cursor-pointer group"
              >
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black tracking-wide ${
                    item.type === 'SELLER'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {item.type}
                </span>

                <span className="font-bold text-white flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {item.city}, {item.state}
                </span>

                <span className="text-emerald-400 font-semibold">{item.amount}</span>

                <span className="hidden sm:inline text-slate-400 text-[11px]">• {item.detail}</span>

                <span className="text-[10px] text-slate-500 italic">({item.timeAgo})</span>

                {item.status === 'TRANSFERRED' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-[#061D1A]/60 px-2 py-0.5 rounded-full border border-emerald-800/50">
                    <PhoneCall className="w-2.5 h-2.5" /> Live Transferred
                  </span>
                )}
                {item.status === 'QUALIFIED' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-300 bg-[#08202A]/60 px-2 py-0.5 rounded-full border border-cyan-800/50">
                    <ShieldCheck className="w-2.5 h-2.5" /> ISA Verified
                  </span>
                )}
                {item.status === 'UNDER_CONTRACT' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-purple-300 bg-[#1E1035]/60 px-2 py-0.5 rounded-full border border-purple-800/50">
                    <Sparkles className="w-2.5 h-2.5" /> Pending Closing
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  );
}
