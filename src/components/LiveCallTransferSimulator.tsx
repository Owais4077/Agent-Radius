'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PhoneCall, 
  PhoneIncoming, 
  PhoneForwarded, 
  UserCheck, 
  Headphones, 
  Play, 
  Pause, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Volume2
} from 'lucide-react';

export default function LiveCallTransferSimulator() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    if (callDuration >= 14) {
      setCurrentStep(3);
    } else if (callDuration >= 7) {
      setCurrentStep(2);
    } else {
      setCurrentStep(1);
    }
  }, [callDuration, isPlaying]);

  const toggleSimulation = () => {
    if (!isPlaying && callDuration >= 20) {
      setCallDuration(0);
      setCurrentStep(1);
    }
    setIsPlaying(!isPlaying);
  };

  const resetSimulation = () => {
    setIsPlaying(false);
    setCallDuration(0);
    setCurrentStep(1);
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainder = sec % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-16 px-4">
      <div className="bg-gradient-to-b from-brand-navy-900 to-[#050B12] rounded-3xl border border-slate-700/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-brand-green-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="relative z-10 text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green-500/20 text-brand-green-300 border border-brand-green-500/30 text-xs font-bold mb-3">
            <Headphones className="w-4 h-4 text-brand-green-400" />
            <span>Proprietary Human ISA Voice Protocol</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            The 3-Way Warm Call Transfer Experience
          </h2>
          <p className="text-sm text-slate-300 mt-2">
            See how our native US Inside Sales Agents qualify prospects and hand them off directly to your phone without cold calling.
          </p>
        </div>

        {/* Simulation Interface */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Phone Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            <div className="w-72 sm:w-80 bg-[#050B12] rounded-[40px] border-4 border-slate-700/90 p-5 shadow-2xl relative">
              {/* Phone Speaker & Camera Notch */}
              <div className="w-32 h-4 bg-slate-800 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 mr-2" />
                <div className="w-12 h-1 bg-slate-700 rounded-full" />
              </div>

              {/* Call Status Badge */}
              <div className="text-center space-y-1 mb-6">
                <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  isPlaying 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {isPlaying ? `● LIVE BRIDGE • ${formatSeconds(callDuration)}` : 'SIMULATOR STANDBY'}
                </span>
                <p className="text-lg font-bold text-white pt-1">
                  {currentStep === 1 && 'ISA Calling Prospect...'}
                  {currentStep === 2 && 'Whisper Briefing Agent...'}
                  {currentStep === 3 && '3-Way Conference Connected!'}
                </p>
                <p className="text-xs text-brand-green-400 font-mono">
                  {currentStep === 1 && 'Intake: Robert Davis (Austin, TX)'}
                  {currentStep === 2 && 'Agent: You (Direct Line)'}
                  {currentStep === 3 && 'Robert D. ↔ Sarah (ISA) ↔ You'}
                </p>
              </div>

              {/* Animated Audio Waveform Bar */}
              <div className="h-16 flex items-center justify-center gap-1.5 px-4 mb-6 bg-brand-navy-900/80 rounded-2xl border border-slate-800">
                {[40, 75, 30, 90, 60, 100, 45, 80, 55, 95, 35, 70, 85, 50].map((h, i) => (
                  <motion.div
                    key={i}
                    className={`w-1.5 rounded-full ${
                      isPlaying 
                        ? currentStep === 2 ? 'bg-amber-400' : 'bg-emerald-400'
                        : 'bg-slate-700'
                    }`}
                    animate={isPlaying ? { height: [`${Math.max(15, h * 0.3)}%`, `${h}%`, '20%'] } : { height: '20%' }}
                    transition={{
                      repeat: isPlaying ? Infinity : 0,
                      duration: 0.8 + (i % 3) * 0.2,
                      ease: 'easeInOut'
                    }}
                  />
                ))}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={toggleSimulation}
                  className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform transform active:scale-95 ${
                    isPlaying
                      ? 'bg-amber-500 text-slate-900 hover:bg-amber-400'
                      : 'bg-emerald-500 text-white hover:bg-emerald-400'
                  }`}
                  title={isPlaying ? 'Pause' : 'Play Live Transfer Simulation'}
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </button>

                <button
                  onClick={resetSimulation}
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
                  title="Reset Simulator"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <p className="text-center text-[10px] text-slate-500 mt-4">
                Click Play to start the live transfer sequence
              </p>
            </div>

          </div>

          {/* Right Column: Step-by-Step Interactive Transcript */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Step 1 Item */}
            <div className={`p-4 rounded-2xl border transition-all ${
              currentStep === 1 && isPlaying
                ? 'bg-brand-navy-900 border-emerald-500/60 shadow-lg shadow-emerald-900/40'
                : 'bg-[#050B12]/50 border-slate-800 opacity-80'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    currentStep === 1 && isPlaying ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    1
                  </span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Phase 1: ISA Screens & Verifies Intent
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">0:00 - 0:07</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-8">
                <strong className="text-emerald-400">ISA Sarah:</strong> &ldquo;Hi Robert, thank you for requesting your home valuation on Travis Heights Blvd. I see you&apos;re targeting a sale within 45 days. Are you currently bound by an exclusive agreement with a listing agent?&rdquo;
                <br />
                <strong className="text-slate-400">Homeowner Robert:</strong> &ldquo;No, we are interviewing agents now. We need someone who specializes in 78704.&rdquo;
              </p>
            </div>

            {/* Step 2 Item */}
            <div className={`p-4 rounded-2xl border transition-all ${
              currentStep === 2 && isPlaying
                ? 'bg-brand-navy-900 border-amber-500/60 shadow-lg shadow-amber-900/40'
                : 'bg-[#050B12]/50 border-slate-800 opacity-80'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    currentStep === 2 && isPlaying ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-400'
                  }`}>
                    2
                  </span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Phase 2: Private Whisper Briefing to Realtor
                  </span>
                </div>
                <span className="text-[11px] text-amber-400 font-mono">0:07 - 0:14</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-8">
                <strong className="text-amber-400">ISA Whisper:</strong> &ldquo;Agent Marcus, this is Sarah from Agent Radius. I have Robert Davis on the line. Verified owner of 4812 Travis Heights Blvd. Estimated value $840k. Ready to list in 30-45 days. Merging you in 3 seconds...&rdquo;
              </p>
            </div>

            {/* Step 3 Item */}
            <div className={`p-4 rounded-2xl border transition-all ${
              currentStep === 3 && isPlaying
                ? 'bg-brand-navy-900 border-emerald-400 shadow-lg shadow-emerald-900/40 ring-1 ring-emerald-400'
                : 'bg-[#050B12]/50 border-slate-800 opacity-80'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    currentStep === 3 && isPlaying ? 'bg-emerald-400 text-slate-900' : 'bg-slate-800 text-slate-400'
                  }`}>
                    3
                  </span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Phase 3: Warm 3-Way Introduction & Handoff
                  </span>
                </div>
                <span className="text-[11px] text-emerald-400 font-mono">0:14+</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-8">
                <strong className="text-emerald-400">ISA Sarah:</strong> &ldquo;Robert, thank you for waiting. I have Marcus on the line, our top certified partner for your neighborhood. Marcus, please meet Robert!&rdquo;
                <br />
                <strong className="text-white font-semibold">You:</strong> &ldquo;Hi Robert, great to speak with you! Let&apos;s review recent comparable sales on your street...&rdquo;
              </p>
            </div>

            {/* Bottom Benefit Callout */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                400% Higher Conversion than Form Emails
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                100% TCPA Consent Timestamped
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
