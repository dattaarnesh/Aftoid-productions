import React, { useState } from 'react';
import {
  FolderPlus,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Zap,
  CheckCircle2,
  X,
  Code2,
  Copy,
  Check,
  Trash2,
  Share2,
  Palette,
  Download,
  Image,
  Eye,
  Crown,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { incrementUserPromptCount, UserProfile } from '../services/userService';

export interface UserProject {
  id: string;
  name: string;
  appIdea: string;
  themeColor: string;
  buttonStyle: string;
  businessModel: string;
  budgetTier: string;
  recommendedPlatform: string;
  apiEngine: string;
  hasApiKey: boolean;
  platformReason: string;
  generatedPrompt: string;
  createdAt: string;
  producerName?: string;
  contactPhone?: string;
  whatsappNumber?: string;
  supportEmail?: string;
  logoSvg?: string;
  primaryColor?: string;
  accentColor?: string;
  bgColor?: string;
}

interface ProjectsViewProps {
  user: UserProfile | null;
  onOpenLogin: () => void;
  onOpenWorkspaceWithPrompt?: (prompt: string) => void;
  onOpenPaymentModal?: () => void;
  onTriggerReviewModal?: () => void;
}

// Custom Dynamic SVG Logo Generator
export function generateAppLogoSvg(
  projectName: string,
  primaryColor: string = '#2563eb',
  accentColor: string = '#22d3ee',
  bgColor: string = '#080d1a'
): string {
  const name = projectName.trim() || 'PromptX App';
  const words = name.split(' ').filter(Boolean);
  let initials = 'PX';
  if (words.length >= 2) {
    initials = (words[0][0] + words[1][0]).toUpperCase();
  } else if (words.length === 1 && words[0].length >= 2) {
    initials = words[0].substring(0, 2).toUpperCase();
  } else if (words.length === 1) {
    initials = words[0][0].toUpperCase();
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bgColor}" />
      <stop offset="100%" stop-color="#020408" />
    </linearGradient>
    <linearGradient id="logoPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primaryColor}" />
      <stop offset="100%" stop-color="${accentColor}" />
    </linearGradient>
    <linearGradient id="logoGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.8" />
      <stop offset="100%" stop-color="${primaryColor}" stop-opacity="0.1" />
    </linearGradient>
    <filter id="neonBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="16" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Card -->
  <rect width="400" height="400" rx="60" fill="url(#logoBg)" stroke="${accentColor}" stroke-opacity="0.35" stroke-width="3" />

  <!-- Outer Glowing Circle -->
  <circle cx="200" cy="180" r="110" fill="url(#logoGlow)" filter="url(#neonBlur)" />

  <!-- Rotated Emblem Diamond Box -->
  <rect x="115" y="95" width="170" height="170" rx="36" fill="url(#logoPrimary)" transform="rotate(45 200 180)" />
  <rect x="125" y="105" width="150" height="150" rx="28" fill="${bgColor}" transform="rotate(45 200 180)" stroke="${accentColor}" stroke-width="3" />

  <!-- Brand Initials Text -->
  <text x="200" y="182" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="64" fill="#ffffff" text-anchor="middle" dominant-baseline="central" letter-spacing="2">
    ${initials}
  </text>

  <!-- Brand Wordmark Below -->
  <text x="200" y="325" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="22" fill="${accentColor}" text-anchor="middle" letter-spacing="3">
    ${name.toUpperCase().substring(0, 20)}
  </text>

  <!-- Subtitle -->
  <text x="200" y="355" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="11" fill="#94a3b8" text-anchor="middle" letter-spacing="2">
    PROMPTX AI GENERATED LOGO
  </text>
</svg>`;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  user,
  onOpenLogin,
  onOpenWorkspaceWithPrompt,
  onOpenPaymentModal,
  onTriggerReviewModal,
}) => {
  // Projects List State
  const [projects, setProjects] = useState<UserProject[]>([]);

  // Wizard Modal State
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState<number>(1); // 1 to 20

  // 20 QUESTIONNAIRE INPUT STATES
  // Q1 - Q5: Identity & Contact Metadata
  const [projectName, setProjectName] = useState('');
  const [producerName, setProducerName] = useState('Arnesh Datta');
  const [contactPhone, setContactPhone] = useState('+91 9831272230');
  const [whatsappNumber, setWhatsappNumber] = useState('+91 9831272230');
  const [supportEmail, setSupportEmail] = useState('support@promptx.ai');

  // Q6 - Q10: Concept & Visual Aesthetics
  const [appIdea, setAppIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('Software Engineers & Web Developers');
  const [themeColor, setThemeColor] = useState<string>('Black (OLED Void)');
  const [customPrimaryColor, setCustomPrimaryColor] = useState<string>('#2563eb');
  const [customAccentColor, setCustomAccentColor] = useState<string>('#22d3ee');
  const [customBgColor, setCustomBgColor] = useState<string>('#060b17');
  const [colorMode, setColorMode] = useState<'preset' | 'custom'>('preset');
  const [buttonStyle, setButtonStyle] = useState<string>('Rounded Glow Pills');
  const [buttonColor, setButtonColor] = useState<string>('Electric Sapphire Blue');

  // Q11 - Q15: Access, Limits & Pricing Gateway
  const [menuItems, setMenuItems] = useState<string>(
    'Home, Features, Workspace, Vault, Plans & Subscriptions, Developer API, Saved Projects, Control Center'
  );
  const [freeTierLimit, setFreeTierLimit] = useState<string>('4 Free Prompts / Generations');
  const [freeTierDuration, setFreeTierDuration] = useState<string>('4 Uses / Lifetime');
  const [pricingPlans, setPricingPlans] = useState<string>(
    'Weekly: ₹199, Monthly: ₹499, Yearly: ₹2,999, Lifetime: ₹15,000'
  );
  const [targetUpiVpa, setTargetUpiVpa] = useState<string>('9831272230@ybl (GPay / PhonePe / Paytm)');

  // Q16 - Q20: Platform & AI Engine Requirements
  const [targetPlatform, setTargetPlatform] = useState<string>('Bolt.new AI Engine');
  const [apiEngine, setApiEngine] = useState<string>('Google Gemini 2.5 Flash / Pro API');
  const [apiKey, setApiKey] = useState<string>('');
  const [requiredFeatures, setRequiredFeatures] = useState<string>(
    '3-Zone Header, Control Center Admin Table, User Auth Modal, Spatial Web Audio API SFX, HTML5 Canvas Particle Engine, UPI Payment Gateway'
  );
  const [footerCopyright, setFooterCopyright] = useState<string>(
    '© 2026 PromptX AI by Aftoid Productions. All Rights Reserved.'
  );

  // Analyzing & Result States
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeViewProject, setActiveViewProject] = useState<UserProject | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedLogoId, setCopiedLogoId] = useState<string | null>(null);

  const handleOpenWizard = () => {
    if (!user) {
      onOpenLogin();
      return;
    }

    // Check if user has used up 4 free prompts
    if (!user.isAdmin && user.plan === 'free' && user.promptsUsed >= 4) {
      if (onOpenPaymentModal) onOpenPaymentModal();
      return;
    }

    audioEngine.playCommandSweep();
    setProjectName('');
    setProducerName('Arnesh Datta');
    setContactPhone('+91 9831272230');
    setWhatsappNumber('+91 9831272230');
    setSupportEmail('support@promptx.ai');
    setAppIdea('');
    setTargetAudience('Software Engineers & Web Developers');
    setThemeColor('Black (OLED Void)');
    setCustomPrimaryColor('#2563eb');
    setCustomAccentColor('#22d3ee');
    setCustomBgColor('#060b17');
    setColorMode('preset');
    setButtonStyle('Rounded Glow Pills');
    setButtonColor('Electric Sapphire Blue');
    setMenuItems('Home, Features, Workspace, Vault, Plans & Subscriptions, Developer API, Saved Projects, Control Center');
    setFreeTierLimit('4 Free Prompts / Generations');
    setFreeTierDuration('4 Uses / Lifetime');
    setPricingPlans('Weekly: ₹199, Monthly: ₹499, Yearly: ₹2,999, Lifetime: ₹15,000');
    setTargetUpiVpa('9831272230@ybl (GPay / PhonePe / Paytm)');
    setTargetPlatform('Bolt.new AI Engine');
    setApiEngine('Google Gemini 2.5 Flash / Pro API');
    setApiKey('');
    setRequiredFeatures('3-Zone Header, Control Center Admin Table, User Auth Modal, Spatial Web Audio API SFX, HTML5 Canvas Particle Engine, UPI Payment Gateway');
    setFooterCopyright('© 2026 PromptX AI by Aftoid Productions. All Rights Reserved.');
    setQuestionIndex(1);
    setIsWizardOpen(true);
  };

  const handleCopyPrompt = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    audioEngine.playHoverClick();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyLogoSvg = (id: string, svg: string) => {
    navigator.clipboard.writeText(svg);
    setCopiedLogoId(id);
    audioEngine.playHoverClick();
    setTimeout(() => setCopiedLogoId(null), 2000);
  };

  const handleDownloadLogo = (projectName: string, svgContent: string) => {
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}_logo.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    audioEngine.playHoverClick();
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    audioEngine.playHoverClick();
  };

  const handlePrevQuestion = () => {
    audioEngine.playHoverClick();
    setQuestionIndex((prev) => Math.max(1, prev - 1));
  };

  const handleNextQuestion = () => {
    // Validation for key required fields before advancing
    if (questionIndex === 1 && !projectName.trim()) return;
    if (questionIndex === 6 && !appIdea.trim()) return;

    audioEngine.playHoverClick();
    if (questionIndex < 20) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      analyzeAndGenerateProject();
    }
  };

  // Preset Palettes List
  const presetPalettes = [
    {
      id: 'Black (OLED Void)',
      label: '🖤 Void Black & Sapphire',
      desc: 'OLED Void Dark with Sapphire Blue & Neon Cyan highlights',
      primary: '#2563eb',
      accent: '#38bdf8',
      bg: '#02040a',
    },
    {
      id: 'Gold (Luxury Apex)',
      label: '⚡ Cyberpunk Gold & Obsidian',
      desc: 'High-value luxury gold & dark amber obsidian glow',
      primary: '#f59e0b',
      accent: '#fef08a',
      bg: '#0d0902',
    },
    {
      id: 'Blue (Electric Sapphire)',
      label: '💙 Electric Sapphire & Cyan',
      desc: 'Deep midnight navy with bright electric cyan halos',
      primary: '#0284c7',
      accent: '#22d3ee',
      bg: '#060e24',
    },
    {
      id: 'Purple (Quantum AI)',
      label: '💜 Quantum AI Deep Purple',
      desc: 'Neural AI deep violet with magenta laser accents',
      primary: '#9333ea',
      accent: '#f0abfc',
      bg: '#0c061a',
    },
    {
      id: 'Green (Matrix Emerald)',
      label: '💚 Matrix Emerald Green',
      desc: 'Cybernetic dark green with mint telemetry lines',
      primary: '#059669',
      accent: '#34d399',
      bg: '#02140d',
    },
    {
      id: 'Red (Crimson Neon)',
      label: '🔥 Crimson Red & Charcoal',
      desc: 'High-intensity crimson red with hot amber sparks',
      primary: '#dc2626',
      accent: '#f87171',
      bg: '#120406',
    },
    {
      id: 'Frost (Ice Blue)',
      label: '🧊 Frosted Ice Blue',
      desc: 'Cool slate backdrop with icy cyan glow borders',
      primary: '#3b82f6',
      accent: '#93c5fd',
      bg: '#08121e',
    },
  ];

  // AI Master Analysis Logic based on all 20 questionnaire responses
  const analyzeAndGenerateProject = () => {
    setIsAnalyzing(true);
    audioEngine.playCommandSweep();

    setTimeout(() => {
      const recPlatform = targetPlatform.trim() || 'Bolt.new AI Engine';
      
      const primaryHex = colorMode === 'custom' ? customPrimaryColor : (presetPalettes.find(p => p.id === themeColor)?.primary || '#2563eb');
      const accentHex = colorMode === 'custom' ? customAccentColor : (presetPalettes.find(p => p.id === themeColor)?.accent || '#22d3ee');
      const bgHex = colorMode === 'custom' ? customBgColor : (presetPalettes.find(p => p.id === themeColor)?.bg || '#080d1a');

      // Generate App Logo SVG
      const generatedLogo = generateAppLogoSvg(projectName, primaryHex, accentHex, bgHex);

      const generatedPromptText = `<identity>
# Professional Machine Readable Prompt Directive & Full-Stack Architecture Spec
You are acting as the Lead Software Architect building a complete application on: "${recPlatform}".
Engineered for Project Name: "${projectName || 'My Custom Web Application'}"

## 1. App Vision, Contact & Owner Metadata
- Application Purpose & Description: "${appIdea || 'Build a full-featured web application.'}"
- Producer / Owner Name: ${producerName || 'Arnesh Datta'}
- Contact Phone: ${contactPhone || '+91 9831272230'}
- WhatsApp Support Number: ${whatsappNumber || '+91 9831272230'}
- Official Support Email: ${supportEmail || 'support@promptx.ai'}
- Target Audience & Persona: ${targetAudience}
- Core Directive: Eliminate manual prompt typing fatigue. Provide a 100% complete, turn-key application build spec.
</identity>

<brand_and_visual_identity>
## 2. Visual Theme Palette & Color Math
- Theme Preset: ${themeColor}
- Primary Accent Hex: ${primaryHex}
- Highlight Accent Hex: ${accentHex}
- Base Background Hex: ${bgHex}
- Primary Button Style: ${buttonStyle} with ${buttonColor} accent.
- Container Surfaces: Translucent dark cards with glassmorphic backdrop-blur and hairline borders.
- Top Header Bar: 3-Zone layout with glowing brand wordmark, nav links (${menuItems}), and CTA action button.
- Custom Brand Logo Vector Spec: Integrated glowing 3D vector emblem with brand initials and wordmark.
- Tagline: "Precision AI Web Application Engine"
- Executive Subtitle: "PROMPTX AI • Executive Producer: ${producerName || 'Arnesh Datta'} • Contact: ${contactPhone || '9831272230'}"
</brand_and_visual_identity>

<user_access_limits_and_pricing_gateway>
## 3. End-User Free Tier Limits & Subscription Gateway Specs
- Free Tier Usage Limit: ${freeTierLimit}
- Free Tier Trial Duration: ${freeTierDuration}
- Paid Subscription Plans & Prices: ${pricingPlans}
- Payment Gateway & Target UPI VPA ID: ${targetUpiVpa}
</user_access_limits_and_pricing_gateway>

<technical_architecture_and_compulsory_features>
## 4. Technical Stack & Compulsory Features
- Target Execution Platform: ${recPlatform}
- Preferred AI Engine: ${apiEngine}
- Required Features Checklist: ${requiredFeatures}
- Header Navigation Menu: ${menuItems}
- Footer Copyright Notice: ${footerCopyright}
- Code Quality Rules: 0 errors, full TypeScript type safety, responsive layout down to mobile width, active state handlers for all interactive buttons.
</technical_architecture_and_compulsory_features>`;

      const newProject: UserProject = {
        id: 'proj_' + Date.now(),
        name: projectName || 'Untitled Project',
        appIdea: appIdea || 'Custom Application',
        themeColor: colorMode === 'custom' ? `Custom Palette (${primaryHex})` : themeColor,
        buttonStyle,
        businessModel: pricingPlans,
        budgetTier: freeTierLimit,
        recommendedPlatform: recPlatform,
        apiEngine,
        hasApiKey: !!apiKey.trim(),
        platformReason: `Generated via PromptX 20-Question Questionnaire for ${recPlatform}`,
        generatedPrompt: generatedPromptText,
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        producerName,
        contactPhone,
        whatsappNumber,
        supportEmail,
        logoSvg: generatedLogo,
        primaryColor: primaryHex,
        accentColor: accentHex,
        bgColor: bgHex,
      };

      setProjects((prev) => [newProject, ...prev]);
      setActiveViewProject(newProject);

      if (user?.email) {
        const result = incrementUserPromptCount(user.email);
        if (result.triggerReview && onTriggerReviewModal) {
          setTimeout(() => onTriggerReviewModal(), 1000);
        }
      }

      setIsAnalyzing(false);
      setIsWizardOpen(false);
    }, 1200);
  };

  // Helper to render current single question
  const renderSingleQuestion = () => {
    switch (questionIndex) {
      case 1:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Enter your Application or Project Name *
            </label>
            <input
              type="text"
              required
              autoFocus
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g. PromptX AI, FinoCat AI, Tourbillon Studio"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-cyan-500/40 focus:border-cyan-400 focus:outline-none shadow-inner"
            />
            <p className="text-xs text-slate-400 font-normal">
              This title will be used for your app header, brand wordmark, and custom generated logo.
            </p>
          </div>
        );

      case 2:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Lead Owner or Producer Name
            </label>
            <input
              type="text"
              autoFocus
              value={producerName}
              onChange={(e) => setProducerName(e.target.value)}
              placeholder="e.g. Arnesh Datta"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Used in the application footer copyright notice and producer credit card.
            </p>
          </div>
        );

      case 3:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Primary Contact Phone Number
            </label>
            <input
              type="text"
              autoFocus
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="e.g. +91 9831272230"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none font-mono"
            />
            <p className="text-xs text-slate-400 font-normal">
              Displayed on contact buttons or official developer inquiry panels.
            </p>
          </div>
        );

      case 4:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              WhatsApp Customer Support Number
            </label>
            <input
              type="text"
              autoFocus
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="e.g. +91 9831272230"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none font-mono"
            />
            <p className="text-xs text-slate-400 font-normal">
              Enables 1-click floating WhatsApp customer support triggers on your generated website.
            </p>
          </div>
        );

      case 5:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Official Customer Support Email
            </label>
            <input
              type="email"
              autoFocus
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              placeholder="e.g. support@promptx.ai"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Used for contact forms and official email notifications.
            </p>
          </div>
        );

      case 6:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Describe your Website Idea & Core Concept *
            </label>
            <textarea
              rows={4}
              required
              autoFocus
              value={appIdea}
              onChange={(e) => setAppIdea(e.target.value)}
              placeholder="Explain in plain words what your application does, key sections, and what users can do..."
              className="w-full p-4 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-cyan-500/40 focus:border-cyan-400 focus:outline-none resize-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Be as detailed as you like! Our engine automatically converts this into machine-readable prompt specifications.
            </p>
          </div>
        );

      case 7:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Target Audience & User Persona
            </label>
            <input
              type="text"
              autoFocus
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Software Engineers, E-Commerce Shoppers, Traders, Fitness Enthusiasts"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Helps tailor tone of voice, copy style, and CTA buttons to your target market.
            </p>
          </div>
        );

      case 8:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-black text-white block">
                Visual Theme Palette & Color Combination
              </label>
              
              {/* Toggle Preset vs Custom */}
              <div className="flex items-center bg-[#030612] p-1 rounded-xl border border-white/10 text-xs">
                <button
                  type="button"
                  onClick={() => setColorMode('preset')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    colorMode === 'preset' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'
                  }`}
                >
                  Presets
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('custom')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    colorMode === 'custom' ? 'bg-amber-400 text-slate-950 font-black' : 'text-slate-400'
                  }`}
                >
                  Custom Colors
                </button>
              </div>
            </div>

            {colorMode === 'preset' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
                {presetPalettes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setThemeColor(item.id);
                      setCustomPrimaryColor(item.primary);
                      setCustomAccentColor(item.accent);
                      setCustomBgColor(item.bg);
                      audioEngine.playHoverClick();
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      themeColor === item.id && colorMode === 'preset'
                        ? 'bg-blue-950/90 border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                        : 'bg-[#040711] border-white/10 text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="font-extrabold text-xs text-white">{item.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                    </div>
                    <div className="flex items-center space-x-1 shrink-0 pl-2">
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: item.bg }} />
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: item.primary }} />
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: item.accent }} />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#040711] border border-amber-500/40 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="space-y-1.5">
                    <label className="text-amber-300 font-bold block">Primary Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={customPrimaryColor}
                        onChange={(e) => setCustomPrimaryColor(e.target.value)}
                        className="w-9 h-9 rounded-lg border-0 cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={customPrimaryColor}
                        onChange={(e) => setCustomPrimaryColor(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#080d1a] text-white font-mono font-bold text-xs border border-white/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-amber-300 font-bold block">Accent Color</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={customAccentColor}
                        onChange={(e) => setCustomAccentColor(e.target.value)}
                        className="w-9 h-9 rounded-lg border-0 cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={customAccentColor}
                        onChange={(e) => setCustomAccentColor(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#080d1a] text-white font-mono font-bold text-xs border border-white/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-amber-300 font-bold block">Background Base</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={customBgColor}
                        onChange={(e) => setCustomBgColor(e.target.value)}
                        className="w-9 h-9 rounded-lg border-0 cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={customBgColor}
                        onChange={(e) => setCustomBgColor(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#080d1a] text-white font-mono font-bold text-xs border border-white/10"
                      />
                    </div>
                  </div>
                </div>

                {/* Custom Color Swatch Live Preview */}
                <div
                  className="p-3.5 rounded-xl border flex items-center justify-between"
                  style={{ backgroundColor: customBgColor, borderColor: customAccentColor + '60' }}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-black" style={{ color: customAccentColor }}>
                      LIVE PALETTE PREVIEW
                    </div>
                    <div className="text-[11px] font-bold text-white">
                      Custom Palette Theme Surface
                    </div>
                  </div>
                  <button
                    type="button"
                    className="py-1.5 px-4 rounded-lg font-black text-xs text-white shadow-md"
                    style={{ backgroundColor: customPrimaryColor }}
                  >
                    Custom Button
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      case 9:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Button Shape & Geometry Style
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'Rounded Glow Pills', label: '💊 Rounded Glow Pills', desc: 'Fully rounded pill shapes with saturated hover glows' },
                { id: 'Sharp Cyber Borders', label: '⚡ Sharp Cyber Borders', desc: 'Angled cybernetic edges with hairline neon borders' },
                { id: 'Glassmorphic Frosted', label: '🧊 Glassmorphic Frosted', desc: 'Translucent glass surfaces with backdrop blurring' },
                { id: 'Soft Matte Neomorphic', label: '🔳 Soft Matte Neomorphic', desc: 'Tactile matte dark surfaces with inner shadows' },
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => {
                    setButtonStyle(style.id);
                    audioEngine.playHoverClick();
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    buttonStyle === style.id
                      ? 'bg-blue-950/90 border-cyan-400 text-cyan-200 shadow-lg'
                      : 'bg-[#040711] border-white/10 text-slate-300'
                  }`}
                >
                  <div className="font-extrabold text-xs text-white">{style.label}</div>
                  <div className="text-[10px] text-slate-400 mt-1 leading-relaxed">{style.desc}</div>
                </button>
              ))}
            </div>
          </div>
        );

      case 10:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Primary Button Accent Highlight Color
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Electric Sapphire Blue',
                'Neon Cyan Glow',
                'Matrix Emerald Green',
                'Quantum Purple',
                'Amber Gold',
                'Crimson Laser Red',
              ].map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    setButtonColor(color);
                    audioEngine.playHoverClick();
                  }}
                  className={`p-3 rounded-xl border text-left font-bold text-xs transition-all cursor-pointer ${
                    buttonColor === color
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-[#040711] border-white/10 text-slate-300'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        );

      case 11:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Header Navigation Menu Bar Items
            </label>
            <input
              type="text"
              autoFocus
              value={menuItems}
              onChange={(e) => setMenuItems(e.target.value)}
              placeholder="e.g. Home, Features, Workspace, Vault, Plans & Subscriptions, API, Control Center"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Separate menu links with commas. They will automatically be formatted into a 3-zone header bar.
            </p>
          </div>
        );

      case 12:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Free Tier Usage Limit per User
            </label>
            <input
              type="text"
              autoFocus
              value={freeTierLimit}
              onChange={(e) => setFreeTierLimit(e.target.value)}
              placeholder="e.g. 4 Free Prompts / Generations"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Defines how many free trials guest users get before seeing subscription modals.
            </p>
          </div>
        );

      case 13:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Free Tier Duration or Reset Interval
            </label>
            <input
              type="text"
              autoFocus
              value={freeTierDuration}
              onChange={(e) => setFreeTierDuration(e.target.value)}
              placeholder="e.g. 4 Uses / Lifetime OR 10 Requests / Day"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Specify if limits reset daily, monthly, or apply for a one-time trial.
            </p>
          </div>
        );

      case 14:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Paid Subscription Plans & Pricing
            </label>
            <input
              type="text"
              autoFocus
              value={pricingPlans}
              onChange={(e) => setPricingPlans(e.target.value)}
              placeholder="e.g. Weekly: ₹199, Monthly: ₹499, Yearly: ₹2,999, Lifetime: ₹15,000"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Used to generate high-conversion pricing cards and plan comparison tables.
            </p>
          </div>
        );

      case 15:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Payment Gateway & Target UPI VPA ID
            </label>
            <input
              type="text"
              autoFocus
              value={targetUpiVpa}
              onChange={(e) => setTargetUpiVpa(e.target.value)}
              placeholder="e.g. 9831272230@ybl (GPay / PhonePe / Paytm)"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Enables 1-click UPI QR Code modal triggers and direct payments on your website.
            </p>
          </div>
        );

      case 16:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Target Web Development Platform *
            </label>
            <input
              type="text"
              required
              autoFocus
              value={targetPlatform}
              onChange={(e) => setTargetPlatform(e.target.value)}
              placeholder="Type your target platform e.g. Bolt.new, v0.dev, Lovable..."
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-cyan-500/40 focus:border-cyan-400 focus:outline-none shadow-inner"
            />
            
            <div className="pt-1 flex flex-wrap gap-1.5">
              <span className="text-[10px] text-slate-400 font-mono self-center">RECOMMENDED:</span>
              {[
                'Bolt.new AI Engine',
                'v0.dev Component Injector',
                'Lovable.dev SaaS Engine',
                'Claude Artifacts Sandbox',
                'Cursor / Windsurf IDE',
                'Google AI Studio Applet',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setTargetPlatform(chip);
                    audioEngine.playHoverClick();
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                    targetPlatform === chip
                      ? 'bg-cyan-500 text-slate-950 font-black'
                      : 'bg-[#040711] text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        );

      case 17:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Preferred AI Model Engine Architecture
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Google Gemini 2.5 Flash / Pro API',
                'OpenAI GPT-4o API',
                'Anthropic Claude 3.5 Sonnet API',
                'Server Proxy Default',
              ].map((engine) => (
                <button
                  key={engine}
                  type="button"
                  onClick={() => {
                    setApiEngine(engine);
                    audioEngine.playHoverClick();
                  }}
                  className={`p-3 rounded-xl border text-left font-bold text-xs transition-all cursor-pointer ${
                    apiEngine === engine
                      ? 'bg-blue-950/90 border-cyan-400 text-cyan-200 shadow-md'
                      : 'bg-[#040711] border-white/10 text-slate-300'
                  }`}
                >
                  {engine}
                </button>
              ))}
            </div>
          </div>
        );

      case 18:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Custom API Key or Default Server Proxy
            </label>
            <input
              type="password"
              autoFocus
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Leave blank to use Server Proxy ENV"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              If left blank, PromptX will configure default server-side API proxy environment variables.
            </p>
          </div>
        );

      case 19:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Compulsory Features Checklist
            </label>
            <textarea
              rows={3}
              autoFocus
              value={requiredFeatures}
              onChange={(e) => setRequiredFeatures(e.target.value)}
              placeholder="e.g. 3-Zone Header, Control Center Admin Table, User Auth, Web Audio SFX..."
              className="w-full p-4 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none resize-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Comma-separated list of mandatory features that MUST be included in the prompt spec.
            </p>
          </div>
        );

      case 20:
        return (
          <div className="space-y-3">
            <label className="text-sm font-black text-white block">
              Footer Copyright & Executive Producer Notice
            </label>
            <input
              type="text"
              autoFocus
              value={footerCopyright}
              onChange={(e) => setFooterCopyright(e.target.value)}
              placeholder="e.g. © 2026 PromptX AI by Aftoid Productions. All Rights Reserved."
              className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
            />
            <p className="text-xs text-slate-400 font-normal">
              Final question! Click 'GENERATE PREMIUM PROMPT & LOGO' below to launch compilation.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  const getQuestionCategory = (idx: number) => {
    if (idx <= 5) return '1. APP IDENTITY & CONTACT';
    if (idx <= 10) return '2. CONCEPT & VISUAL DESIGN';
    if (idx <= 15) return '3. ACCESS & SUBSCRIPTION GATEWAY';
    return '4. PLATFORM & TECH REQUIREMENTS';
  };

  return (
    <div className="relative min-h-screen bg-mesh-gold cyber-grid-gold pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 font-bold">
      
      {/* Top Banner Box */}
      <div className="glass-gold-card rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_30px_70px_rgba(0,0,0,0.9)] border border-cyan-500/30">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-widest font-black">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>PROMPTX HUB // QUESTIONNAIRE PROCESS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              GENERATE YOUR FIRST PREMIUM PROMPT
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-bold leading-relaxed">
              Step through our 20-Question Guided Builder to compile custom 200+ word machine-readable prompt specifications and dynamic 3D logo vectors for Bolt.new, v0, Lovable, and AI Studio.
            </p>
          </div>

          <button
            onClick={handleOpenWizard}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all cursor-pointer shrink-0"
          >
            <FolderPlus className="w-4 h-4 stroke-[2.5]" />
            <span>CREATE NEW PROJECT</span>
          </button>
        </div>

        {/* User Free Prompt Limits Banner */}
        {user && user.plan === 'free' && (
          <div className="p-3.5 rounded-2xl bg-[#081126] border border-amber-500/40 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center space-x-2 text-amber-300 font-bold">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>FREE TIER PROMPTS: <strong className="text-white font-black">{user.promptsUsed} / 4 USED</strong></span>
            </div>
            {user.promptsUsed >= 4 ? (
              <button
                onClick={() => {
                  if (onOpenPaymentModal) onOpenPaymentModal();
                }}
                className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-[11px] hover:brightness-110 cursor-pointer shadow"
              >
                UPGRADE TIER
              </button>
            ) : (
              <span className="text-cyan-300 font-bold text-[11px]">
                {4 - user.promptsUsed} Free Generations Remaining
              </span>
            )}
          </div>
        )}
      </div>

      {/* Projects List Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-slate-200 tracking-wide flex items-center space-x-2">
          <span>Saved Projects & Generated Prompts</span>
          <span className="text-xs font-mono text-cyan-400">({projects.length})</span>
        </h2>

        {projects.length === 0 ? (
          <div className="p-10 rounded-3xl bg-[#050918] border border-white/10 text-center space-y-3">
            <Code2 className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-black text-white">No Projects Generated Yet</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Click 'CREATE NEW PROJECT' above to walk through the 20-Question Builder and generate your first full-stack application prompt spec.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-[#060b19] border border-blue-500/30 hover:border-cyan-400/60 transition-all space-y-4 shadow-xl relative group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-400/40 flex items-center justify-center text-cyan-300 font-black text-sm shrink-0">
                      PX
                    </div>
                    <div>
                      <h3 className="font-black text-white text-base leading-tight">{p.name}</h3>
                      <p className="text-[11px] text-amber-400 font-bold mt-0.5">{p.recommendedPlatform}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteProject(p.id)}
                    className="p-1.5 rounded-lg bg-white/5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                    title="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 font-normal leading-relaxed">
                  {p.appIdea}
                </p>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[10px]">{p.createdAt}</span>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleCopyPrompt(p.id, p.generatedPrompt)}
                      className="px-3 py-1.5 rounded-xl bg-[#0c152e] border border-blue-500/40 text-cyan-300 hover:text-white font-bold text-xs flex items-center space-x-1 transition-all cursor-pointer shadow-md"
                    >
                      {copiedId === p.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === p.id ? 'Copied Spec' : 'Copy Spec'}</span>
                    </button>

                    {onOpenWorkspaceWithPrompt && (
                      <button
                        onClick={() => onOpenWorkspaceWithPrompt(p.generatedPrompt)}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-1 transition-all cursor-pointer shadow-md"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Open Workspace</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SINGLE QUESTION AT A TIME WIZARD MODAL WITH HEAVY BACKDROP BLUR */}
      {isWizardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl font-sans">
          
          <div className="relative w-full max-w-xl bg-[#070c1e] border border-cyan-500/40 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(34,211,238,0.3)] overflow-hidden text-slate-100 font-sans">
            
            {/* Top Cyan Glowing Line */}
            <div className="h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-400" />

            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 bg-[#091026] flex items-center justify-between">
              <div>
                <div className="text-[10px] font-mono font-black text-cyan-400 uppercase tracking-widest">
                  {getQuestionCategory(questionIndex)}
                </div>
                <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
                  QUESTION {questionIndex} OF 20 • {Math.round((questionIndex / 20) * 100)}% COMPLETE
                </h3>
              </div>

              {/* Exit Questionnaire Button in Top Left / Right */}
              <button
                onClick={() => {
                  audioEngine.playHoverClick();
                  setIsWizardOpen(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white font-extrabold text-xs transition-colors cursor-pointer flex items-center space-x-1"
              >
                <X className="w-4 h-4" />
                <span>EXIT</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-[#030612]">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-400 transition-all duration-300"
                style={{ width: `${(questionIndex / 20) * 100}%` }}
              />
            </div>

            {/* Modal Content / Active Question */}
            <div className="p-6 sm:p-8 min-h-[220px] flex flex-col justify-center">
              {isAnalyzing ? (
                <div className="text-center py-8 space-y-4">
                  <Sparkles className="w-12 h-12 text-cyan-400 animate-spin mx-auto" />
                  <h4 className="text-lg font-black text-white">Compiling Professional Specification...</h4>
                  <p className="text-xs text-slate-400 font-bold">
                    Analyzing 20 questions and compiling dynamic vector SVG logo...
                  </p>
                </div>
              ) : (
                renderSingleQuestion()
              )}
            </div>

            {/* Modal Footer Controls */}
            {!isAnalyzing && (
              <div className="p-4 sm:p-5 border-t border-white/10 bg-[#050917] flex items-center justify-between">
                <button
                  onClick={handlePrevQuestion}
                  disabled={questionIndex === 1}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
                    questionIndex === 1
                      ? 'opacity-30 cursor-not-allowed bg-white/5 text-slate-500'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>PREVIOUS QUESTION</span>
                </button>

                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 hover:brightness-110 text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
                >
                  <span>{questionIndex === 20 ? 'GENERATE PREMIUM PROMPT' : 'NEXT QUESTION'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
