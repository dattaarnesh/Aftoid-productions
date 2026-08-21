import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Search,
  CheckCircle2,
  Sparkles,
  Lock,
  Zap,
  Copy,
  Check,
  Code2,
  ExternalLink,
  Phone,
  MessageSquare,
  Mail,
  CreditCard,
  AlertTriangle,
  Frown,
  Terminal,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle,
  Lightbulb,
  MousePointerClick,
  Rocket,
  ShieldAlert,
} from 'lucide-react';
import { AnimatedLogo } from '../components/AnimatedLogo';
import { audioEngine } from '../services/audioEngine';
import devTypingImg from '../assets/images/dev_typing_code_1787199585137.jpg';
import devBurnoutImg from '../assets/images/dev_burnout_stress_1787199602460.jpg';

interface LandingApexViewProps {
  user: { name: string; email: string } | null;
  onOpenLogin: () => void;
  onEnterWorkspace: (idea?: string) => void;
  onNavigateVault?: () => void;
  onNavigateApi?: () => void;
  onNavigateProjects?: () => void;
  onNavigateOverview?: () => void;
}

export const LandingApexView: React.FC<LandingApexViewProps> = ({
  user,
  onOpenLogin,
  onEnterWorkspace,
  onNavigateVault,
  onNavigateApi,
  onNavigateProjects,
  onNavigateOverview,
}) => {
  const [flashActive, setFlashActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTabMap, setActiveTabMap] = useState<Record<string, 'visual' | 'prompt'>>({});

  // Fast typewriter text
  const fullDescription =
    "Developers type huge paras of prompts daily for improving their front-end and faulty backends and lose their credits unnecessarily. PromptX gives you next-level premium prompts to decorate your front-end and power your backend.";

  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullDescription.length) {
        setTypedText(fullDescription.slice(0, index));
        index += 2;
      } else {
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, []);

  const handleEnterSystem = () => {
    audioEngine.playCommandSweep();
    setFlashActive(true);
    setTimeout(() => setFlashActive(false), 250);

    if (!user) {
      onOpenLogin();
    } else {
      if (onNavigateOverview) {
        onNavigateOverview();
      } else if (onNavigateProjects) {
        onNavigateProjects();
      } else {
        onEnterWorkspace();
      }
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenLogin();
    } else if (searchQuery.trim()) {
      audioEngine.playCommandSweep();
      onEnterWorkspace(searchQuery);
    } else if (onNavigateProjects) {
      onNavigateProjects();
    }
  };

  const handleCopyPrompt = (text: string, id: string) => {
    audioEngine.playHoverClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 10 Model Prompts and Model Websites Dataset
  const showcaseModels = [
    {
      id: 'model-1',
      title: '1. CodersHub Full-Stack EdTech Academy',
      category: 'EdTech & Code Execution',
      platform: 'React + TypeScript + WebAssembly Compiler',
      badgeText: '🎓 INTERACTIVE CODING ACADEMY',
      headline: 'CodersHub Full-Stack Developer Platform',
      subtext: 'In-browser code runner, AI mentor drawer, interactive lesson tracks & verified certificates.',
      features: [
        'In-Browser TypeScript & Python Execution Sandbox',
        'AI Mentor Debugger with line-by-line explanation drawer',
        'Interactive Skill Matrix with verifiable certificate generation',
      ],
      promptCode: `CONSTRUCT A HIGH-DENSITY, FULL-STACK EDTECH CODING ACADEMY NAMED "CODERSHUB ACADEMY".

1. EXECUTIVE ARCHITECTURE & VISUAL SPECIFICATIONS:
- Modern high-contrast dark theme utilizing slate-950, deep indigo (#090d1f), and vibrant cyan accents (#06b6d4).
- Header zone: Brand wordmark "CodersHub Academy", course category filter tabs (Web Dev, AI Engineering, Cloud Architecture, CyberSecurity), and user progress pill.
- Main layout: 2-column studio layout. Left: Interactive lesson curriculum with code challenge instructions and test suite. Right: Full-featured code editor with syntax highlighting, run button, and terminal output drawer.

2. INTERACTIVE CODE EXECUTION ENGINE:
- Integrated browser sandbox capable of executing TypeScript and Python snippets with immediate console output.
- AI Mentor Drawer: Toggling "Ask Mentor" analyzes current editor code and returns detailed fix recommendations without full page reload.
- Real-time progress tracker with animated XP counter and verified certificate claim button upon completing all challenge tests.

3. DYNAMIC FEATURES & PRODUCTION RULES:
- Include 3 pre-loaded coding tracks: React 19 Hooks, Rust Microservices, and AI Agent Tool Calling.
- Responsive mobile layout collapsing editor and terminal into tabbed view on small viewports.
- Ensure 100% functional handlers, accessible focus states, and Web Audio hover click effects.`,
    },
    {
      id: 'model-2',
      title: '2. Omakase Culinary Tasting Menu Studio',
      category: 'Gastronomy & Hospitality',
      platform: 'React + Tailwind + Web Audio SFX',
      badgeText: '🍣 LUXURY DINING EXPERIENCE',
      headline: 'Omakase Executive Culinary Studio',
      subtext: 'Interactive multi-course menu explorer, sake pairing slider & instant chef table reservation.',
      features: [
        'Interactive 8-Course Omakase Menu Explorer with ingredient tooltips',
        'Dynamic Sake & Wine Pairing Slider with flavor radar charts',
        'Real-Time VIP Chef Table Reservation Calendar with instant confirmation',
      ],
      promptCode: `BUILD AN ULTRA-LUXURY, HIGH-END OMAKASE JAPANESE DINING & TASTING MENU APPLICATION NAMED "OMAKASE CULINARY STUDIO".

1. ATMOSPHERIC DESIGN & PALETTE:
- Matte obsidian black background (#04060c) paired with warm brushed gold highlights (#f59e0b) and subtle crimson accents.
- Typography: Display serif headings paired with clean tabular sans-serif for course details and pricing.
- Top bar: Brand title "Omakase Executive", course navigation links (Amuse, Prime Wagyu, Uni Symphony, Sake Pairing, Reserve), and VIP booking action.

2. INTERACTIVE COURSE EXPLORER & PAIRING MATRIX:
- Course Carousel: Interactive 8-course tasting menu cards. Hovering or clicking a course opens an expanded ingredient breakdown and chef sourcing notes.
- Sake & Wine Pairing Engine: Sliders adjusting spirit intensity automatically update recommended vintage pairings and flavor balance radar charts.
- Reservation Engine: Interactive calendar picker for selecting party size, counter seating time, and dietary restrictions with instant modal confirmation.

3. DENSE UX & ANTI-SLOP QUALITY:
- Every dish card features crisp high-resolution photography, price breakdown in JPY/USD, and dietary badges.
- Smooth kinetic transitions and subtle ambient sound effects on interaction.`,
    },
    {
      id: 'model-3',
      title: '3. Tourbillon Swiss Horology Studio',
      category: 'Luxury E-Commerce & 3D',
      platform: 'React + WebGL 3D Canvas + Web Audio',
      badgeText: '⌚ SWISS WATCH ATELIER',
      headline: 'Tourbillon High Horology Watch Atelier',
      subtext: 'Interactive 360-degree watch movement rotator, mechanical gear sound SFX & instant vault checkout.',
      features: [
        'Interactive 360-degree WebGL watch movement rotation canvas',
        'Mechanical escapement audio simulator with tick rate toggle',
        'Custom watch strap & casing material configurator with live price calculator',
      ],
      promptCode: `DESIGN AND CODE AN INTERACTIVE LUXURY HOROLOGY E-COMMERCE STOREFRONT NAMED "TOURBILLON HIGH HOROLOGY ATELIER".

1. ARCHITECTURE & VISUAL TONE:
- Deep midnight navy background (#030712) with rose-gold metallic accents (#fbbf24) and crisp white typography.
- Layout: 3D interactive hero showcase, watch movement spec breakdown table, and custom bespoke watch builder.

2. 3D MOVEMENT CANVAS & SOUND ENGINE:
- Interactive 360-degree WebGL rotation view allowing users to drag and inspect the mechanical tourbillon movement from all angles.
- Audio Escapement Simulator: Toggleable Web Audio sound synthesizer producing authentic mechanical watch tick sound at 28,800 VpH.
- Bespoke Configurator: Real-time selection for casing material (Titanium, Rose Gold, Platinum) and strap leather (Alligator, Milanese Mesh) with live price calculation.

3. PRODUCTION EXECUTION:
- Full checkout drawer with simulated luxury vault delivery options and certificate of authenticity verification.`,
    },
    {
      id: 'model-4',
      title: '4. Velocita Motors Hypercar Studio',
      category: 'Automotive & 3D Configurator',
      platform: 'React + Three.js / Canvas + Web Audio',
      badgeText: '🏎️ AUTOMOTIVE CONFIGURATOR',
      headline: 'Velocita Motors Hypercar Studio',
      subtext: '3D hypercar color customizer, active rear wing aero toggles & V12 engine audio simulator.',
      features: [
        '3D real-time hypercar exterior color and carbon fiber finish customizer',
        'Active Aerodynamic Rear Wing & Track Mode toggle switch',
        'V12 Engine Acceleration Audio Simulator with RPM tachometer',
      ],
      promptCode: `CONSTRUCT AN ULTRA-HIGH PERFORMANCE HYPERCAR CONFIGURATOR WEBSITE NAMED "VELOCITA MOTORS STUDIO".

1. VISUAL IDENTITY & STRUCTURE:
- Stealth dark aesthetic (#050814) with neon lime green (#84cc16) and electric cyan highlights.
- Navigation bar with model selection (Veloce V12, Veloce EV, Veloce GT3), aerodynamics tab, engine audio simulator, and showroom reservation.

2. REAL-TIME VEHICLE CONFIGURATOR:
- Color Studio: Select body paint finishes (Rosso Corsa, Stealth Carbon, Verde Mantis, Liquid Gold) with dynamic reflection rendering.
- Active Aero Controls: Toggle switches for deploying active rear spoiler, lowering ride height, and adjusting front splitter angles.
- Engine Audio Synthesizer: Interactive throttle pedal button triggering synthesized V12 engine rev sounds with animated RPM gauge.

3. COMMERCIAL WORKFLOW:
- Complete summary drawer displaying total vehicle MSRP, performance specs (0-60 mph in 2.1s, 1100 HP), and test-drive deposit modal.`,
    },
    {
      id: 'model-5',
      title: '5. Loft360 Architectural Real Estate',
      category: 'Architecture & PropTech',
      platform: 'React + Canvas 2D/3D + Map API',
      badgeText: '🏛️ LUXURY REAL ESTATE',
      headline: 'Loft360 Penthouse Floor Plan Walkthrough',
      subtext: 'Interactive 3D room floor plan explorer, spatial sun lighting slider & VIP tour booking.',
      features: [
        'Interactive 3D floor plan room walkthrough canvas with dimension meters',
        'Spatial Sunlight Simulator adjusting time-of-day shadow rendering',
        'VIP Agent Tour Booking Calendar with instant virtual walkthrough schedule',
      ],
      promptCode: `CREATE AN INTERACTIVE LUXURY REAL ESTATE PROPTECH APPLICATION NAMED "LOFT360 ARCHITECTURAL RESIDENCES".

1. DESIGN DIRECTION & PALETTE:
- Warm charcoal dark theme (#090d1a) with champagne gold and warm ivory text.
- Top bar: Brand "Loft360 Residences", residence selector (Penthouse 88, Sky Villa 12, Duplex Loft), spatial lighting toggle, and schedule tour action.

2. INTERACTIVE FLOOR PLAN & LIGHTING SIMULATOR:
- Interactive Floor Plan Canvas: Hovering or clicking room nodes (Master Suite, Infinity Pool Terrace, Wine Cellar) displays precise square footage, finishes, and panoramic view overlays.
- Sunlight Simulator Slider: Dragging the time-of-day slider (6:00 AM to 10:00 PM) dynamically calculates sun angles and adjusts room lighting shadows on the canvas.
- Property Spec Table: Highlighting LEED certification, smart home integration features, and monthly HOA breakdowns.

3. AGENT CONNECT & TOUR BOOKING:
- Direct agent booking drawer with preferred date/time selector and instant appointment confirmation.`,
    },
    {
      id: 'model-6',
      title: '6. AlphaQuantum Institutional Algo Trading',
      category: 'FinTech & Quantitative Finance',
      platform: 'React + Canvas Candlesticks + WebSocket Simulator',
      badgeText: '📈 ALGO TRADING DESK',
      headline: 'AlphaQuantum Institutional Order Book Desk',
      subtext: 'Real-time candlestick charts, order book liquidity depth & algorithmic execution controls.',
      features: [
        'Real-Time Candlestick Chart Engine with technical indicators (EMA, RSI, MACD)',
        'Live Order Book Liquidity Depth Visualizer with bid/ask spread meters',
        'Algorithmic Strategy Backtesting Panel with Sharpe Ratio calculator',
      ],
      promptCode: `DEVELOP A HIGH-DENSITY INSTITUTIONAL QUANTITATIVE TRADING DASHBOARD NAMED "ALPHAQUANTUM TRADING DESK".

1. DENSE FINANCIAL UI & THEME:
- Ultra-compact dark terminal aesthetic (#020617) with emerald green bids (#10b981) and crimson asks (#ef4444).
- Header: Ticker selector (BTC/USD, ETH/USD, NVDA, AAPL), latency indicator (12ms), account equity balance, and strategy deployment toggle.

2. CHARTING & ORDER BOOK ENGINE:
- Real-Time Candlestick Canvas: Interactive candlestick chart with pan/zoom controls, EMA/RSI overlay toggles, and live price tick updates.
- Liquidity Order Book: Animated bid and ask depth chart updating continuously with live trade execution feed.
- Algorithmic Order Entry: Limit, Market, and TWAP order execution forms with leverage sliders and stop-loss/take-profit risk calculators.

3. PERFORMANCE ANALYTICS:
- Strategy Backtest Drawer displaying historical win rate, maximum drawdown, Sharpe Ratio, and profit factor breakdown.`,
    },
    {
      id: 'model-7',
      title: '7. Velox Kinetic E-Commerce Storefront',
      category: 'E-Commerce & Retail Tech',
      platform: 'React + Framer Physics + Web Audio',
      badgeText: '🛍️ KINETIC RETAIL STORE',
      headline: 'Velox Kinetic Apparel & Tech Storefront',
      subtext: 'Magnetic product cards, spatial hover audio feedback & instant slide-over cart drawer.',
      features: [
        'Magnetic Product Cards with cursor repulsion physics',
        'Spatial Web Audio hover click and item add feedback',
        'Instant Slide-Over Cart Drawer with coupon validation and free shipping progress bar',
      ],
      promptCode: `BUILD A FUTURISTIC HIGH-MOTION E-COMMERCE STOREFRONT NAMED "VELOX KINETIC APPAREL".

1. VISUAL DIRECTION:
- Sleek obsidian background (#060814) with vibrant violet accents (#8b5cf6) and crisp white typography.
- Top bar: Brand wordmark "Velox Kinetic", collection tabs (Cyberware, Footwear, Accessories), search bar, and cart drawer button with live item counter.

2. HIGH-MOTION PRODUCT GRID:
- Magnetic Product Cards: Cards respond to cursor movement with smooth 3D tilt LERP physics and glowing borders.
- Interactive Quick View: Clicking any product opens a full modal showcasing color swatches, size selector, 360 image gallery, and stock indicator.
- Spatial Audio FX: Every hover and click generates clean Web Audio feedback tones.

3. CHECKOUT & CART ENGINE:
- Slide-over cart drawer with quantity steppers, promo code validation, calculated taxes/shipping, and 1-click Express Checkout trigger.`,
    },
    {
      id: 'model-8',
      title: '8. PulseCare Telemedicine & Triage Platform',
      category: 'HealthTech & Medical',
      platform: 'React + Triage Wizard + WebRTC Simulator',
      badgeText: '❤️ TELEMEDICINE ENGINE',
      headline: 'PulseCare Patient Triage & Consult Studio',
      subtext: 'AI symptom diagnostic wizard, virtual consultation queue & digital prescription drawer.',
      features: [
        'Step-by-Step AI Symptom Triage Questionnaire with urgency scoring',
        'Virtual Doctor Video Consultation Room Simulator with screen share controls',
        'Digital Pharmacy Prescription Drawer with local pharmacy dispatch selector',
      ],
      promptCode: `CONSTRUCT A HIPAA-COMPLIANT TELEMEDICINE AND PATIENT TRIAGE APPLICATION NAMED "PULSECARE HEALTH ENGINE".

1. TRUSTWORTHY UI & PALETTE:
- Clean clinical dark slate theme (#060e20) with calm medical teal (#14b8a6) and soft blue accents.
- Top bar: Brand "PulseCare Health", navigation tabs (Triage Wizard, Doctor Queue, Prescriptions, Vitals Tracker), and emergency call button.

2. TRIAGE WIZARD & CONSULTATION STUDIO:
- AI Symptom Diagnostic Wizard: 5-step interactive questionnaire analyzing chief complaint, symptom severity slider, and medical history to output a triage risk rating.
- Virtual Consult Room: Simulated WebRTC video call interface with doctor profile overlay, chat notes, and vitals monitor feed (Heart Rate, SpO2, Blood Pressure).
- Digital Prescription Portal: Instant prescription summary with dosage instructions and pharmacy pickup selector.

3. SECURITY & COMPLIANCE:
- Encrypted data badge, patient privacy controls toggle, and downloadable PDF visit summary.`,
    },
    {
      id: 'model-9',
      title: '9. RhythmStudio Web Audio DAW Workstation',
      category: 'Audio Tech & Music DAW',
      platform: 'React + Web Audio API + Canvas Synthesizer',
      badgeText: '🎧 BROWSER AUDIO DAW',
      headline: 'RhythmStudio Web Audio Synthesizer & Sequencer',
      subtext: '16-step drum pattern machine, multi-track synth equalizer & real-time waveform visualizer.',
      features: [
        '16-Step Programmable Drum Machine with tempo BPM slider',
        'Multi-Track Audio Synthesizer with oscillator pitch and filter cutoff knobs',
        'Real-Time HTML5 Canvas Audio Waveform & Frequency Spectrum Analyzer',
      ],
      promptCode: `DESIGN AND CODE A BROWSER-BASED AUDIO DIGITAL WORKSTATION (DAW) NAMED "RHYTHMSTUDIO WEB DAW".

1. WORKSTATION INTERFACE & THEME:
- Dark studio console aesthetic (#040812) with neon amber knobs (#f59e0b) and cyan LED meters.
- Top bar: Brand "RhythmStudio DAW", play/pause/stop transport controls, BPM slider (60-180 BPM), master volume fader, and export WAV button.

2. AUDIO SYNTHESIS & SEQUENCER ENGINE:
- 16-Step Sequencer Matrix: Interactive grid for Kick, Snare, Hi-Hat, and Synth Lead tracks. Toggling pads plays real Web Audio API synthesized drum hits in sync with the BPM clock.
- Oscillator Sound Controls: Rotary knobs adjusting synth pitch frequency, filter cutoff, resonance, and attack/decay envelopes.
- Real-Time Spectrum Analyzer: Canvas visualizer displaying live audio frequency bars responding dynamically during playback.

3. RECORDING & PRESET MANAGEMENT:
- Pre-loaded genre presets (Synthwave, Hip Hop 808, Cyberpunk, Ambient) and local track recording engine.`,
    },
    {
      id: 'model-10',
      title: '10. WorkflowX Serverless Automation Studio',
      category: 'SaaS & Developer Tools',
      platform: 'React + Canvas Node Graph + API Simulator',
      badgeText: '⚡ WORKFLOW AUTOMATION',
      headline: 'WorkflowX Serverless API Pipeline Studio',
      subtext: 'Drag-and-drop node graph canvas, webhook trigger builder & real-time execution logs drawer.',
      features: [
        'Interactive Drag-and-Drop Node Graph Canvas with connected data wires',
        'Webhook Trigger & Transformer Builder with JSON payload editor',
        'Real-Time Execution Log Console with step-by-step debug tracer',
      ],
      promptCode: `DEVELOP AN ENTERPRISE WORKFLOW AUTOMATION & API INTEGRATION STUDIO NAMED "WORKFLOWX AUTOMATION ENGINE".

1. DEVELOPER UI & DESIGN LANGUAGE:
- Enterprise dark workspace (#030712) with electric blue wires (#3b82f6), green success nodes, and amber warning badges.
- Top bar: Pipeline title "Customer Onboarding Webhook Flow", execution status pill, test run button, and deploy pipeline action.

2. NODE GRAPH CANVAS & PIPELINE BUILDER:
- Interactive Node Canvas: Drag-and-drop node blocks (HTTP Webhook, AI Text Transformer, PostgreSQL Insert, Slack Notification) connected by flexible curved SVG wires.
- Node Inspector Panel: Clicking any node opens a config panel allowing payload schema definition, API secret assignment, and condition filtering.
- Live Pipeline Tester: Executing a test payload illuminates node wires in sequence and streams execution logs to the bottom console drawer.

3. PRODUCTION UTILITIES:
- Rate limiting toggle, retry policy configurator, and exported OpenAPI JSON schema.`,
    },
  ];

  return (
    <div className="relative min-h-screen bg-circuit-landing pt-16 pb-36 px-3 sm:px-6 lg:px-12 max-w-5xl mx-auto flex flex-col justify-between space-y-10 font-sans text-left">
      
      {/* Background Flash Effect */}
      {flashActive && (
        <div className="fixed inset-0 bg-amber-400/10 backdrop-invert z-50 pointer-events-none transition-opacity duration-300" />
      )}

      {/* Big Warning Header: STOP WRITING ENDLESS PROMPTS */}
      <div className="pt-2 flex flex-col items-center space-y-3">
        <h2 className="text-xl sm:text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-red-400 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)] uppercase text-center px-2">
          STOP WRITING ENDLESS PROMPTS
        </h2>
      </div>

      {/* Hero Central Showcase Section */}
      <div className="flex flex-col items-center text-center space-y-4 relative z-10">
        
        {/* Large 3D Gold Emblem Badge with Glow Halo */}
        <div className="relative my-1">
          <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-2xl animate-pulse" />
          <AnimatedLogo size="hero" showText={false} onClick={handleEnterSystem} />
        </div>

        {/* Hero Text Stack */}
        <div className="space-y-1.5 max-w-2xl w-full">
          {/* Bold Solid Shining Golden Title */}
          <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-300 drop-shadow-[0_0_30px_rgba(245,158,11,0.9)] animate-pulse">
            PromptX AI
          </h1>

          {/* GENERATE PREMIUM AND PROFESSIONAL PROMPTS (Electric Cyan) */}
          <p className="text-xs sm:text-base font-black tracking-wider text-[#22d3ee] uppercase drop-shadow-[0_0_12px_rgba(34,211,238,0.5)] whitespace-nowrap truncate px-2 pt-1">
            GENERATE PREMIUM AND PROFESSIONAL PROMPTS
          </p>

          {/* Tagline: Your Personal AI Prompt Engineer in White font */}
          <p className="text-xs sm:text-sm font-bold text-white">
            Your Personal AI Prompt Engineer
          </p>

          {/* First Powered by AFTOID PRODUCTIONS, then under that Producer */}
          <div className="flex flex-col items-center justify-center pt-1 space-y-0.5">
            <p className="text-[11px] font-black tracking-widest text-amber-300 uppercase drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">
              POWERED BY AFTOID PRODUCTIONS
            </p>
            <p className="text-xs font-bold text-slate-200">
              Producer: <span className="text-amber-400 font-extrabold">Arnesh Datta</span>
            </p>
          </div>
        </div>

        {/* 3 Staggered Action Pills */}
        <div className="flex flex-col items-center space-y-2 w-full max-w-md pt-2">
          
          {/* Pill 1 */}
          <button
            onClick={handleEnterSystem}
            className="w-full px-4 py-2.5 rounded-full bg-[#091122]/90 border border-teal-500/40 hover:border-teal-400 text-slate-100 font-bold text-xs sm:text-sm flex items-center space-x-3 shadow-md transition-all cursor-pointer group"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-950 border border-emerald-400/50 flex items-center justify-center shrink-0 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <span className="flex-1 text-left font-bold text-slate-100">
              1. Generate High Quality Web Prompts
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-teal-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Pill 2 */}
          <button
            onClick={onNavigateVault || handleEnterSystem}
            className="w-[96%] px-4 py-2.5 rounded-full bg-[#091122]/90 border border-teal-500/40 hover:border-teal-400 text-slate-100 font-bold text-xs sm:text-sm flex items-center space-x-3 shadow-md transition-all cursor-pointer group"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-950 border border-emerald-400/50 flex items-center justify-center shrink-0 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <span className="flex-1 text-left font-bold text-slate-100">
              2. Explore Prompt Vault & Saved Prompts
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-teal-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Pill 3 */}
          <button
            onClick={onNavigateApi || handleEnterSystem}
            className="w-[92%] px-4 py-2.5 rounded-full bg-[#091122]/90 border border-teal-500/40 hover:border-teal-400 text-slate-100 font-bold text-xs sm:text-sm flex items-center space-x-3 shadow-md transition-all cursor-pointer group"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-950 border border-emerald-400/50 flex items-center justify-center shrink-0 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <span className="flex-1 text-left font-bold text-slate-100">
              3. Analyze Web Dev Platforms & Create Apps
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-teal-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Big Headline directly after the 3 green ticked points */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="pt-4 pb-1 text-center w-full max-w-2xl"
        >
          <h2 className="text-xl sm:text-3xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-emerald-300 drop-shadow-[0_0_25px_rgba(34,211,238,0.8)] uppercase">
            GENERATE PREMIUM AI READABLE PROMPTS
          </h2>
        </motion.div>

        {/* ============================================================= */}
        {/* DEVELOPER STRUGGLE, BURNOUT, CREDIT THEFT & NEED FOR PROMPTX */}
        {/* ============================================================= */}
        <div className="w-full max-w-3xl my-6 space-y-6 text-left">
          
          {/* Section Header - Slide from Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="p-5 sm:p-6 rounded-3xl bg-[#070d22]/95 border-2 border-red-500/40 shadow-[0_0_40px_rgba(239,68,68,0.2)] space-y-2"
          >
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span>THE DEVELOPER REALITY & MANUAL PROMPTS HARASSMENT</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-white leading-tight">
              Why Manual Prompts Cause Developer Burnout & Lost Credits
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Every day, developers waste hundreds of hours manually typing endless prompts, wrestling with fragile AI outputs, facing credit theft, and suffering late-night prompt fatigue.
            </p>
          </motion.div>

          {/* 2 Visual Story Cards with Google Developer Images - Slide in from Left & Right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Visual Card 1: Typing Endless Manual Prompts (Slide from Left) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-[#060b18] border border-amber-500/40 overflow-hidden shadow-xl flex flex-col justify-between group"
            >
              <div className="relative h-48 overflow-hidden bg-black">
                <img
                  src={devTypingImg}
                  alt="Web Developers Typing Endless Manual Prompts"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-amber-950/90 text-amber-300 text-[10px] font-mono font-bold border border-amber-500/50">
                  📷 PROBLEM 1: MANUAL PROMPT OVERLOAD
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-black text-white">
                  Typing Endless Paragraphs of Manual Prompts
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Engineers spend hours writing weak, fragmented manual prompts line-by-line, leading to hallucinated code, broken layouts, and repeated trial-and-error fatigue.
                </p>
              </div>
            </motion.div>

            {/* Visual Card 2: Burnout, Stolen Credits & Harassment (Slide from Right) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-[#060b18] border border-red-500/40 overflow-hidden shadow-xl flex flex-col justify-between group"
            >
              <div className="relative h-48 overflow-hidden bg-black">
                <img
                  src={devBurnoutImg}
                  alt="Developer Burnout, Misattributed Credits and Harassment"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-red-950/90 text-red-300 text-[10px] font-mono font-bold border border-red-500/50">
                  📷 PROBLEM 2: CREDIT LOSS & HARASSMENT
                </span>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-black text-white">
                  Giving Credits Away & Late-Night Exhaustion
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  After weeks of late-night prompt tuning and mental exhaustion, developers routinely face credit misattribution, stolen prompts, client scope harassment, and zero recognition.
                </p>
              </div>
            </motion.div>
          </div>

          {/* 4 Pain Points Grid - Slide in from Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            <div className="p-3 rounded-2xl bg-[#050917] border border-white/10 space-y-1 hover:border-amber-400/40 transition-colors">
              <span className="text-base">⌨️</span>
              <div className="text-xs font-bold text-white">Manual Prompt Fatigue</div>
              <div className="text-[10px] text-slate-400">Endless manual prompt writing</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#050917] border border-white/10 space-y-1 hover:border-amber-400/40 transition-colors">
              <span className="text-base">💔</span>
              <div className="text-xs font-bold text-white">Lost Credits</div>
              <div className="text-[10px] text-slate-400">Unrecognized developer effort</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#050917] border border-white/10 space-y-1 hover:border-amber-400/40 transition-colors">
              <span className="text-base">⚡</span>
              <div className="text-xs font-bold text-white">Faulty Backends</div>
              <div className="text-[10px] text-slate-400">Midnight API crash panic</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#050917] border border-white/10 space-y-1 hover:border-amber-400/40 transition-colors">
              <span className="text-base">💸</span>
              <div className="text-xs font-bold text-white">High Costs & Delays</div>
              <div className="text-[10px] text-slate-400">Months spent on simple apps</div>
            </div>
          </motion.div>

          {/* THE SOLUTION & NEED FOR PROMPTX - Slide from Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#09132e] via-[#0b173a] to-[#080e22] border-2 border-cyan-500/50 shadow-[0_0_40px_rgba(34,211,238,0.25)] space-y-4"
          >
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>THE NEED FOR PROMPTX & MAIN SYSTEM FEATURES</span>
            </div>
            <div>
              <h3 className="text-lg sm:text-2xl font-black text-white">
                How PromptX Eliminates Manual Prompt Typing & Protects Your Credits
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                PromptX acts as your personal AI Prompt Engineer. Instead of typing endless fragile manual prompts line-by-line, describe your application in natural language to generate 200+ word production-ready master prompt blueprints that compile complete React + Express web applications in seconds.
              </p>
            </div>

            {/* Key Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#040816] border border-cyan-500/30 flex items-start space-x-2.5">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">1-Click Master Prompt Synthesis</span>
                  <span className="text-[11px] text-slate-300">Generates 200+ word high-density architectural prompts instantly.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#040816] border border-cyan-500/30 flex items-start space-x-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">100% Prompt Credit Ownership</span>
                  <span className="text-[11px] text-slate-300">Vault system locks your credits & blueprints permanently.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#040816] border border-cyan-500/30 flex items-start space-x-2.5">
                <Cpu className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">Full Frontend & Backend Synergy</span>
                  <span className="text-[11px] text-slate-300">Generates production UI, state handlers & Express API proxies.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#040816] border border-cyan-500/30 flex items-start space-x-2.5">
                <Zap className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-white block">Zero Hallucination Code Engine</span>
                  <span className="text-[11px] text-slate-300">Pre-validated TypeScript code bases that build with 0 errors.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* "PROMPTX CORE INTELLIGENCE" Narrative Box */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-[#080d1e]/90 border border-amber-500/50 p-5 sm:p-6 text-left space-y-3 max-w-xl w-full shadow-[0_0_35px_rgba(245,158,11,0.2)] relative"
        >
          <div className="flex items-center space-x-1.5 text-amber-400 font-black text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>PROMPTX CORE INTELLIGENCE</span>
          </div>

          {/* Typing Text Paragraph */}
          <div className="min-h-[70px] sm:min-h-[60px]">
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-mono font-medium">
              {typedText}
              <span className="inline-block w-1.5 h-3.5 bg-amber-400 ml-1 animate-pulse" />
            </p>
          </div>

          {/* Floating Status Pill inside Bottom Right */}
          <div className="pt-2 flex justify-end">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#050814] border border-amber-500/50 text-amber-300 text-xs font-mono font-bold shadow-xl">
              <span className="text-yellow-300">⭐ 5.0 (PromptX Core Engine)</span>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM SEARCH / PROMPT INPUT BAR */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="pt-2 w-full max-w-xl"
        >
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <div className="w-full bg-[#080d1e] border border-blue-500/40 rounded-full p-2 pl-4 pr-12 shadow-[0_0_25px_rgba(37,99,235,0.25)] flex items-center space-x-3">
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Describe your idea to generate high quality prompt..."
                className="w-full bg-transparent text-white placeholder-slate-400 text-xs font-bold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="absolute right-2 p-2 rounded-full bg-[#2563eb] hover:bg-blue-500 text-white transition-all cursor-pointer shadow-md"
            >
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </form>
        </motion.div>

        {/* ENTER PROMPTX SYSTEM CTA BUTTON */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="pt-2 w-full max-w-md space-y-3"
        >
          <button
            onClick={handleEnterSystem}
            className="w-full py-3.5 px-8 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:brightness-110 text-white font-black text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-3 shadow-[0_15px_35px_rgba(37,99,235,0.4)] transition-all cursor-pointer transform hover:scale-[1.02]"
          >
            {!user ? <Lock className="w-4 h-4 text-white stroke-[2.5]" /> : <Zap className="w-4 h-4 text-white stroke-[2.5]" />}
            <span>ENTER PROMPTX SYSTEM</span>
            <ArrowRight className="w-4 h-4 text-white stroke-[3]" />
          </button>
        </motion.div>
      </div>

      {/* ============================================================= */}
      {/* NEW SIMPLE EXPLANATION & FEATURES SECTION IN PLAIN SIMPLE WORDS */}
      {/* PLACED ON LANDING PAGE JUST BEFORE EXAMPLE PROMPTS & BLUEPRINTS */}
      {/* ============================================================= */}
      <div className="mt-16 space-y-8 relative z-10 w-full text-left max-w-5xl mx-auto">
        
        {/* Simple Explanation Section Header - Slide from Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#080f28] via-[#0a1538] to-[#070e24] border-2 border-amber-400/50 shadow-[0_0_50px_rgba(245,158,11,0.25)] space-y-3"
        >
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>SIMPLE EXPLANATION — HOW PROMPTX WORKS FOR YOU</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            How PromptX Works in 4 Simple Steps
          </h2>
          <p className="text-xs sm:text-base text-slate-200 font-normal leading-relaxed">
            No coding knowledge required! PromptX translates your plain English ideas into ultra-precise, zero-error AI master prompts that generate full web applications on Google AI Studio, Bolt.new, Lovable, or Claude.
          </p>
        </motion.div>

        {/* 4 Simple Step Cards Grid - Slide in from Left & Right Alternating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-5 sm:p-6 rounded-2xl bg-[#070c1e] border border-cyan-500/30 hover:border-cyan-400/70 shadow-xl space-y-3 group transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 font-black text-base border border-cyan-400/40 flex items-center justify-center">
                01
              </span>
              <span className="px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-500/40">
                STEP 1: IDEA
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-400" />
              <span>Describe Your App Idea</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Type a simple 1-sentence thought (like <span className="text-amber-300 font-mono font-bold">"Build a coffee shop ordering website with online payments"</span>) or answer our guided 20-question setup wizard.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-5 sm:p-6 rounded-2xl bg-[#070c1e] border border-amber-500/30 hover:border-amber-400/70 shadow-xl space-y-3 group transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 font-black text-base border border-amber-400/40 flex items-center justify-center">
                02
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-950 text-amber-300 text-[10px] font-mono font-bold border border-amber-500/40">
                STEP 2: SYNTHESIS
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>PromptX Generates Your Professional Machine Readable Prompt</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              PromptX instantly expands your idea into a 200+ word Professional Machine Readable Prompt covering full layout, dark mode colors, state handlers, API proxies, and zero-hallucination rules.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-5 sm:p-6 rounded-2xl bg-[#070c1e] border border-emerald-500/30 hover:border-emerald-400/70 shadow-xl space-y-3 group transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 font-black text-base border border-emerald-400/40 flex items-center justify-center">
                03
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/40">
                STEP 3: COPY
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <MousePointerClick className="w-5 h-5 text-emerald-400" />
              <span>1-Click Copy & Save to Vault</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Click <span className="text-emerald-300 font-mono font-bold">"Copy Prompt"</span> to copy the Professional Machine Readable Prompt to your clipboard. All your prompts stay safely locked inside your private PromptX Vault account forever.
            </p>
          </motion.div>

          {/* Step 4 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-5 sm:p-6 rounded-2xl bg-[#070c1e] border border-indigo-500/30 hover:border-indigo-400/70 shadow-xl space-y-3 group transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 font-black text-base border border-indigo-400/40 flex items-center justify-center">
                04
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 text-[10px] font-mono font-bold border border-indigo-500/40">
                STEP 4: LAUNCH
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <Rocket className="w-5 h-5 text-indigo-400" />
              <span>Paste into AI Builder & Enjoy Your App</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Paste into Google AI Studio, Bolt.new, Lovable, Cursor, or ChatGPT. The AI builds a complete, error-free web app on the first try without any bug fixes needed!
            </p>
          </motion.div>
        </div>

        {/* Feature Highlights Grid in Simple Language - Slide from Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-8 rounded-3xl bg-[#080d22]/90 border border-cyan-500/40 shadow-2xl space-y-5"
        >
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>KEY APP FEATURES AT A GLANCE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <div className="p-4 rounded-xl bg-[#040816] border border-white/10 space-y-1.5">
              <div className="text-sm font-black text-white flex items-center gap-2">
                <span>🚫</span> Zero Manual Prompt Typing Needed
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                You don't need to write long manual prompts or memorize complex prompt engineering syntax. PromptX generates structured master prompts automatically.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#040816] border border-white/10 space-y-1.5">
              <div className="text-sm font-black text-white flex items-center gap-2">
                <span>🛡️</span> Anti-Hallucination Guardrails
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Every prompt contains strict rules preventing the AI from generating broken code, incomplete features, or dead links.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#040816] border border-white/10 space-y-1.5">
              <div className="text-sm font-black text-white flex items-center gap-2">
                <span>🔒</span> Safe Private Vault Storage
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Your prompts, ideas, and generated blueprints are stored securely in your private account with 100% credit ownership.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#040816] border border-white/10 space-y-1.5">
              <div className="text-sm font-black text-white flex items-center gap-2">
                <span>✨</span> Instant 1-Click Copy
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Copy formatted 200+ word prompts with one click and paste directly into Google AI Studio, ChatGPT, Claude, or Bolt.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#040816] border border-white/10 space-y-1.5">
              <div className="text-sm font-black text-white flex items-center gap-2">
                <span>🌐</span> Multi-Platform Platform Explorer
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Explore a full directory of web development platforms (Free, Freemium, Paid) with direct links and instructions.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#040816] border border-white/10 space-y-1.5">
              <div className="text-sm font-black text-white flex items-center gap-2">
                <span>🌟</span> Real User Reviews & Ratings
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                See live ratings from real developers and creators who build apps using PromptX Professional Machine Readable Prompts.
              </p>
            </div>

          </div>
        </motion.div>
      </div>

      {/* SECTION DIRECTLY AFTER ENTER BUTTON: 10 MODEL PROMPTS SHOWCASE */}
      <div className="mt-12 space-y-8 relative z-10 w-full text-left">
        
        {/* Showcase Section Header - Slide from Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-8 rounded-3xl bg-[#070e24]/95 border-2 border-cyan-500/50 shadow-[0_0_50px_rgba(34,211,238,0.2)] space-y-3"
        >
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>10 PRODUCTION MACHINE READABLE PROMPTS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            Explore 10 Production Machine Readable Prompts
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
            Copy these 200+ word machine readable prompts directly or click Remix to launch and build full-stack web applications inside PromptX Workspace.
          </p>
        </motion.div>

        {/* 10 Model Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {showcaseModels.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (idx % 2) * 0.1 }}
              className="rounded-3xl bg-[#060b18] border border-white/10 overflow-hidden shadow-2xl flex flex-col justify-between hover:border-cyan-400/50 transition-all group"
            >
              {/* Item Top Bar */}
              <div className="p-5 bg-[#080d1e] border-b border-white/10 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">
                    {item.category}
                  </span>
                  <h3 className="text-base font-black text-white mt-0.5">
                    {item.title}
                  </h3>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-500/40 shrink-0">
                  200+ WORD BLUEPRINT
                </span>
              </div>

              {/* Item Content Body: Prompt Code Blueprint */}
              <div className="p-5 space-y-4 flex-1">
                <div className="p-4 rounded-2xl bg-[#030611] border border-white/10 text-[11px] font-mono text-cyan-200 overflow-y-auto max-h-64 leading-relaxed">
                  <pre className="whitespace-pre-wrap">{item.promptCode}</pre>
                </div>

                {/* Features list */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block">
                    Architectural Features:
                  </span>
                  {item.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Action Buttons */}
              <div className="p-4 bg-[#080d1e] border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleCopyPrompt(item.promptCode, item.id)}
                  className="px-3.5 py-2 rounded-xl bg-[#091126] hover:bg-[#0f1b3c] border border-white/10 text-cyan-300 font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  )}
                  <span>{copiedId === item.id ? 'Copied Prompt!' : 'Copy Prompt'}</span>
                </button>

                <button
                  onClick={() => {
                    audioEngine.playCommandSweep();
                    if (!user) {
                      onOpenLogin();
                    } else {
                      onEnterWorkspace(item.promptCode);
                    }
                  }}
                  className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center space-x-1.5 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Remix in Workspace</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* EXECUTIVE PRODUCER FOOTER CARD AT THE VERY BOTTOM OF LANDING PAGE */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="mt-12 p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-[#091126] via-[#0d1633] to-[#080d1e] border-2 border-amber-500/60 shadow-[0_0_60px_rgba(245,158,11,0.25)] relative overflow-hidden text-left z-10"
      >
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
                  onClick={() => handleCopyPrompt('9330959334', 'phone')}
                  className="p-1 rounded hover:bg-white/10 text-cyan-400 cursor-pointer"
                >
                  {copiedId === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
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
                  onClick={() => handleCopyPrompt('9748381518', 'whatsapp')}
                  className="p-1 rounded hover:bg-white/10 text-emerald-400 cursor-pointer"
                >
                  {copiedId === 'whatsapp' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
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
                  onClick={() => handleCopyPrompt('dattaarnesh@gmail.com', 'email')}
                  className="p-1 rounded hover:bg-white/10 text-amber-400 cursor-pointer shrink-0"
                >
                  {copiedId === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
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
                  onClick={() => handleCopyPrompt('9831272230@ybl', 'upi')}
                  className="p-1 rounded hover:bg-white/10 text-amber-400 cursor-pointer shrink-0"
                >
                  {copiedId === 'upi' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Access Plan Rates */}
          <div className="p-4 rounded-2xl bg-[#030611] border border-white/10 text-center space-y-2">
            <span className="text-xs font-mono font-bold text-slate-300">
              Official Access Tiers: Pro (1 Wk) • Premium (1 Mo) • Hacker (1 Yr) • Supreme Lifetime (₹15,000)
            </span>
            <p className="text-[11px] text-slate-400 font-normal">
              For custom enterprise prompt engine deployment, direct access grants, or business inquiries, contact Producer Arnesh Datta via Phone or WhatsApp.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
