import React, { useState } from 'react';
import {
  Wand2,
  Copy,
  Check,
  Download,
  BookmarkPlus,
  Layers,
  Sparkles,
  Zap,
  Sliders,
  RefreshCw,
  Terminal,
  Eye,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import { MagneticElement } from '../components/MagneticElement';
import { audioEngine } from '../services/audioEngine';

export interface SavedPrompt {
  id: string;
  title: string;
  framework: string;
  aesthetic: string;
  createdAt: string;
  content: string;
  tokens: number;
}

interface ForgeWorkspaceViewProps {
  onSaveToVault: (prompt: SavedPrompt) => void;
  initialPromptIdea?: string;
  user?: { name: string; email: string } | null;
  onOpenLoginModal?: () => void;
}

export const ForgeWorkspaceView: React.FC<ForgeWorkspaceViewProps> = ({
  onSaveToVault,
  initialPromptIdea = '',
  user,
  onOpenLoginModal,
}) => {
  // Input states
  const [intent, setIntent] = useState(
    initialPromptIdea ||
      'Build a futuristic, ultra-responsive web application with interactive 3D model cards, real-time data visualizer, custom Web Audio sound effects, and magnetic kinetic button physics.'
  );
  const [targetFramework, setTargetFramework] = useState('bolt');
  const [aesthetic, setAesthetic] = useState('gold_void');
  const [motionLevel, setMotionLevel] = useState<'subtle' | 'kinetic' | 'extreme'>('extreme');
  const [audioLevel, setAudioLevel] = useState<'mute' | 'subtle' | 'full'>('full');
  const [density, setDensity] = useState<'compact' | 'balanced' | 'matrix'>('matrix');
  const [antiSlop, setAntiSlop] = useState(true);

  // Generation & Output states
  const [isGenerating, setIsGenerating] = useState(false);
  const [useGeminiAi, setUseGeminiAi] = useState(true);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>(() =>
    generateComprehensiveMetaPrompt('bolt', 'gold_void', 'extreme', 'full', 'matrix', intent)
  );
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'prompt' | 'simulator'>('prompt');

  const presets = [
    {
      title: 'Crypto & Forex Terminal',
      text: 'Build an institutional crypto trading terminal with real-time WebGL depth charts, orderbook streams, sub-bass audio alerts on drops, and magnetic trade execution buttons.',
    },
    {
      title: '3D E-Commerce Showcase',
      text: 'Build a luxury 3D product showcase store with interactive 3D model rotation, glassmorphic cart drawer, spatial audio hover clicks, and kinetic particle hero canvas.',
    },
    {
      title: 'Tactical Bio HUD',
      text: 'Design a futuristic military radar surveillance HUD with glowing telemetry rings, live threat mitigation triggers, and laser scan line animation loops.',
    },
    {
      title: 'AI Code & Prompt Studio',
      text: 'Create a modern AI prompt studio workspace with real-time model injectors, token counters, live preview runner, and custom theme presets.',
    },
  ];

  function generateComprehensiveMetaPrompt(
    fw: string,
    aest: string,
    motion: string,
    audio: string,
    den: string,
    userIntent: string
  ): string {
    const fwNames: Record<string, string> = {
      bolt: 'Bolt.new AI Engine',
      lovable: 'Lovable.dev Studio',
      v0: 'v0.dev Component Injector',
      claude: 'Claude Artifacts Sandbox',
      cursor: 'Cursor / Windsurf IDE',
      aistudio: 'Google AI Studio Applet',
    };

    const cleanIntent = userIntent.trim() || 'Build a futuristic, high-performance web application.';

    return `<identity>
# Primary System Directive & Senior Full-Stack Architect Specification
You are operating as the Lead Software Architect on ${fwNames[fw] || 'Vite + React + Tailwind Stack'}.
Your objective is to generate an exhaustive, production-grade master prompt to engineer a complete, 100% bug-free web application with zero missing features, missing imports, or unstyled elements.

## 1. App Vision & Core Concept
- Concept Intent: "${cleanIntent}"
- Value Proposition: Developers type huge paras of prompts daily for improving front-end and faulty backends and lose credits unnecessarily. PromptX provides next-level premium prompts to decorate your front-end and power your backend.
</identity>

<brand_and_visual_identity>
## 2. Branding, Logo, Tagline & Color Palette
- Logo Spec: 3D Metallic Emblem Badge with animated SVG gradient rings and glowing ambient light halo.
- Brand Name: "PromptX AI" in live golden glow gradient (from-amber-200 via-yellow-300 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_4px_30px_rgba(245,158,11,0.8)]).
- Mandatory Tagline: "GENERATE PREMIUM AND PROFESSIONAL PROMPTS" (single-line, cyan-300 text, uppercase, whitespace-nowrap).
- Sub-Tagline: "POWERED BY AFTOID PRODUCTIONS • Producer: Arnesh Datta".
- Primary Void Background: OLED Void Black (#02040a) with cyber-grid subtle overlays.
- Container Surfaces: Translucent dark cards (#080d1a) with glassmorphic backdrop-blur and 1px hairline amber/cyan borders.
- Header Dual Borders: Top AND bottom colorful glowing gradient borders (from-blue-600 via-cyan-400 via-purple-500 via-emerald-400 to-amber-400).
- Typography Scale:
  - Display Headings: Plus Jakarta Sans (font-black, tracking-tight, high-contrast).
  - Data Tables & Code: JetBrains Mono (font-extrabold, tabular numerals).
  - MANDATORY RULE: All labels, body text, and buttons MUST use bold typography (font-bold / font-black). Never use thinned or washed-out light grey text.
</brand_and_visual_identity>

<component_geometry_and_button_specs>
## 3. Buttons, Controls & Form Components
- Button Shapes: Rounded Glow Pills (rounded-full) & Glassmorphic Sharp Cyber Borders.
- Padding Math: Text-button horizontal padding = 2x vertical padding (py-3 px-6 / py-3.5 px-8).
- Hover & Focus States:
  - Interactive hover state: brightens fill, expands subtle shadow drop, applies scale(1.02) transform.
  - Keyboard Focus: Visible focus-visible:ring-2 focus-visible:ring-amber-400 outline-none.
- Control Text Rule: Every label inside a button or tab MUST read on a single line (whitespace-nowrap) with truncation escape hatches to prevent wrapping.
</component_geometry_and_button_specs>

<kinetic_motion_and_animation_engine>
## 4. Comprehensive Motion Physics (Intensity: ${motion.toUpperCase()})
1. Interactive HTML5 Canvas Background: Floating 150-particle node mesh with 150px cursor repulsion and spring-back LERP physics.
2. Magnetic Button Springs: 45px proximity magnetic snapping toward mouse coordinates.
3. Spotlight Cursor Tracker: Radial 180px spotlight orb tracking mouse position with 0.1 LERP smoothing.
4. 3D Card Hover Tilts: 3D perspective rotation on card hover calculation (tiltX, tiltY).
5. Fast Typing Text Box: Automated character typewriter animation for main hero narrative descriptions.
</kinetic_motion_and_animation_engine>

<navigation_and_header_contract>
## 5. Header Navigation Bar & Menu System
- Header Layout Zones:
  - Zone 1 (Left): 3D Animated Logo Emblem + Brand Wordmark + Single-Row Tagline.
  - Zone 2 (Center): Single-row Nav links (Home, Workspace, Vault, Pricing, API, Projects Hub, Control Center).
  - Zone 3 (Right): Log In (White Pill) & Sign Up (Blue Pill) or User Profile Badge.
- Mobile Navigation Dock: Slide-out drawer menu with volume sliders, quick actions, and user plan status badge.
</navigation_and_header_contract>

<contact_and_footer_details>
## 6. Contact Details & Footer Information
- Contact Email: support@promptx.ai / dattaarnesh@gmail.com
- Support Phone / UPI VPA: 9831272230@ybl (Arnesh Datta)
- Legal & Footer: "© 2026 PromptX AI by Aftoid Productions. All Rights Reserved. Built with Next-Level Premium Prompts."
</contact_and_footer_details>

<spatial_web_audio_protocol>
## 7. Web Audio Acoustic Feedback (Level: ${audio.toUpperCase()})
- Sub-Bass 70Hz Resonance Oscillator on modal views & major tab switches.
- 1200Hz Tactile Click on hover/press.
- 200Hz-800Hz Command Sweep Arc on primary action executions.
</spatial_web_audio_protocol>

<execution_guardrails>
## 8. Anti-AI Slop & Complete Code Delivery
- Deliver 100% complete TypeScript code without missing imports or placeholder stubs.
- WCAG AA minimum 4.5:1 contrast on every text element.
- Zero horizontal viewport overflow.
</execution_guardrails>`;
  }

  const handleSynthesize = async () => {
    setIsGenerating(true);
    setSaved(false);
    audioEngine.playCommandSweep();

    if (useGeminiAi) {
      try {
        const response = await fetch('/api/v1/synthesize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent,
            targetFramework,
            aesthetic,
            motionLevel,
            audioLevel,
            density,
            antiSlop,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.metaPrompt) {
            setGeneratedPrompt(data.metaPrompt);
          } else {
            setGeneratedPrompt(
              generateComprehensiveMetaPrompt(
                targetFramework,
                aesthetic,
                motionLevel,
                audioLevel,
                density,
                intent
              )
            );
          }
        } else {
          setGeneratedPrompt(
            generateComprehensiveMetaPrompt(
              targetFramework,
              aesthetic,
              motionLevel,
              audioLevel,
              density,
              intent
            )
          );
        }
      } catch {
        setGeneratedPrompt(
          generateComprehensiveMetaPrompt(
            targetFramework,
            aesthetic,
            motionLevel,
            audioLevel,
            density,
            intent
          )
        );
      } finally {
        setIsGenerating(false);
      }
    } else {
      setTimeout(() => {
        setGeneratedPrompt(
          generateComprehensiveMetaPrompt(
            targetFramework,
            aesthetic,
            motionLevel,
            audioLevel,
            density,
            intent
          )
        );
        setIsGenerating(false);
      }, 500);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    audioEngine.playHoverClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveVault = () => {
    const newPrompt: SavedPrompt = {
      id: `prompt-${Date.now()}`,
      title: intent.slice(0, 50) + (intent.length > 50 ? '...' : ''),
      framework: targetFramework,
      aesthetic,
      createdAt: new Date().toISOString().split('T')[0],
      content: generatedPrompt,
      tokens: Math.round(generatedPrompt.length / 4),
    };
    onSaveToVault(newPrompt);
    setSaved(true);
    audioEngine.playHoverClick();
    setTimeout(() => setSaved(false), 2500);
  };

  const handleDownloadMd = () => {
    const blob = new Blob([generatedPrompt], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PromptX-GeneratedPrompt-${targetFramework}-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    audioEngine.playHoverClick();
  };

  return (
    <div className="pt-20 pb-28 px-4 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* User Login / Access Banner */}
      <div className="glass-gold-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 font-extrabold text-sm shrink-0 shadow-md">
            {user ? user.name[0] : 'A'}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-black text-slate-100">
                {user ? `Logged in as ${user.name}` : 'Logged in as Arnesh Datta'}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 font-bold text-[10px] uppercase font-mono shadow-md">
                AUTHENTICATED
              </span>
            </div>
            <p className="text-xs text-slate-300 font-semibold mt-0.5">
              Describe your site idea below to generate high quality prompts with rich animations.
            </p>
          </div>
        </div>

        {!user && onOpenLoginModal && (
          <button
            onClick={onOpenLoginModal}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-all shrink-0 cursor-pointer shadow-md"
          >
            Switch Account
          </button>
        )}
      </div>

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-mono text-xs uppercase tracking-widest font-black">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>PROMPTX TERMINAL // GENERATE HIGH QUALITY PROMPTS</span>
          </div>
          <h1 className="text-2xl lg:text-4xl font-extrabold text-slate-100 mt-1">
            DESCRIBE YOUR APP IDEA & GENERATE
          </h1>
          <p className="text-slate-200 text-sm font-bold mt-1">
            Generate high quality prompts with full animation, audio, and design system specs.
          </p>
        </div>

        {/* Gemini AI Switch */}
        <div className="flex items-center space-x-3 p-2.5 rounded-full bg-[#080d1a] font-mono text-xs shadow-md">
          <Sparkles
            className={`w-4 h-4 ${
              useGeminiAi ? 'text-amber-400 animate-pulse' : 'text-slate-500'
            }`}
          />
          <span className="text-slate-100 font-extrabold">GEMINI AI SYNTHESIS</span>
          <button
            onClick={() => {
              setUseGeminiAi(!useGeminiAi);
              audioEngine.playToggleChirp(!useGeminiAi);
            }}
            className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
              useGeminiAi ? 'bg-amber-500 justify-end' : 'bg-slate-800 justify-start'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-slate-950 shadow" />
          </button>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Target Framework Selector */}
          <div className="glass-gold-card rounded-2xl p-5 space-y-3 shadow-xl">
            <label className="font-extrabold text-xs text-amber-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-400" /> TARGET AI CODE PLATFORM
              </span>
              <span className="text-slate-400 font-mono text-[10px] font-bold">[SELECT]</span>
            </label>

            <div className="grid grid-cols-2 gap-2 font-extrabold text-xs">
              {[
                { id: 'bolt', label: 'Bolt.new' },
                { id: 'lovable', label: 'Lovable.dev' },
                { id: 'v0', label: 'v0.dev' },
                { id: 'claude', label: 'Claude Artifacts' },
                { id: 'cursor', label: 'Cursor / Windsurf' },
                { id: 'aistudio', label: 'Google AI Studio' },
              ].map((fw) => (
                <button
                  key={fw.id}
                  onClick={() => {
                    setTargetFramework(fw.id);
                    audioEngine.playHoverClick();
                  }}
                  className={`p-2.5 rounded-xl text-left transition-all cursor-pointer font-bold shadow-md ${
                    targetFramework === fw.id
                      ? 'bg-amber-950 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                      : 'bg-[#060a14] text-slate-300 hover:text-white'
                  }`}
                >
                  {fw.label}
                </button>
              ))}
            </div>
          </div>

          {/* User Intent / Idea Textarea Input */}
          <div className="glass-gold-card rounded-2xl p-5 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <label className="font-extrabold text-xs text-amber-300 flex items-center gap-1.5">
                <Wand2 className="w-4 h-4 text-amber-400" /> DESCRIBE YOUR SITE OR APP CONCEPT
              </label>
            </div>

            <textarea
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              rows={5}
              placeholder="e.g. Build an e-commerce platform with 3D product view, dark mode, smooth animations, audio clicks, and live cart calculation..."
              className="w-full bg-[#040711] rounded-xl p-3.5 text-xs text-slate-100 font-bold focus:ring-2 focus:ring-amber-400 focus:outline-none resize-none shadow-inner"
            />

            {/* Popular Presets */}
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] text-amber-400 uppercase font-black">
                POPULAR SITE PRESETS:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {presets.map((preset) => (
                  <button
                    key={preset.title}
                    onClick={() => {
                      setIntent(preset.text);
                      audioEngine.playHoverClick();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#080d1a] font-bold text-xs text-slate-200 hover:text-amber-300 transition-colors cursor-pointer shadow-md"
                  >
                    {preset.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Animation & Audio Injection Parameters */}
          <div className="glass-gold-card rounded-2xl p-5 space-y-4 shadow-xl">
            <span className="font-extrabold text-xs text-amber-300 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-amber-400" /> ANIMATION & AUDIO INJECTION
            </span>

            {/* Motion */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-200 font-black">
                <span>ANIMATION INTENSITY:</span>
                <span className="text-amber-400 uppercase font-extrabold">{motionLevel}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['subtle', 'kinetic', 'extreme'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setMotionLevel(lvl);
                      audioEngine.playHoverClick();
                    }}
                    className={`py-1.5 rounded-lg text-center font-extrabold uppercase transition-all cursor-pointer shadow-md ${
                      motionLevel === lvl
                        ? 'bg-amber-950 text-amber-300'
                        : 'bg-[#080d1a] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Audio */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-200 font-black">
                <span>WEB AUDIO PROTOCOL:</span>
                <span className="text-cyan-400 uppercase font-extrabold">{audioLevel}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['mute', 'subtle', 'full'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setAudioLevel(lvl);
                      audioEngine.playHoverClick();
                    }}
                    className={`py-1.5 rounded-lg text-center font-extrabold uppercase transition-all cursor-pointer shadow-md ${
                      audioLevel === lvl
                        ? 'bg-cyan-950 text-cyan-300'
                        : 'bg-[#080d1a] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Anti Slop Guard */}
            <div className="pt-2 flex items-center justify-between text-xs font-black">
              <span className="text-slate-200">BOLD TEXT & WCAG AA GUARD</span>
              <button
                onClick={() => {
                  setAntiSlop(!antiSlop);
                  audioEngine.playHoverClick();
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors cursor-pointer shadow-md ${
                  antiSlop
                    ? 'bg-emerald-950 text-emerald-300 font-bold'
                    : 'bg-[#080d1a] text-slate-500'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {antiSlop ? 'ACTIVE' : 'OFF'}
              </button>
            </div>
          </div>

          {/* Primary Action Compile Button */}
          <MagneticElement
            strength={0.4}
            threshold={50}
            audioFeedback="sweep"
            onClick={handleSynthesize}
            className="w-full"
          >
            <button
              type="button"
              disabled={isGenerating}
              className="w-full py-4 rounded-2xl font-black text-sm text-white tracking-wider bg-blue-600 hover:bg-blue-500 transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin text-white" />
                  <span>SYNTHESIZING PROMPT...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 text-white" />
                  <span>GENERATE HIGH QUALITY PROMPT</span>
                </>
              )}
            </button>
          </MagneticElement>
        </div>

        {/* Right Column: Output Meta-Prompt & Live Preview Simulator (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Output Header Controls */}
          <div className="glass-gold-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs font-extrabold shadow-xl">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  setActiveTab('prompt');
                  audioEngine.playHoverClick();
                }}
                className={`px-3.5 py-1.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md ${
                  activeTab === 'prompt'
                    ? 'bg-amber-950 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : 'bg-[#080d1a] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code2 className="w-4 h-4" />
                HIGH QUALITY PROMPT (.MD)
              </button>

              <button
                onClick={() => {
                  setActiveTab('simulator');
                  audioEngine.playHoverClick();
                }}
                className={`px-3.5 py-1.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md ${
                  activeTab === 'simulator'
                    ? 'bg-cyan-950 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                    : 'bg-[#080d1a] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Eye className="w-4 h-4" />
                LIVE UI SIMULATOR
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-xl bg-[#080d1a] text-slate-200 hover:text-amber-300 transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>

              <button
                onClick={handleSaveVault}
                className="px-3 py-1.5 rounded-xl bg-[#080d1a] text-slate-200 hover:text-purple-300 transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <BookmarkPlus className="w-4 h-4 text-purple-400" />
                <span>{saved ? 'SAVED!' : 'SAVE'}</span>
              </button>

              <button
                onClick={handleDownloadMd}
                className="p-2 rounded-xl bg-[#080d1a] text-slate-300 hover:text-white cursor-pointer shadow-md"
                title="Download Markdown"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* TAB 1: Generated Meta-Prompt Markdown Code View */}
          {activeTab === 'prompt' && (
            <div className="glass-gold-card rounded-3xl p-5 sm:p-6 relative bg-[#03050c] space-y-4 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 border-b border-white/5 pb-3 font-bold">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                  PROMPTX_GENERATED_PROMPT.MD
                </span>
                <span className="text-amber-400">TOKENS: ~{Math.round(generatedPrompt.length / 4)}</span>
              </div>

              {/* High Contrast Bold Text Code Block */}
              <pre className="p-4 rounded-2xl bg-[#020308] font-mono text-xs text-amber-200/95 font-bold whitespace-pre-wrap overflow-y-auto max-h-[560px] leading-relaxed shadow-inner">
                {generatedPrompt}
              </pre>
            </div>
          )}

          {/* TAB 2: Live UI Simulator */}
          {activeTab === 'simulator' && (
            <div className="glass-gold-card rounded-3xl p-6 bg-[#03050c] space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="font-extrabold text-white text-sm">
                    SIMULATED UI RENDER // {targetFramework.toUpperCase()}
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 font-bold shadow-md">
                  KINETIC ANIMATIONS
                </span>
              </div>

              {/* Rendered Interactive Mockup */}
              <div className="p-6 rounded-2xl bg-[#050812] space-y-6 shadow-inner">
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                    <span className="font-extrabold text-white text-sm">
                      PROMPTX_APP_FRAMEWORK
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400 font-bold">STATUS: COMPLIANT</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#080d1a] space-y-2 shadow-md">
                    <span className="font-mono text-[10px] text-amber-400 uppercase font-black">
                      3D ANIMATION NODE
                    </span>
                    <h4 className="font-extrabold text-xl text-slate-100">
                      PARTICLE PHYSICS
                    </h4>
                    <p className="text-xs text-slate-300 font-bold">
                      150 Repulsive canvas particles with smooth cursor tracking LERP.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#080d1a] space-y-2 shadow-md">
                    <span className="font-mono text-[10px] text-cyan-400 uppercase font-black">
                      SPATIAL ACOUSTICS
                    </span>
                    <h4 className="font-extrabold text-xl text-slate-100">
                      70Hz RESONANCE
                    </h4>
                    <p className="text-xs text-slate-300 font-bold">
                      Sub-bass ambient soundscape & high-frequency tactile clicks.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => audioEngine.playCommandSweep()}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-yellow-300 text-slate-950 font-black text-xs tracking-wider shadow-md cursor-pointer"
                  >
                    TEST SIMULATED AUDIO EXECUTION
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
