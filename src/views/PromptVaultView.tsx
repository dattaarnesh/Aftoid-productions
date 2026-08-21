import React, { useState } from 'react';
import {
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Copy,
  Check,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { SavedPrompt } from './ForgeWorkspaceView';

interface SavedBlueprint {
  id: string;
  category: string;
  riskTag: string;
  title: string;
  description: string;
  estInvestment: string;
  revenueModel: string;
  executionSteps: string[];
}

interface PromptVaultViewProps {
  savedPrompts?: SavedPrompt[];
  onDeletePrompt?: (id: string) => void;
  onLoadInWorkspace?: (prompt: SavedPrompt) => void;
}

export const PromptVaultView: React.FC<PromptVaultViewProps> = ({
  savedPrompts = [],
  onDeletePrompt,
  onLoadInWorkspace,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>('1');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [blueprints] = useState<SavedBlueprint[]>([
    {
      id: '1',
      category: 'MICRO-SAAS / MOBILE UTILITY',
      riskTag: 'Low Risk',
      title: 'Morse Terminal - Tactile Data Transfer',
      description:
        'A stealth, eye-free communication app that converts text into distinct Morse code vibration patterns. It enables users to receive discreet messages purely through tactile sensations without unlocking or looking at a screen.',
      estInvestment: '$0 - $500 (Software MVP & Store Registration)',
      revenueModel: 'Freemium Subscription & Pro Haptic Pack',
      executionSteps: [
        '1. Compile Web Audio & Haptic Vibration API meta-prompt engine',
        '2. Configure WCAG AA dark mode tactile dashboard with 0ms latency',
        '3. Test background haptic wave loops and export to iOS/Android bundle',
      ],
    },
    {
      id: '2',
      category: 'FINTECH / WEBLOGIC TERMINAL',
      riskTag: 'High Yield',
      title: 'PromptX Trade - Institutional Orderbook HUD',
      description:
        'A high-density financial terminal with real-time WebGL depth chart overlays, spatial 70Hz audio alerts on market drops, and single-click order execution matrices.',
      estInvestment: '$200 - $1,000 (API Feeds & WebGL Hosting)',
      revenueModel: 'Institutional Tier Subscription & API Key Proxy',
      executionSteps: [
        '1. Generate WebGL depth graph & orderbook stream meta-prompt',
        '2. Hook Web Audio API oscillator for 70Hz sub-bass order alerts',
        '3. Deploy to Vercel/Vite runner with encrypted API proxy',
      ],
    },
  ]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    audioEngine.playHoverClick();
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    audioEngine.playHoverClick();
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="relative min-h-screen bg-mesh-gold cyber-grid-gold pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 font-bold">
      
      {/* Top Banner Box */}
      <div className="glass-gold-card rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
        
        {/* Yellow Tag */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 text-amber-300 font-mono text-xs font-black shadow-md">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <span>PROMPTX VAULT & INNOVATION PORTFOLIO</span>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-100 tracking-tight">
            Your Finalized Startup & Prompt Concepts
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-bold">
            Manage your personalized startup ideas and saved high-quality professional machine-readable prompts in one synchronized hub.
          </p>
        </div>
      </div>

      {/* User Compiled Saved Prompts Section */}
      {savedPrompts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-sm font-black text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>My Custom High Quality Prompts ({savedPrompts.length})</span>
          </div>

          <div className="space-y-4">
            {savedPrompts.map((sp) => (
              <div
                key={sp.id}
                className="glass-gold-card rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-black uppercase shadow-md">
                    {sp.framework.toUpperCase()} ENGINE
                  </span>

                  <span className="text-xs font-mono text-slate-300 font-bold">
                    CREATED: {sp.createdAt}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-black text-slate-100">
                    {sp.title}
                  </h3>
                  <p className="text-xs text-amber-300 font-mono font-bold">
                    ESTIMATED TOKENS: ~{sp.tokens}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#03050d] font-mono text-xs text-amber-200/90 font-bold max-h-40 overflow-y-auto shadow-inner">
                  {sp.content}
                </div>

                <div className="flex items-center justify-end space-x-2 pt-1">
                  {onLoadInWorkspace && (
                    <button
                      onClick={() => onLoadInWorkspace(sp)}
                      className="px-3 py-1.5 rounded-xl bg-cyan-950 text-cyan-300 font-bold text-xs flex items-center space-x-1.5 cursor-pointer shadow-md"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                      <span>Open in Terminal</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleCopyText(sp.id, sp.content)}
                    className="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs flex items-center space-x-1.5 cursor-pointer shadow-md hover:bg-yellow-300"
                  >
                    {copiedId === sp.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === sp.id ? 'Copied' : 'Copy Prompt'}</span>
                  </button>

                  {onDeletePrompt && (
                    <button
                      onClick={() => onDeletePrompt(sp.id)}
                      className="p-1.5 rounded-xl bg-rose-950/80 text-rose-300 hover:text-rose-100 cursor-pointer shadow-md"
                      title="Delete Prompt"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Header Counter */}
      <div className="flex items-center space-x-2 text-sm font-black text-amber-300 pt-2">
        <Sparkles className="w-4 h-4 text-amber-400" />
        <span>Curated Earning Blueprints ({blueprints.length})</span>
      </div>

      {/* Blueprints List Cards */}
      <div className="space-y-5">
        {blueprints.map((bp) => (
          <div
            key={bp.id}
            className="glass-gold-card rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
          >
            {/* Top Tag Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-black tracking-wider uppercase shadow-md">
                {bp.category}
              </span>

              <span className="px-3 py-1 rounded-full bg-teal-950 text-teal-300 text-xs font-mono font-black shadow-md">
                {bp.riskTag}
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-black text-slate-100">
                {bp.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-bold">
                {bp.description}
              </p>
            </div>

            {/* Detail Stats Box */}
            <div className="bg-[#040711] p-4 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs shadow-inner">
              <div>
                <span className="text-[10px] font-mono text-slate-300 block uppercase font-extrabold">
                  EST. INVESTMENT
                </span>
                <span className="text-amber-400 font-extrabold font-mono">
                  {bp.estInvestment}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-300 block uppercase font-extrabold">
                  REVENUE MODEL
                </span>
                <span className="text-teal-300 font-extrabold font-mono">
                  {bp.revenueModel}
                </span>
              </div>
            </div>

            {/* Step-by-Step Accordion Toggle Button */}
            <div className="pt-1">
              <button
                onClick={() => toggleExpand(bp.id)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#080d1a] text-slate-200 font-bold text-xs flex items-center justify-between transition-all cursor-pointer shadow-md"
              >
                <span>Step-By-Step Execution Plan</span>
                {expandedId === bp.id ? (
                  <ChevronUp className="w-4 h-4 text-amber-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {/* Collapsible Content */}
              {expandedId === bp.id && (
                <div className="mt-3 p-4 rounded-xl bg-[#03050c] text-xs text-slate-200 space-y-2 font-mono font-bold shadow-inner">
                  {bp.executionSteps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <span className="text-amber-400">•</span>
                      <span>{step}</span>
                    </div>
                  ))}
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => handleCopyText(bp.id, `${bp.title}\n${bp.description}`)}
                      className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-yellow-300 text-slate-950 font-black text-[11px] flex items-center space-x-1.5 cursor-pointer shadow-md"
                    >
                      {copiedId === bp.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === bp.id ? 'Copied' : 'Copy Blueprint'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
