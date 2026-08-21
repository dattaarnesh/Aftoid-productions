import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Zap,
  Crown,
  ShieldCheck,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

export const SubNodePricingView: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'premium' | 'hacker' | 'supreme'>('premium');
  const [userContact, setUserContact] = useState('');
  const [paymentRef, setPaymentRef] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const paymentNumber = '9831272230';

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(paymentNumber);
    setCopiedAddress(true);
    audioEngine.playHoverClick();
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const handleSubmitVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (userContact.trim()) {
      audioEngine.playCommandSweep();
      setSubmitted(true);
    }
  };

  return (
    <div className="relative min-h-screen bg-mesh-gold cyber-grid-gold pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto space-y-6 font-bold">
      
      {/* Outer Card Container */}
      <div className="glass-gold-card rounded-3xl p-5 sm:p-8 space-y-6 shadow-[0_30px_70px_rgba(0,0,0,0.9)] border border-white/10">
        
        {/* Header */}
        <div className="text-center space-y-2 pb-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 font-mono text-xs font-black shadow-md">
            <Crown className="w-4 h-4 text-cyan-400" />
            <span>PROMPTX TIER ACCESS PASS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-100">
            Select Your VIP Membership Tier
          </h2>
          <p className="text-xs text-slate-300 font-bold">
            Unlock unlimited PromptX high quality prompt compilations & priority execution
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          {/* PRO (1 WEEK) */}
          <div
            onClick={() => {
              setSelectedPlan('pro');
              audioEngine.playHoverClick();
            }}
            className={`p-4 rounded-2xl transition-all cursor-pointer relative shadow-md border ${
              selectedPlan === 'pro'
                ? 'bg-[#0a1124] border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                : 'bg-[#080c16] border-white/10 text-slate-300 hover:border-white/30'
            }`}
          >
            <div className="text-xs font-black text-cyan-400 tracking-wider uppercase font-mono">
              PRO ACCESS (1 WEEK)
            </div>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-2xl font-black text-white">₹199</span>
              <span className="text-[10px] text-slate-400 font-bold">/ week</span>
            </div>
            <div className="mt-2.5 space-y-1 text-xs text-slate-300 font-medium">
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                <span>7 Days Unlimited Prompts</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                <span>Standard Terminal Engine</span>
              </div>
            </div>
          </div>

          {/* PREMIUM (1 MONTH) */}
          <div
            onClick={() => {
              setSelectedPlan('premium');
              audioEngine.playHoverClick();
            }}
            className={`p-4 rounded-2xl transition-all cursor-pointer relative shadow-lg border ${
              selectedPlan === 'premium'
                ? 'bg-blue-950/80 border-cyan-400 text-white shadow-[0_0_25px_rgba(56,189,248,0.4)]'
                : 'bg-[#080c16] border-white/10 text-slate-300 hover:border-white/30'
            }`}
          >
            <div className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-black text-[9px] uppercase tracking-wider shadow">
              POPULAR
            </div>

            <div className="text-xs font-black text-amber-300 tracking-wider uppercase font-mono">
              PREMIUM ACCESS (1 MONTH)
            </div>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-2xl font-black text-white">₹499</span>
              <span className="text-[10px] text-slate-400 font-bold">/ month</span>
            </div>
            <div className="mt-2.5 space-y-1 text-xs text-slate-300 font-medium">
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                <span>30 Days Unlimited Blueprints</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                <span>Priority Prompt Processing</span>
              </div>
            </div>
          </div>

          {/* HACKER (1 YEAR) */}
          <div
            onClick={() => {
              setSelectedPlan('hacker');
              audioEngine.playHoverClick();
            }}
            className={`p-4 rounded-2xl transition-all cursor-pointer relative shadow-md border ${
              selectedPlan === 'hacker'
                ? 'bg-[#0a1124] border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                : 'bg-[#080c16] border-white/10 text-slate-300 hover:border-white/30'
            }`}
          >
            <div className="text-xs font-black text-purple-400 tracking-wider uppercase font-mono">
              HACKER TIER (1 YEAR)
            </div>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-2xl font-black text-white">₹2,999</span>
              <span className="text-[10px] text-emerald-400 font-bold">Save 50%</span>
            </div>
            <div className="mt-2.5 space-y-1 text-xs text-slate-300 font-medium">
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-purple-400" />
                <span>365 Days Full Unlimited Pass</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-purple-400" />
                <span>Terminal Priority Queue</span>
              </div>
            </div>
          </div>

          {/* SUPREME (LIFETIME ₹15,000) */}
          <div
            onClick={() => {
              setSelectedPlan('supreme');
              audioEngine.playHoverClick();
            }}
            className={`p-4 rounded-2xl transition-all cursor-pointer relative shadow-xl border ${
              selectedPlan === 'supreme'
                ? 'bg-gradient-to-tr from-amber-950 via-blue-950 to-slate-900 border-amber-400 text-amber-200 shadow-[0_0_30px_rgba(245,158,11,0.4)]'
                : 'bg-[#080c16] border-white/10 text-slate-300 hover:border-white/30'
            }`}
          >
            <div className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] uppercase tracking-wider shadow">
              LIFETIME PASS
            </div>

            <div className="text-xs font-black text-amber-300 tracking-wider uppercase font-mono flex items-center space-x-1">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              <span>SUPREME LIFETIME</span>
            </div>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-2xl font-black text-white">₹15,000</span>
              <span className="text-[10px] text-amber-300 font-bold">1-Time Payment</span>
            </div>
            <div className="mt-2.5 space-y-1 text-xs text-slate-300 font-medium">
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-amber-400" />
                <span>Forever Unlimited Access</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-amber-400" />
                <span>VIP Priority Admin Status</span>
              </div>
            </div>
          </div>
        </div>

        {/* UPI / PhonePe Payment Box */}
        <div className="bg-[#050812] border border-blue-500/30 p-5 rounded-2xl space-y-4 font-bold shadow-inner">
          <div className="text-center space-y-1">
            <div className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black">
              PHONEPE / GPAY / UPI NUMBER
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white tracking-wider font-mono">
              {paymentNumber}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleCopyNumber}
              className="px-4 py-2.5 rounded-xl bg-[#091126] border border-white/10 text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
            >
              {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{copiedAddress ? 'Copied' : 'Copy Number'}</span>
            </button>

            <a
              href={`upi://pay?pa=${paymentNumber}&pn=PromptX`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center justify-center space-x-2 transition-all shadow-md cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Pay in UPI App</span>
            </a>
          </div>

          {/* Verification Form */}
          <form onSubmit={handleSubmitVerification} className="space-y-3 pt-3 border-t border-white/10">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200 block">
                Your Phone Number (for verification)
              </label>
              <input
                type="text"
                required
                value={userContact}
                onChange={(e) => setUserContact(e.target.value)}
                placeholder="+91 98312 72230"
                className="w-full px-3.5 py-2 rounded-xl bg-[#0a0f1d] border border-white/10 text-slate-100 text-xs focus:ring-2 focus:ring-cyan-400 focus:outline-none font-mono font-bold shadow-inner"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200 block">
                Payment UTR / Reference ID
              </label>
              <input
                type="text"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
                placeholder="e.g. 421900123456 or PhonePe Ref"
                className="w-full px-3.5 py-2 rounded-xl bg-[#0a0f1d] border border-white/10 text-slate-100 text-xs focus:ring-2 focus:ring-cyan-400 focus:outline-none font-mono font-bold shadow-inner"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_20px_rgba(37,99,235,0.4)] mt-2"
            >
              {submitted ? 'Verification Request Sent ✓' : 'Submit Access Verification'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
