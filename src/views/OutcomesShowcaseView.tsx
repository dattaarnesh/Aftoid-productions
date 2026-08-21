import React, { useState } from 'react';
import {
  Code2,
  Eye,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Laptop,
  Smartphone,
  Zap,
  CheckCircle2,
  Coffee,
  UtensilsCrossed,
  ShieldCheck,
  TrendingUp,
  Watch,
  Car,
  Building,
  Shield,
  Heart,
  GraduationCap,
  ShoppingBag,
  Phone,
  MessageSquare,
  Mail,
  CreditCard,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  platform: string;
  producer: string;
  previewGradient: string;
  promptCode: string;
  outcomeFeatures: string[];
  mockStats: { views: string; rating: string; builds: string };
  heroBadgeText: string;
  heroHeadline: string;
  heroSubtext: string;
}

interface OutcomesShowcaseViewProps {
  onRemixPrompt?: (promptText: string) => void;
}

export const OutcomesShowcaseView: React.FC<OutcomesShowcaseViewProps> = ({
  onRemixPrompt,
}) => {
  const [activeTab, setActiveTab] = useState<{ [itemId: string]: 'visual' | 'prompt' }>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const showcaseItems: ShowcaseItem[] = [
    {
      id: 'aura-cafe',
      title: 'Aura Cafe & Artisanal Bistro',
      category: 'Cafe, Bakery & Culinary Experience',
      platform: 'Bolt.new AI + Google AI Studio',
      producer: 'Arnesh Datta',
      previewGradient: 'from-amber-950 via-[#130b05] to-stone-950',
      heroBadgeText: '☕ ARTISANAL ROASTERY & BAKERY',
      heroHeadline: 'Handcrafted Espresso & Specialty Brews',
      heroSubtext: 'Order gourmet coffee, French pastries & artisanal brunch with real-time table reservation.',
      outcomeFeatures: [
        'Interactive digital coffee menu with live availability indicators',
        '3D rotating espresso cup canvas with steam particle animations',
        'Table reservation modal with date picker & instant WhatsApp confirmation',
        'Integrated GPay / PhonePe UPI checkout (VPA: 9831272230@ybl)',
      ],
      mockStats: { views: '18.4K', rating: '5.0 ★', builds: '1,420' },
      promptCode: `<identity>
# Primary System Directive & Senior Architecture Specification
You are acting as Lead Full-Stack Architect building Aura Cafe & Artisanal Bistro on Bolt.new AI Engine + Google AI Studio.
Target Application: Luxury Artisanal Cafe & Specialty Bakery Web Experience.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Email: dattaarnesh@gmail.com | Target UPI VPA: 9831272230@ybl.

## 1. Visual Aesthetics & Brand Identity
- Palette: Warm Roast Espresso Black (#0a0705), Warm Gold (#f59e0b), Velvet Caramel (#d97706), Cream White text (#fef3c7).
- Header: 3-Zone contract with deep shadow background, Brand Wordmark ("Aura Cafe"), Tagline in white ("Precision AI Prompt Generator"), Nav Links (Menu, Roastery, Reservations, Reviews, Contact), and "Order Online" blue pill button.
- Typography: Bold display hierarchy set in Roboto / Plus Jakarta Sans headings with JetBrains Mono price tags.

## 2. Interactive Components & Micro-Animations
- Hero Section: Floating steam particle canvas overlay with 3D coffee bean hover tilt physics and fast typewriter intro text.
- Live Menu Grid: Espresso, Cold Brews, Artisanal Toast, Croissants with item counter and instant add-to-tray drawer.
- Table Reservation System: Interactive calendar, time slots, guest counter, and instant SMS/WhatsApp confirmation.
- Sub-Node Pricing Gateway: Pro (1 Wk), Premium (1 Mo), Hacker (1 Yr), Supreme (Lifetime ₹15,000).
- Payment Gateway: Integrated UPI VPA (9831272230@ybl) with UTR transaction verification modal and admin receipt approval table.

## 3. Performance & Code Guardrails
- Deliver 100% complete TypeScript React code, zero missing imports, WCAG AA contrast, and smooth 60fps animations.
</identity>`,
    },
    {
      id: 'lucent-prime',
      title: 'Lucent Prime — Fine Dining & Steakhouse',
      category: 'Luxury Restaurant & Fine Dining',
      platform: 'Lovable.dev + Vercel',
      producer: 'Arnesh Datta',
      previewGradient: 'from-rose-950 via-[#180509] to-slate-950',
      heroBadgeText: '🍷 MICHELIN-INSPIRED FINE DINING',
      heroHeadline: 'Exquisite Culinary Art & Private Dining',
      heroSubtext: 'Reserve private chef tables, explore sommelier wine pairings & luxury tasting menus.',
      outcomeFeatures: [
        'Interactive multi-course tasting menu with wine pairing sliders',
        'Chef recommendation spotlight with video background loop',
        'VIP booking portal with deposit payment via UPI (9831272230@ybl)',
        'Spatial Web Audio ambient jazz background music toggle',
      ],
      mockStats: { views: '21.9K', rating: '4.9 ★', builds: '1,890' },
      promptCode: `<identity>
# Primary System Directive & Senior Architecture Specification
You are acting as Lead Architect building Lucent Prime Fine Dining & Steakhouse on Lovable.dev.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Support Email: dattaarnesh@gmail.com.

## 1. Visual Design & Luxury Branding
- Palette: Burgundy Obsidian Void (#0c0205), Crimson Rose Accent (#e11d48), Champagne Gold text (#fde68a).
- Header: Deep shadow background, Brand Logo ("Lucent Prime"), White Tagline ("Precision AI Prompt Generator"), Nav (Menu, Sommelier, Chef's Table, Reviews), and "Reserve Table" pill button.
- Typography: High contrast Roboto / Jakarta Sans bold headers with elegant leading.

## 2. Advanced Features & Interactivity
- Interactive Course Explorer: Amuse-Bouche, Prime Wagyu, Seafood Tower, Dessert Symphony with interactive ingredient tooltips.
- Sommelier Pairing Engine: Select your dish to view recommended vintage wines with flavor profiles.
- VIP Private Dining Reservation: Real-time date selector, special request notes, and ₹1,000 reservation deposit via GPay/PhonePe.
- Admin Control Center: Table management dashboard with customer database and reservation status tracker.

## 3. Code Execution Standards
- Write 100% production-ready TypeScript code, zero placeholder comments, full mobile responsiveness, and spatial sound effects.
</identity>`,
    },
    {
      id: 'finocat-ai',
      title: 'FinoCat AI — Personal Financial Assistant',
      category: 'Fintech & Wealth Management',
      platform: 'Google AI Studio + Bolt.new',
      producer: 'Arnesh Datta',
      previewGradient: 'from-amber-950 via-[#070e22] to-slate-950',
      heroBadgeText: '🟢 LIVE PROMPTX RADAR • NIFTY 50: +1.2%',
      heroHeadline: 'Catalyse Your Finance & Wealth Strategy',
      heroSubtext: 'Your Personal Financial Assistant & Prompt Guide with 20-Question Guided Setup Wizard.',
      outcomeFeatures: [
        'Dark Void OLED theme with glowing golden emblem halo',
        'Singing animated headline with spatial audio engine',
        'Staggered action pills & fast typewriter narrative description box',
        'Slide-out navigation drawer & 4-tier access control center',
      ],
      mockStats: { views: '34.2K', rating: '5.0 ★', builds: '3,280' },
      promptCode: `<identity>
# Master System Directive & Senior Architecture Specification
You are acting as Lead Software Architect building FinoCat AI — Personal Financial Assistant on Google AI Studio & Bolt.new.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Target VPA: 9831272230@ybl.

## 1. Visual Identity & Brand System
- Theme: OLED Void (#020307) with glowing gold accents (#f59e0b), electric cyan data tags (#22d3ee), and sapphire blue buttons (#2563eb).
- Header Layout: 3-Zone contract with deep shadow backdrop, circular emblem badge, tagline in white font ("Precision AI Prompt Generator"), and "Log In" blue pill button.
- Typography: Roboto / Jakarta Sans bold headings with JetBrains Mono data numerals.

## 2. Comprehensive Core Features
- Live Market Radar Ticker Bar: Green live indicator with simulated NIFTY index momentum stats.
- 20-Question Guided Setup Wizard: Captures project identity, theme colors, button styles, free tier limits, pricing plans, and platform recommendations.
- Sub-Node Tiering System: Pro (1 Wk), Premium (1 Mo), Hacker (1 Yr), and Supreme (Lifetime ₹15,000).
- Admin Control Center: Excel-style user table with UPI payment approvals, user status toggle, and CSV export.

## 3. Full Code Quality Assurance
- Deliver 100% bug-free React TypeScript code, complete state management, and 60fps particle canvas animations.
</identity>`,
    },
    {
      id: 'chrono-luxe',
      title: 'ChronoLuxe — 3D Cybernetic Luxury Watch Store',
      category: 'E-Commerce & 3D WebGL',
      platform: 'Lovable.dev + Three.js',
      producer: 'Arnesh Datta',
      previewGradient: 'from-slate-900 via-blue-950 to-black',
      heroBadgeText: '⌚ SWISS PRECISION & CYBERNETIC CRAFT',
      heroHeadline: 'Timeless Luxury Reimagined in 3D',
      heroSubtext: 'Explore tourbillon watch movements with interactive 3D rotation, gear sound SFX & instant checkout.',
      outcomeFeatures: [
        'Interactive 360-degree WebGL watch model rotation canvas',
        'Spatial audio mechanical gear ticking feedback',
        'Dark sapphire card layouts with gold bezel borders',
        'Instant buy drawer with PhonePe / GPay UPI checkout',
      ],
      mockStats: { views: '29.8K', rating: '4.9 ★', builds: '2,840' },
      promptCode: `<identity>
# Primary Directive & Full-Stack Architecture Spec
You are building ChronoLuxe 3D Luxury Watch Boutique on Lovable.dev + Three.js.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Target VPA: 9831272230@ybl.

## 1. Design System & Aesthetics
- Palette: Midnight Sapphire (#040817), Pure Platinum (#e2e8f0), Golden Bezel (#f59e0b).
- Header: Circular logo, white tagline ("Precision AI Prompt Generator"), Nav (Collections, Tourbillon 3D, Craftsmanship, Reviews), and "Cart" pill button.

## 2. Interactive Features & Sound Engine
- 3D Model Inspector: Drag to orbit watch casing, scroll to zoom into mechanical escape wheel.
- Web Audio Gear Ticking: Realistic mechanical audio tick SFX that adjusts speed when rotating watch crown.
- Order Drawer: Select strap leather/titanium, enter delivery address, and pay via UPI (9831272230@ybl).
</identity>`,
    },
    {
      id: 'apex-crypto',
      title: 'Apex Terminal — Institutional Quantum Trading',
      category: 'Web3 & Real-Time Analytics',
      platform: 'v0.dev + Vercel',
      producer: 'Arnesh Datta',
      previewGradient: 'from-cyan-950 via-[#051126] to-slate-950',
      heroBadgeText: '⚡ QUANTUM HIGH-FREQUENCY ORDERBOOK',
      heroHeadline: 'Institutional Crypto & Forex Terminal',
      heroSubtext: 'Real-time WebGL depth charts, orderbook streams, sub-bass audio alerts & magnetic execution.',
      outcomeFeatures: [
        'Real-time WebGL depth ladder & candlestick charts',
        'Orderbook depth ladder with cyan & emerald live pills',
        'Tabular numerals and zero-latency layout density',
        'Full REST API sandbox & WebSockets feed',
      ],
      mockStats: { views: '42.1K', rating: '5.0 ★', builds: '4,150' },
      promptCode: `<identity>
# Primary Directive & Senior Full-Stack Spec
You are building Apex Quantum Trading Terminal on v0.dev.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Support Email: dattaarnesh@gmail.com.

## 1. Visual Density & Theme Math
- Theme: High-density quantum obsidian grid (#030712) with electric cyan data text (#06b6d4) and emerald buy pills (#10b981).
- Typography: Tabular numerals (font-mono) for latency-free trade updating.

## 2. Core Trading Features
- Live Orderbook Feed: Bids and asks ladder with volume depth bars.
- Custom Web Audio Alerts: Sub-bass audio chimes on target buy/sell price execution.
- Terminal API Sandbox: Real-time curl snippet generator and WebSocket connection test panel.
</identity>`,
    },
    {
      id: 'velocita-motors',
      title: 'Velocita Motors — Electric Hypercar Studio',
      category: 'Automotive & High-End Design',
      platform: 'Cursor IDE + React',
      producer: 'Arnesh Datta',
      previewGradient: 'from-emerald-950 via-[#03150d] to-slate-950',
      heroBadgeText: '🏎️ 1,200 HP ELECTRIC HYPERCAR',
      heroHeadline: 'Aerodynamic Precision & Quantum Performance',
      heroSubtext: 'Configure carbon-fiber chassis, custom paint hues & test drive reservation with instant booking.',
      outcomeFeatures: [
        '3D real-time hypercar color configurator & aero active wing toggle',
        '0-100 km/h acceleration audio engine sound simulator',
        'Test drive booking portal with WhatsApp notification hook',
        'Custom carbon trim selector & order summary generator',
      ],
      mockStats: { views: '26.3K', rating: '5.0 ★', builds: '2,210' },
      promptCode: `<identity>
# Primary Directive & Architectural Spec
You are building Velocita Motors Electric Hypercar Studio on Cursor IDE.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Target VPA: 9831272230@ybl.

## 1. Visual Aesthetics
- Theme: Carbon Obsidian Void (#020906), Emerald Kinetic Glow (#10b981), Cyber White text (#f8fafc).
- Header: Circular logo badge, white tagline ("Precision AI Prompt Generator"), Nav (Hypercars, Configurator, Aero Tech, Test Drive).

## 2. Configurator & Features
- Live Paint Studio: Electric Emerald, Obsidian Black, Solar Amber, Monaco Blue paint toggles.
- Audio Engine Simulator: Synthetic motor acceleration sound synthesizer using Web Audio API.
- Test Drive Reservation: Select showroom location, pick preferred date, and confirm reservation deposit via UPI.
</identity>`,
    },
    {
      id: 'skyline-realty',
      title: 'Skyline Estate — 3D Luxury Villa Search',
      category: 'Real Estate & Architectural Visualizer',
      platform: 'Emergent AI + React',
      producer: 'Arnesh Datta',
      previewGradient: 'from-blue-950 via-[#071330] to-slate-950',
      heroBadgeText: '🏰 ULTRA-LUXURY ARCHITECTURAL ESTATES',
      heroHeadline: 'Bespoke Villas & Penthouse Residences',
      heroSubtext: 'Explore 3D floor plan walkthroughs, virtual sunlight simulators & private agent booking.',
      outcomeFeatures: [
        'Interactive 3D floor plan room walkthrough canvas',
        'Sunlight position simulator for balcony views',
        'Private VIP tour booking modal with agent callback',
        'Direct property deposit portal via UPI (9831272230@ybl)',
      ],
      mockStats: { views: '19.5K', rating: '4.9 ★', builds: '1,630' },
      promptCode: `<identity>
# Primary Directive & Architectural Spec
You are building Skyline Estate Luxury Villa Search on Emergent AI.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Target VPA: 9831272230@ybl.

## 1. Design System & Aesthetics
- Palette: Royal Navy Blue (#030c22), Warm Titanium (#e2e8f0), Venetian Gold (#f59e0b).
- Header: Circular emblem, white tagline ("Precision AI Prompt Generator"), Nav (Penthouses, Beach Villas, Floor Plans, Reviews).

## 2. Interactive Features
- 3D Floor Plan Inspector: Walkthrough 5-bedroom luxury estate layouts with ambient illumination sliders.
- Instant VIP Tour Booking: Select preferred tour date, specify security details, and confirm via WhatsApp.
</identity>`,
    },
    {
      id: 'cyber-shield',
      title: 'CyberShield AI — Cyber Threat Matrix & Defense Hub',
      category: 'Cyber Security & Enterprise SaaS',
      platform: 'Replit Agent + Express',
      producer: 'Arnesh Datta',
      previewGradient: 'from-purple-950 via-[#10072b] to-slate-950',
      heroBadgeText: '🛡️ QUANTUM DEFENSE & THREAT MONITORING',
      heroHeadline: 'Autonomous Cyber Defense & Vulnerability Radar',
      heroSubtext: 'Real-time threat vulnerability scanner, zero-day exploit alerts & automated firewall rules.',
      outcomeFeatures: [
        'Live threat vector map with real-time DDoS mitigation graph',
        'Automated vulnerability patch wizard & security audit logs',
        'Enterprise access tier management (Pro, Premium, Hacker, Supreme)',
        'Admin security command dashboard with emergency lock down toggle',
      ],
      mockStats: { views: '31.2K', rating: '5.0 ★', builds: '2,940' },
      promptCode: `<identity>
# Primary Directive & Architectural Spec
You are building CyberShield AI Cyber Threat Matrix on Replit Agent.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Support: dattaarnesh@gmail.com.

## 1. Design System & Aesthetics
- Palette: Cyber Void (#050312), Electric Purple (#a855f7), Neon Cyan (#06b6d4).
- Header: Circular badge, white tagline ("Precision AI Prompt Generator"), Nav (Threat Radar, Scanners, Firewall, Audit Logs).

## 2. Enterprise Features
- Autonomous Vulnerability Radar: Live packet stream simulation with severity pills.
- Admin Emergency Command: 1-click system lock down button and instant CSV audit log export.
</identity>`,
    },
    {
      id: 'zenith-spa',
      title: 'Zenith Serenity — Holistic Wellness & Spa Retreat',
      category: 'Health, Wellness & Hospitality',
      platform: 'Wix Studio AI + React',
      producer: 'Arnesh Datta',
      previewGradient: 'from-teal-950 via-[#031818] to-stone-950',
      heroBadgeText: '🌿 HOLISTIC HEALING & HYDROTHERAPY',
      heroHeadline: 'Rejuvenate Your Mind, Body & Soul',
      heroSubtext: 'Book ayurvedic massotherapy, sound bath sanctuary sessions & organic detox programs.',
      outcomeFeatures: [
        'Therapeutic spa treatment selector with duration & pricing cards',
        'Sound bath frequency audio player with binaural rain sounds',
        'Online spa appointment scheduler with therapist selection',
        'Integrated UPI deposit payment portal (9831272230@ybl)',
      ],
      mockStats: { views: '15.8K', rating: '4.8 ★', builds: '1,210' },
      promptCode: `<identity>
# Primary Directive & Architectural Spec
You are building Zenith Serenity Spa Retreat on Wix Studio AI.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Target VPA: 9831272230@ybl.

## 1. Design System & Aesthetics
- Palette: Botanical Teal (#021413), Soft Sage Green (#86efac), Pure Pearl text (#f0fdf4).
- Header: Circular emblem, white tagline ("Precision AI Prompt Generator"), Nav (Therapies, Hydrotherapy, Sound Baths, Booking).

## 2. Interactive Features
- Sound Bath Player: Relaxing Web Audio rain synthesizer with frequency tuning dials.
- Spa Appointment Scheduler: Pick therapist, select treatment duration (60m / 90m / 120m), and pay deposit via GPay.
</identity>`,
    },
    {
      id: 'quantum-edu',
      title: 'Quantum AI — Developer Academy & Code Sandbox',
      category: 'EdTech & Interactive Learning',
      platform: 'Google AI Studio + WebAssembly',
      producer: 'Arnesh Datta',
      previewGradient: 'from-indigo-950 via-[#0b0726] to-slate-950',
      heroBadgeText: '🎓 INTERACTIVE FULL-STACK CODING ACADEMY',
      heroHeadline: 'Master AI Prompt Engineering & Web Dev',
      heroSubtext: 'Interactive browser code execution, AI mentor guidance & verified developer certifications.',
      outcomeFeatures: [
        'Browser WebAssembly code sandbox with instant compilation',
        'AI code review assistant with step-by-step debugging tips',
        'Gamified progress tracker with developer achievement badges',
        '4-Tier academy access portal (Pro, Premium, Hacker, Supreme)',
      ],
      mockStats: { views: '38.6K', rating: '5.0 ★', builds: '3,890' },
      promptCode: `<identity>
# Primary Directive & Architectural Spec
You are building Quantum AI Developer Academy on Google AI Studio.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Email: dattaarnesh@gmail.com.

## 1. Design System & Aesthetics
- Palette: Deep Indigo Void (#030214), Cyber Violet (#818cf8), Bright Gold accents (#fbbf24).
- Header: Circular logo, white tagline ("Precision AI Prompt Generator"), Nav (Courses, Code Sandbox, AI Mentor, Certifications).

## 2. Educational Features
- Interactive Code Sandbox: In-browser TypeScript execution with instant console output drawer.
- AI Mentor Feedback: Highlights code optimizations and generates prompt improvement blueprints.
</identity>`,
    },
    {
      id: 'metro-eats',
      title: 'MetroEats — Hyperlocal Food & Cloud Kitchens',
      category: 'Food Delivery & E-Commerce',
      platform: 'Rocket AI + Node.js',
      producer: 'Arnesh Datta',
      previewGradient: 'from-orange-950 via-[#1c0b03] to-stone-950',
      heroBadgeText: '🍕 15-MINUTE HYPERLOCAL FOOD DELIVERY',
      heroHeadline: 'Gourmet Cloud Kitchens Delivered Fast',
      heroSubtext: 'Order artisan pizzas, Asian street bowls & fresh sushi with live GPS driver tracking.',
      outcomeFeatures: [
        'Live GPS driver tracking map canvas with arrival ETA countdown',
        'Dynamic multi-kitchen food tray with dietary filter toggles',
        'Instant WhatsApp order receipt dispatcher',
        'Direct UPI checkout integration (VPA: 9831272230@ybl)',
      ],
      mockStats: { views: '24.7K', rating: '4.9 ★', builds: '2,150' },
      promptCode: `<identity>
# Primary Directive & Architectural Spec
You are building MetroEats Hyperlocal Food Portal on Rocket AI.
Executive Producer: Arnesh Datta | Contact Phone: 9330959334 | WhatsApp: 9748381518 | Target VPA: 9831272230@ybl.

## 1. Design System & Aesthetics
- Palette: Spicy Saffron (#1c0a02), Solar Orange (#f97316), Milk White text (#fff7ed).
- Header: Circular emblem, white tagline ("Precision AI Prompt Generator"), Nav (Kitchens, Express Menu, Track Order, Reviews).

## 2. Delivery Features
- Live Driver Radar Canvas: Animated GPS marker displaying real-time delivery route.
- Direct UPI Payment: Pay via PhonePe, PayTM, or GPay to VPA 9831272230@ybl with UTR verification.
</identity>`,
    },
  ];

  const handleCopy = (text: string, id: string) => {
    audioEngine.playHoverClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#02050e] text-slate-100 pt-20 pb-32 px-3 sm:px-6 lg:px-10 font-bold relative font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Banner Header with Glowing Pulse Animations */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#070d1e] border border-blue-500/40 shadow-[0_0_60px_rgba(37,99,235,0.3)] space-y-3 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 font-mono text-xs">
            <Eye className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>11 SHOWCASE MASTER BLUEPRINTS • PROMPTX AI</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Explore 11 Example Prompts & Live Website Outcomes
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl font-normal leading-relaxed">
            Browse 11 complete website blueprints generated by PromptX AI across Cafes, Fine Dining Restaurants, Wealth Systems, 3D Stores, Crypto Terminals, Hypercars, Real Estate, Cyber Security, Spas, Code Academies, and Cloud Kitchens. Inspect the 200+ word master prompts and remix them instantly!
          </p>
          <div className="text-xs font-bold text-amber-400 font-mono pt-1">
            EXECUTIVE PRODUCER: ARNESH DATTA • PHONE: 9330959334 • WHATSAPP: 9748381518
          </div>
        </div>

        {/* Showcase Grid (11 Items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseItems.map((item) => {
            const currentTab = activeTab[item.id] || 'visual';

            return (
              <div
                key={item.id}
                className="rounded-3xl bg-[#060b18] border border-white/10 hover:border-cyan-400/60 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.9)] hover:shadow-[0_0_30px_rgba(38,189,248,0.2)] overflow-hidden flex flex-col justify-between group"
              >
                {/* Item Top Bar */}
                <div className="p-4 sm:p-5 bg-[#091024] border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-black text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-[11px] text-amber-300 font-bold mt-0.5">
                      <span>{item.category}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-cyan-400 font-mono">{item.platform}</span>
                    </div>
                  </div>

                  {/* Toggle Tab Buttons */}
                  <div className="flex items-center p-1 rounded-xl bg-[#040814] border border-white/10 shrink-0 self-end sm:self-auto">
                    <button
                      onClick={() => {
                        audioEngine.playHoverClick();
                        setActiveTab({ ...activeTab, [item.id]: 'visual' });
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                        currentTab === 'visual'
                          ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.5)]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Visual Outcome</span>
                    </button>

                    <button
                      onClick={() => {
                        audioEngine.playHoverClick();
                        setActiveTab({ ...activeTab, [item.id]: 'prompt' });
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                        currentTab === 'prompt'
                          ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.5)]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Prompt Code</span>
                    </button>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  {currentTab === 'visual' ? (
                    <div className="space-y-4">
                      
                      {/* Rendered Visual Card Preview with Custom Category Graphics */}
                      <div className={`p-5 rounded-2xl bg-gradient-to-br ${item.previewGradient} border border-amber-500/30 shadow-inner space-y-3 relative overflow-hidden`}>
                        
                        <div className="flex items-center justify-between border-b border-white/10 pb-2">
                          <div className="flex items-center space-x-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            <span className="text-[10px] font-mono text-slate-400 ml-2 truncate max-w-[130px]">
                              https://preview.{item.id}.ai
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-mono text-[9px] font-bold border border-emerald-500/40">
                            LIVE DEMO
                          </span>
                        </div>

                        {/* Simulated Website UI Mockup */}
                        <div className="p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 space-y-2 text-center">
                          <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[10px] font-mono font-bold">
                            {item.heroBadgeText}
                          </div>
                          <div className="text-sm font-black text-white drop-shadow">
                            {item.heroHeadline}
                          </div>
                          <p className="text-[11px] text-slate-300 font-normal leading-relaxed">
                            {item.heroSubtext}
                          </p>
                          <div className="flex justify-center gap-2 pt-1">
                            <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                              Interactive UI
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-bold">
                              UPI Gateway
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Outcome Feature Checklist */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block">
                          Key Generated Website Features:
                        </span>
                        {item.outcomeFeatures.map((feat, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300 font-normal">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Large Comprehensive Prompt Code View (200+ Words) */
                    <div className="space-y-3">
                      <div className="p-4 rounded-2xl bg-[#030611] border border-white/10 text-[11px] font-mono text-slate-200 overflow-y-auto max-h-64 leading-relaxed shadow-inner">
                        <pre className="whitespace-pre-wrap">{item.promptCode}</pre>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 font-normal">
                        <span>Producer: {item.producer}</span>
                        <span className="text-amber-300 font-mono">200+ Word Blueprint</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Action Controls */}
                <div className="p-4 bg-[#080d1e] border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopy(item.promptCode, item.id)}
                    className="px-3.5 py-2 rounded-xl bg-[#091126] hover:bg-[#0f1b3c] border border-white/10 text-cyan-300 font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    )}
                    <span>{copiedId === item.id ? 'Copied!' : 'Copy Prompt'}</span>
                  </button>

                  {onRemixPrompt && (
                    <button
                      onClick={() => {
                        audioEngine.playCommandSweep();
                        onRemixPrompt(item.promptCode);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center space-x-1.5 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Remix in 20-Q Wizard</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* PRODUCER & EXECUTIVE CONTACT DETAILS CARD AT THE VERY END */}
        <div className="mt-12 p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-[#091126] via-[#0d1633] to-[#080d1e] border-2 border-amber-500/60 shadow-[0_0_60px_rgba(245,158,11,0.25)] relative overflow-hidden text-left">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 p-0.5 shadow-[0_0_25px_rgba(245,158,11,0.6)] shrink-0 overflow-hidden">
                  <img src="/promptx_logo.jpg" alt="Arnesh Datta Logo" className="w-full h-full object-cover rounded-2xl" />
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
                    onClick={() => handleCopy('9748381518', 'whatsapp')}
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
                    onClick={() => handleCopy('dattaarnesh@gmail.com', 'email')}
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
                    onClick={() => handleCopy('9831272230@ybl', 'upi')}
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
        </div>
      </div>
    </div>
  );
};
