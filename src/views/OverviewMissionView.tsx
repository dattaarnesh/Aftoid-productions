import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  MessageSquare,
  Phone,
  Mail,
  Copy,
  Check,
  Eye,
  Terminal,
  ExternalLink,
  Laptop,
  CheckCircle,
  Globe,
  Rocket,
  Wand2,
  CreditCard,
  User,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

interface OverviewMissionViewProps {
  onEnterWizard?: () => void;
  onExploreVault?: () => void;
  onExplorePlatforms?: () => void;
}

export const OverviewMissionView: React.FC<OverviewMissionViewProps> = ({
  onEnterWizard,
  onExploreVault,
  onExplorePlatforms,
}) => {
  const [copiedContact, setCopiedContact] = useState<string | null>(null);
  const [activeModuleTab, setActiveModuleTab] = useState<'header' | 'wizard' | 'upi' | 'canvas'>('header');

  const handleCopy = (text: string, label: string) => {
    audioEngine.playHoverClick();
    navigator.clipboard.writeText(text);
    setCopiedContact(label);
    setTimeout(() => setCopiedContact(null), 2000);
  };

  const imagesList = {
    heroAi: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    cafe: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    fineDining: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    fintech: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
    watch: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    crypto: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    car: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
    codeStudio: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  };

  const modulePrompts = {
    header: {
      title: 'Navigation Header Module Prompt',
      words: '185 words',
      promptCode: `<module_header>
Design a 3-Zone top navigation bar in React with Tailwind CSS.
Zone 1: Brand title 'PromptX AI' set in bold golden text (#f59e0b) alongside a 3D metallic gold PX emblem.
Zone 2: 5 single-line navigation links (Overview, Projects, Explore Prompts, Reviews, Platforms) with hover underline transitions.
Zone 3: Primary action button 'Log In / Access System' with sapphire blue fill (#2563eb) and gold glow border.
Include responsive mobile hamburger drawer toggle and dual glowing cyan/amber top border lines.
</module_header>`,
    },
    wizard: {
      title: '20-Question Setup Wizard Module Prompt',
      words: '210 words',
      promptCode: `<module_wizard>
Construct a 20-Question step-by-step interactive project questionnaire.
Collect: App name, core mission, background dark theme, accent glow colors, button border radius, producer contact details (Phone, WhatsApp), free tier rules (time limit, message limit), pricing plans (Pro 1 Wk, Premium 1 Mo, Hacker 1 Yr, Supreme Lifetime ₹15,000), and target deployment platform.
Render real-time progress bar, instant validation, audio feedback, and 1-click prompt master compilation.
</module_wizard>`,
    },
    upi: {
      title: 'UPI Payment & Checkout Gateway Module Prompt',
      words: '190 words',
      promptCode: `<module_upi>
Build a direct UPI Payment Modal supporting PhonePe, Google Pay, PayTM, and BHIM UPI.
Display QR Code auto-generator for VPA 9831272230@ybl, amount payable based on selected tier (Pro ₹499, Premium ₹1,499, Hacker ₹4,999, Supreme ₹15,000).
Include 12-digit UTR transaction reference input field, payment screenshot upload trigger, and instant admin verification callback hook.
</module_upi>`,
    },
    canvas: {
      title: '3D WebGL Canvas & Sound Engine Module Prompt',
      words: '220 words',
      promptCode: `<module_canvas>
Implement an interactive background HTML5 particle mesh canvas.
Spawn 150 geometric particles (dots, rings, diamonds) that repulse smoothly away from user cursor position.
Draw connecting vector line network when particles are within 80px distance.
Integrate Web Audio API sound synthesizer producing tactical futuristic click audio, sweep frequencies, and sub-bass execution chimes.
</module_canvas>`,
    },
  };

  return (
    <div className="min-h-screen bg-[#02050e] text-slate-100 pt-20 pb-32 px-3 sm:px-6 lg:px-12 font-sans relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* HERO SECTION WITH CURATED WEB DEVELOPMENT IMAGE */}
        <div className="relative rounded-3xl bg-[#070d1e] border border-amber-500/40 p-6 sm:p-10 shadow-[0_0_60px_rgba(245,158,11,0.2)] overflow-hidden">
          
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none hidden md:block">
            <img src={imagesList.heroAi} alt="AI Engineering" className="w-full h-full object-cover rounded-r-3xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070d1e] via-[#070d1e]/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-mono font-bold">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>PROMPTX AI • SYSTEM OVERVIEW & ARCHITECTURE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              PromptX AI: Your Personal AI Prompt Engineer
            </h1>

            <p className="text-xs sm:text-base text-slate-300 font-normal leading-relaxed">
              PromptX AI is the premier platform designed specifically for software engineers, creators, and entrepreneurs to generate ultra-precise, master-level web prompts that build production-ready frontends and backends effortlessly.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {onEnterWizard && (
                <button
                  onClick={() => {
                    audioEngine.playCommandSweep();
                    onEnterWizard();
                  }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:brightness-110 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(37,99,235,0.5)] transition-all cursor-pointer flex items-center space-x-2"
                >
                  <Wand2 className="w-4 h-4" />
                  <span>Launch 20-Q Prompt Wizard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {onExplorePlatforms && (
                <button
                  onClick={() => {
                    audioEngine.playHoverClick();
                    onExplorePlatforms();
                  }}
                  className="px-5 py-3 rounded-full bg-[#0a1329] hover:bg-[#101b38] border border-cyan-500/40 text-cyan-300 font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center space-x-2"
                >
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>Explore AI Web Dev Platforms</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 1: MAIN FEATURES OF THE APP */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-black text-amber-400 uppercase tracking-widest block">
              SYSTEM CAPABILITIES & TOOLS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Main Features of PromptX AI
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto font-normal">
              Everything you need to orchestrate web applications from scratch without burning through credits on faulty trials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature Card 1 */}
            <div className="p-6 rounded-3xl bg-[#060b18] border border-white/10 hover:border-amber-400/50 transition-all space-y-4 shadow-lg group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 font-black text-xl">
                1
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                20-Question Guided Setup Wizard
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Interactively captures app mission, visual dark themes, button radius math, free tier usage rules, pricing plans, and producer contact details to assemble custom prompts.
              </p>
              <img src={imagesList.codeStudio} alt="Wizard" className="w-full h-36 object-cover rounded-xl border border-white/10" />
            </div>

            {/* Feature Card 2 */}
            <div className="p-6 rounded-3xl bg-[#060b18] border border-white/10 hover:border-cyan-400/50 transition-all space-y-4 shadow-lg group">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 font-black text-xl">
                2
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors">
                150+ Word Master Prompt Specification
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Produces ultra-detailed prompt code specifying identity, colors, component structures, responsive layouts, UPI payment routing, and state machine rules.
              </p>
              <div className="p-3 rounded-xl bg-[#030611] border border-white/10 text-[10px] font-mono text-cyan-300">
                &lt;identity&gt; Master prompt architecture generated with zero missing parameters &lt;/identity&gt;
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="p-6 rounded-3xl bg-[#060b18] border border-white/10 hover:border-blue-400/50 transition-all space-y-4 shadow-lg group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400 font-black text-xl">
                3
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-blue-300 transition-colors">
                AI Web Dev Platform Matrix
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Comprehensive guide analyzing Google AI Studio, Bolt.new, v0.dev, Lovable, Cursor, Emergent, and MongoDB with free credit details and deployment tips.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-1 rounded bg-blue-950 text-blue-300 text-[10px] font-mono">AI Studio</span>
                <span className="px-2 py-1 rounded bg-amber-950 text-amber-300 text-[10px] font-mono">Bolt.new</span>
                <span className="px-2 py-1 rounded bg-cyan-950 text-cyan-300 text-[10px] font-mono">v0.dev</span>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="p-6 rounded-3xl bg-[#060b18] border border-white/10 hover:border-emerald-400/50 transition-all space-y-4 shadow-lg group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-black text-xl">
                4
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-emerald-300 transition-colors">
                Prompt Blueprint Vault & Storage
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Save your generated blueprints to your personal account vault, edit them on the fly, export code snippets, and load them into new project wizards.
              </p>
              <div className="p-2.5 rounded-xl bg-[#040814] border border-white/10 text-[11px] text-emerald-400 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Instant Cloud Blueprint Saving</span>
              </div>
            </div>

            {/* Feature Card 5 */}
            <div className="p-6 rounded-3xl bg-[#060b18] border border-white/10 hover:border-yellow-400/50 transition-all space-y-4 shadow-lg group">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 border border-yellow-400/40 flex items-center justify-center text-yellow-400 font-black text-xl">
                5
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-yellow-300 transition-colors">
                Direct UPI Payment Gateway Integration
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Integrated payment portal supporting GPay, PhonePe, PayTM & BHIM UPI to VPA 9831272230@ybl with automatic UTR reference verification.
              </p>
              <div className="p-2.5 rounded-xl bg-[#050916] border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
                UPI VPA: 9831272230@ybl
              </div>
            </div>

            {/* Feature Card 6 */}
            <div className="p-6 rounded-3xl bg-[#060b18] border border-white/10 hover:border-purple-400/50 transition-all space-y-4 shadow-lg group">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-400 font-black text-xl">
                6
              </div>
              <h3 className="text-lg font-black text-white group-hover:text-purple-300 transition-colors">
                Executive Admin Control Center
              </h3>
              <p className="text-xs text-slate-300 font-normal leading-relaxed">
                Dedicated admin portal for Producer Arnesh Datta to manage users, grant sub-node plan tiers (Pro, Premium, Hacker, Supreme), and review logs.
              </p>
              <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold">
                Admin: dattaarnesh@gmail.com
              </div>
            </div>

          </div>
        </div>

        {/* SECTION 2: PROMPTS AS THE FUNDAMENTAL ALGORITHM FOR WEB DEVELOPMENT */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#080f26] via-[#040816] to-[#02050e] border border-cyan-500/40 space-y-6 shadow-[0_0_50px_rgba(6,182,212,0.2)]">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-xs">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>THEORETICAL COMPUTER SCIENCE & AI PARADIGM</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Prompts: The Fundamental Algorithm of Modern Web Development
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed max-w-3xl">
              In traditional software engineering, developers wrote imperatively: line by line, configuring standard compilers, DOM nodes, state managers, and CSS flexbox physics. In the AI era, <strong className="text-amber-300">a structured Prompt is the higher-level compiled specification</strong> that replaces 10,000 lines of manual code with single-turn execution.
            </p>
          </div>

          {/* Theoretical Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            <div className="p-5 rounded-2xl bg-[#030713] border border-white/10 space-y-3">
              <div className="text-xs font-mono font-bold text-rose-400 uppercase">
                Traditional Web Development Paradigm
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-normal">
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-mono">•</span>
                  <span>10,000+ lines of manual TypeScript, React JSX, Tailwind CSS classes.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-mono">•</span>
                  <span>Prone to missing import errors, broken hook dependencies, and styling misalignments.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-400 font-mono">•</span>
                  <span>Hours spent setting up Vite, Express API proxies, state management, and build configs.</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#030713] border border-emerald-500/40 space-y-3 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
              <div className="text-xs font-mono font-bold text-emerald-400 uppercase">
                PromptX AI System Algorithm Paradigm
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-normal">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Structured natural language compiled into complete executable React components.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Defines visual design math, WCAG contrast, UPI payment endpoints, and animations in 1 turn.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Reduces development time from 2 weeks to 60 seconds with 100% code accuracy.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* SECTION 3: SHOWCASE GALLERY WITH DIVERSE WEBSITE CATEGORIES */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-black text-cyan-400 uppercase tracking-widest block">
              VISUAL OUTCOMES & GALLERY
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Diverse Website Outcomes Showcase
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto font-normal">
              High-impact visual outcomes across Cafes, Fine Dining, Wealth Systems, 3D Stores, Trading Terminals, and Hypercar Studios.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Cafe & Bistro */}
            <div className="rounded-2xl bg-[#060b18] border border-white/10 overflow-hidden shadow-xl hover:border-amber-400/50 transition-all group">
              <div className="h-44 relative overflow-hidden">
                <img src={imagesList.cafe} alt="Cafe" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-300 font-mono text-[10px] font-bold border border-amber-500/40">
                  ☕ CAFE & BAKERY
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-black text-white">Aura Cafe & Artisanal Bistro</h3>
                <p className="text-xs text-slate-300 font-normal">
                  Digital roastery menu, 3D coffee bean physics, table reservation modal, and direct UPI checkout.
                </p>
              </div>
            </div>

            {/* Fine Dining */}
            <div className="rounded-2xl bg-[#060b18] border border-white/10 overflow-hidden shadow-xl hover:border-rose-400/50 transition-all group">
              <div className="h-44 relative overflow-hidden">
                <img src={imagesList.fineDining} alt="Fine Dining" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-rose-300 font-mono text-[10px] font-bold border border-rose-500/40">
                  🍷 FINE DINING
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-black text-white">Lucent Prime Steakhouse</h3>
                <p className="text-xs text-slate-300 font-normal">
                  Multi-course tasting menu, sommelier wine pairings, VIP chef table reservation, and ambient music.
                </p>
              </div>
            </div>

            {/* Fintech Wealth */}
            <div className="rounded-2xl bg-[#060b18] border border-white/10 overflow-hidden shadow-xl hover:border-amber-400/50 transition-all group">
              <div className="h-44 relative overflow-hidden">
                <img src={imagesList.fintech} alt="Fintech" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-300 font-mono text-[10px] font-bold border border-amber-500/40">
                  🟢 FINTECH & WEALTH
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-black text-white">FinoCat AI Wealth System</h3>
                <p className="text-xs text-slate-300 font-normal">
                  OLED void theme, 3D metallic gold panther emblem, live market radar, and 20-question setup wizard.
                </p>
              </div>
            </div>

            {/* 3D Watch Store */}
            <div className="rounded-2xl bg-[#060b18] border border-white/10 overflow-hidden shadow-xl hover:border-cyan-400/50 transition-all group">
              <div className="h-44 relative overflow-hidden">
                <img src={imagesList.watch} alt="3D Watch" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/40">
                  ⌚ 3D LUXURY WATCH
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-black text-white">ChronoLuxe 3D Watch Boutique</h3>
                <p className="text-xs text-slate-300 font-normal">
                  360-degree WebGL watch model canvas, gear sound SFX, gold bezel cards, and instant UPI payment.
                </p>
              </div>
            </div>

            {/* Crypto Terminal */}
            <div className="rounded-2xl bg-[#060b18] border border-white/10 overflow-hidden shadow-xl hover:border-blue-400/50 transition-all group">
              <div className="h-44 relative overflow-hidden">
                <img src={imagesList.crypto} alt="Crypto" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-blue-300 font-mono text-[10px] font-bold border border-blue-500/40">
                  ⚡ QUANTUM TRADING
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-black text-white">Apex Quantum Crypto Terminal</h3>
                <p className="text-xs text-slate-300 font-normal">
                  High density tabular orderbook ladder, live depth charts, WebSockets, and sub-bass audio chimes.
                </p>
              </div>
            </div>

            {/* Electric Hypercar */}
            <div className="rounded-2xl bg-[#060b18] border border-white/10 overflow-hidden shadow-xl hover:border-emerald-400/50 transition-all group">
              <div className="h-44 relative overflow-hidden">
                <img src={imagesList.car} alt="Hypercar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/40">
                  🏎️ AUTOMOTIVE STUDIO
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-base font-black text-white">Velocita Motors Studio</h3>
                <p className="text-xs text-slate-300 font-normal">
                  3D color configurator, active aero toggles, engine sound simulator, and showroom test drive booking.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* SECTION 4: SHOWCASE MODULE PROMPTS & OUTCOMES */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#070e24] border border-blue-500/40 space-y-6 shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest block">
              COMPONENT MODULE LIBRARIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Interactive Module Prompts & Live Rendered Outcomes
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Inspect modular prompt building blocks and test their live rendered UI outcomes instantly.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
            {[
              { id: 'header', label: '1. Navigation Header Module' },
              { id: 'wizard', label: '2. 20-Q Setup Wizard Module' },
              { id: 'upi', label: '3. UPI Payment Gateway Module' },
              { id: 'canvas', label: '4. WebGL Particle Canvas Module' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  audioEngine.playHoverClick();
                  setActiveModuleTab(tab.id as any);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeModuleTab === tab.id
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                    : 'bg-[#040814] text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Selected Module Display */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-300 font-bold">{modulePrompts[activeModuleTab].title}</span>
              <span className="text-cyan-400">{modulePrompts[activeModuleTab].words}</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#030611] border border-white/10 text-xs font-mono text-slate-200 overflow-x-auto">
              <pre>{modulePrompts[activeModuleTab].promptCode}</pre>
            </div>
          </div>
        </div>

        {/* SECTION 5: PRODUCER & DEVELOPER EXECUTIVE DETAILS */}
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-[#091126] via-[#0d1633] to-[#080d1e] border-2 border-amber-500/60 shadow-[0_0_60px_rgba(245,158,11,0.25)] relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 shrink-0 flex items-center justify-center">
                  <img src="/promptx_logo.png" alt="Arnesh Datta Logo" className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest block">
                    EXECUTIVE PRODUCER & ARCHITECT
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    Arnesh Datta
                  </h3>
                  <p className="text-xs text-amber-300 font-bold mt-0.5">
                    Lead AI Prompt Engineer & Software Producer
                  </p>
                </div>
              </div>

              <div className="px-3.5 py-1.5 rounded-full bg-emerald-950 border border-emerald-500/50 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>OFFICIAL VERIFIED PRODUCER</span>
              </div>
            </div>

            {/* Producer Contact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Phone */}
              <div className="p-4 rounded-2xl bg-[#040814] border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Phone Number</span>
                </div>
                <div className="flex items-center justify-between text-sm font-black text-white font-mono">
                  <span>9330959334</span>
                  <button
                    onClick={() => handleCopy('9330959334', 'phone')}
                    className="p-1 rounded hover:bg-white/10 text-cyan-400 cursor-pointer"
                  >
                    {copiedContact === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="p-4 rounded-2xl bg-[#040814] border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Number</span>
                </div>
                <div className="flex items-center justify-between text-sm font-black text-white font-mono">
                  <span>9748381518</span>
                  <button
                    onClick={() => handleCopy('9748381518', 'whatsapp')}
                    className="p-1 rounded hover:bg-white/10 text-emerald-400 cursor-pointer"
                  >
                    {copiedContact === 'whatsapp' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-[#040814] border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span>Email Address</span>
                </div>
                <div className="flex items-center justify-between text-xs font-black text-white font-mono truncate">
                  <span className="truncate">dattaarnesh@gmail.com</span>
                  <button
                    onClick={() => handleCopy('dattaarnesh@gmail.com', 'email')}
                    className="p-1 rounded hover:bg-white/10 text-amber-400 cursor-pointer shrink-0"
                  >
                    {copiedContact === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* UPI VPA */}
              <div className="p-4 rounded-2xl bg-[#040814] border border-amber-500/40 space-y-1">
                <div className="flex items-center space-x-2 text-xs text-amber-400 font-mono">
                  <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                  <span>Official UPI VPA</span>
                </div>
                <div className="flex items-center justify-between text-xs font-black text-amber-300 font-mono truncate">
                  <span className="truncate">9831272230@ybl</span>
                  <button
                    onClick={() => handleCopy('9831272230@ybl', 'upi')}
                    className="p-1 rounded hover:bg-white/10 text-amber-400 cursor-pointer shrink-0"
                  >
                    {copiedContact === 'upi' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Sub-Node Access Plan Rates */}
            <div className="p-4 rounded-2xl bg-[#030611] border border-white/10 text-center space-y-2">
              <span className="text-xs font-mono font-bold text-slate-300">
                Official Access Tiers: Pro (1 Wk) • Premium (1 Mo) • Hacker (1 Yr) • Supreme Lifetime (₹15,000)
              </span>
              <p className="text-[11px] text-slate-400 font-normal">
                For custom enterpise prompt engine deployment, direct access grants, or business inquiries, contact Producer Arnesh Datta via Phone or WhatsApp.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
