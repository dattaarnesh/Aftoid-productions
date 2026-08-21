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
  Image as ImageIcon,
  Video,
  Megaphone,
  FileText,
  Terminal,
  BarChart3,
  Globe,
  Eye,
  Crown,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { incrementUserPromptCount, UserProfile } from '../services/userService';

export type PromptDomain = 'website' | 'image' | 'video' | 'advertisement' | 'content' | 'code' | 'pitch';

export interface UserProject {
  id: string;
  name: string;
  domain: PromptDomain;
  domainLabel: string;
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

  <rect width="400" height="400" rx="60" fill="url(#logoBg)" stroke="${accentColor}" stroke-opacity="0.35" stroke-width="3" />
  <circle cx="200" cy="180" r="110" fill="url(#logoGlow)" filter="url(#neonBlur)" />
  <rect x="115" y="95" width="170" height="170" rx="36" fill="url(#logoPrimary)" transform="rotate(45 200 180)" />
  <rect x="125" y="105" width="150" height="150" rx="28" fill="${bgColor}" transform="rotate(45 200 180)" stroke="${accentColor}" stroke-width="3" />

  <text x="200" y="182" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="64" fill="#ffffff" text-anchor="middle" dominant-baseline="central" letter-spacing="2">
    ${initials}
  </text>
  <text x="200" y="325" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="22" fill="${accentColor}" text-anchor="middle" letter-spacing="3">
    ${name.toUpperCase().substring(0, 20)}
  </text>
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
  const [questionIndex, setQuestionIndex] = useState<number>(1);

  // ADAPTIVE QUESTIONNAIRE INPUT STATES
  // Q1: Prompt Purpose Domain
  const [promptDomain, setPromptDomain] = useState<PromptDomain>('website');

  // Q2: Target Platform / Builder / Model
  const [targetPlatform, setTargetPlatform] = useState<string>('Bolt.new AI Engine');

  // Common Meta
  const [projectName, setProjectName] = useState('');
  const [producerName, setProducerName] = useState('Arnesh Datta');
  const [contactPhone, setContactPhone] = useState('+91 9831272230');
  const [whatsappNumber, setWhatsappNumber] = useState('+91 9831272230');
  const [supportEmail, setSupportEmail] = useState('support@promptx.ai');
  const [appIdea, setAppIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('Software Engineers & Web Developers');

  // Website Specs
  const [themeColor, setThemeColor] = useState<string>('Black (OLED Void)');
  const [customPrimaryColor, setCustomPrimaryColor] = useState<string>('#2563eb');
  const [customAccentColor, setCustomAccentColor] = useState<string>('#22d3ee');
  const [customBgColor, setCustomBgColor] = useState<string>('#060b17');
  const [colorMode, setColorMode] = useState<'preset' | 'custom'>('preset');
  const [buttonStyle, setButtonStyle] = useState<string>('Rounded Glow Pills');
  const [buttonColor, setButtonColor] = useState<string>('Electric Sapphire Blue');
  const [menuItems, setMenuItems] = useState<string>(
    'Home, Features, Workspace, Vault, Plans & Subscriptions, Developer API, Saved Projects, Control Center'
  );
  const [freeTierLimit, setFreeTierLimit] = useState<string>('4 Free Prompts / Generations');
  const [freeTierDuration, setFreeTierDuration] = useState<string>('4 Uses / Lifetime');
  const [pricingPlans, setPricingPlans] = useState<string>(
    'Weekly: ₹199, Monthly: ₹499, Yearly: ₹2,999, Lifetime: ₹15,000'
  );
  const [targetUpiVpa, setTargetUpiVpa] = useState<string>('9831272230@ybl (GPay / PhonePe / Paytm)');
  const [apiEngine, setApiEngine] = useState<string>('Google Gemini 2.5 Flash / Pro API');
  const [requiredFeatures, setRequiredFeatures] = useState<string>(
    '3-Zone Header, Control Center Admin Table, User Auth Modal, Spatial Web Audio API SFX, HTML5 Canvas Particle Engine, UPI Payment Gateway'
  );

  // Image Specs
  const [imageStyle, setImageStyle] = useState('Photorealistic 8K Cinematic');
  const [imageLighting, setImageLighting] = useState('Golden Hour Volumetric Softbox');
  const [imageAspect, setImageAspect] = useState('16:9 Landscape');
  const [imageNegative, setImageNegative] = useState('text, watermark, low quality, blurry, extra limbs, distorted');

  // Video Specs
  const [videoAction, setVideoAction] = useState('Cinematic slow pan across futuristic neon city skyline');
  const [videoCamera, setVideoCamera] = useState('Smooth 4K Drone Flyover with Orbit Motion');
  const [videoMood, setVideoMood] = useState('24fps Cyberpunk Neon Grain & Volumetric Fog');
  const [videoDuration, setVideoDuration] = useState('10 Seconds Loop • 16:9 Widescreen');

  // Ads Specs
  const [adUvp, setAdUvp] = useState('Instant 1-Click AI Prompt Engineering with Zero Token Waste');
  const [adPainPoint, setAdPainPoint] = useState('Tired of spending hours typing long prompts and getting faulty code or ugly designs?');
  const [adFramework, setAdFramework] = useState('AIDA (Attention, Interest, Desire, Action)');
  const [adOffer, setAdOffer] = useState('Get 50% Off Lifetime Pro Access • Use Code PROMPTX50');

  // Content Specs
  const [contentKeywords, setContentKeywords] = useState('AI prompt engineering, best web prompt generators 2026, Bolt.new prompts');
  const [contentTone, setContentTone] = useState('Authoritative, Technical & Highly Engaging');
  const [contentFormat, setContentFormat] = useState('2000-Word In-Depth SEO Guide with Code Snippets & Bullet Summaries');

  // Code Specs
  const [codeLanguage, setCodeLanguage] = useState('TypeScript / React + Express API');
  const [codeIoSpec, setCodeIoSpec] = useState('JSON Payload input -> Real-time streaming response with error telemetry');
  const [codeConstraints, setCodeConstraints] = useState('100% Type Safe, Zero any types, Clean Error Handling & Retry Logic');

  // Pitch Specs
  const [pitchMarketSize, setPitchMarketSize] = useState('$15B Global AI Prompt & Developer Tools Market');
  const [pitchMoat, setPitchMoat] = useState('Proprietary Adaptive 20-Question Prompt Synthesizer & Spatial Web Audio UX');
  const [pitchFinancials, setPitchFinancials] = useState('Seeking $500K Seed Investment for 10x Scaling & GPU Infrastructure');

  // Analyzing & Result States
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Dynamic Total Steps Calculation per Domain
  const getStepsCountForDomain = (dom: PromptDomain): number => {
    switch (dom) {
      case 'website': return 10;
      case 'image': return 8;
      case 'video': return 8;
      case 'advertisement': return 8;
      case 'content': return 7;
      case 'code': return 7;
      case 'pitch': return 7;
      default: return 8;
    }
  };

  const maxSteps = getStepsCountForDomain(promptDomain);

  // Dynamic Builders / Models per Domain
  const getPlatformsForDomain = (dom: PromptDomain): string[] => {
    switch (dom) {
      case 'website':
        return [
          'Bolt.new AI Engine',
          'Google AI Studio Applets',
          'Lovable.dev Studio',
          'v0 by Vercel Component Injector',
          'Claude Artifacts Sandbox',
          'Replit AI & Replit Agent',
          'Cursor AI IDE',
          'Windsurf AI (Codeium)',
          'Webflow AI Platform',
        ];
      case 'image':
        return [
          'Midjourney v6.1',
          'DALL-E 3 (OpenAI)',
          'Flux.1 Pro / Schnell (Black Forest Labs)',
          'Stable Diffusion 3.5 Large / XL',
          'Ideogram 2.0 (Typography & Logos)',
          'Leonardo.ai Photoreal',
          'Adobe Firefly Image 3',
        ];
      case 'video':
        return [
          'Runway Gen-3 Alpha Turbo',
          'OpenAI Sora Video Engine',
          'Luma Dream Machine 1.5',
          'Pika 1.5 Motion FX',
          'Kling AI 1.5 (Kuaishou)',
          'Haiper AI Video Engine',
          'Minimax Video-01',
        ];
      case 'advertisement':
        return [
          'Meta Ads Manager & AI Creator',
          'Google Search & Display Ads Engine',
          'Copy.ai Marketing Automation',
          'ChatGPT-4o Marketing Specialist',
          'Claude 3.5 Sonnet Copywriter',
          'Jasper AI Enterprise Copy',
          'AdCreative.ai Performance Engine',
        ];
      case 'content':
        return [
          'Claude 3.5 Sonnet (Anthropic)',
          'ChatGPT-4o (OpenAI)',
          'Google Gemini 2.5 Pro',
          'Notion AI Writer',
          'Jasper Content Engine',
        ];
      case 'code':
        return [
          'Claude 3.5 Sonnet Code Architect',
          'Cursor AI IDE (Cascade / Agent)',
          'GitHub Copilot Workspace',
          'Google Gemini 2.5 Flash API',
          'DeepSeek V3 / R1 Reasoner',
        ];
      case 'pitch':
        return [
          'ChatGPT-4o Pitch Executive',
          'Claude 3.5 Sonnet Strategist',
          'Pitch.com AI Deck Builder',
          'Beautiful.ai Deck Creator',
        ];
      default:
        return ['Google AI Studio Applets', 'ChatGPT-4o', 'Claude 3.5 Sonnet'];
    }
  };

  const handleOpenWizard = (initialDomain: PromptDomain = 'website') => {
    if (!user) {
      onOpenLogin();
      return;
    }

    if (!user.isAdmin && user.plan === 'free' && user.promptsUsed >= 4) {
      if (onOpenPaymentModal) onOpenPaymentModal();
      return;
    }

    audioEngine.playCommandSweep();
    setPromptDomain(initialDomain);
    const platforms = getPlatformsForDomain(initialDomain);
    setTargetPlatform(platforms[0] || 'Bolt.new AI Engine');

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
    setQuestionIndex(1);
    setIsWizardOpen(true);
  };

  const handleCopyPrompt = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    audioEngine.playHoverClick();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrevQuestion = () => {
    audioEngine.playHoverClick();
    setQuestionIndex((prev) => Math.max(1, prev - 1));
  };

  const handleNextQuestion = () => {
    audioEngine.playHoverClick();

    if (questionIndex < maxSteps) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      analyzeAndGenerateProject();
    }
  };

  const presetPalettes = [
    {
      id: 'Black (OLED Void)',
      label: '🖤 Void Black & Sapphire',
      primary: '#2563eb',
      accent: '#38bdf8',
      bg: '#02040a',
    },
    {
      id: 'Gold (Luxury Apex)',
      label: '⚡ Cyberpunk Gold & Obsidian',
      primary: '#f59e0b',
      accent: '#fef08a',
      bg: '#0d0902',
    },
    {
      id: 'Blue (Electric Sapphire)',
      label: '💙 Electric Sapphire & Cyan',
      primary: '#0284c7',
      accent: '#22d3ee',
      bg: '#060e24',
    },
    {
      id: 'Purple (Quantum AI)',
      label: '💜 Quantum AI Deep Purple',
      primary: '#9333ea',
      accent: '#f0abfc',
      bg: '#0c061a',
    },
  ];

  // AI Master Analysis Logic based on selected domain and options
  const analyzeAndGenerateProject = () => {
    setIsAnalyzing(true);
    audioEngine.playCommandSweep();

    setTimeout(() => {
      const recPlatform = targetPlatform.trim() || 'Google AI Studio Applets';
      const primaryHex = colorMode === 'custom' ? customPrimaryColor : (presetPalettes.find((p) => p.id === themeColor)?.primary || '#2563eb');
      const accentHex = colorMode === 'custom' ? customAccentColor : (presetPalettes.find((p) => p.id === themeColor)?.accent || '#22d3ee');
      const bgHex = colorMode === 'custom' ? customBgColor : (presetPalettes.find((p) => p.id === themeColor)?.bg || '#080d1a');

      const generatedLogo = generateAppLogoSvg(projectName, primaryHex, accentHex, bgHex);
      let generatedPromptText = '';

      if (promptDomain === 'website') {
        generatedPromptText = `<identity>
# Master Machine-Readable Web Application Spec
Engineered for Execution Platform: "${recPlatform}"
Project Name: "${projectName || 'My Custom Web Application'}"
- Application Purpose & Description: "${appIdea || 'Build a full-featured responsive web application.'}"
- Executive Producer: ${producerName || 'Arnesh Datta'}
- Contact Phone: ${contactPhone || '+91 9831272230'}
- WhatsApp Support: ${whatsappNumber || '+91 9831272230'}
- Support Email: ${supportEmail || 'support@promptx.ai'}
- Target Audience: ${targetAudience}
</identity>

<brand_and_visual_identity>
## Visual Theme & Color System
- Theme Preset: ${themeColor}
- Accent Hex: ${primaryHex} / ${accentHex}
- Base Background: ${bgHex}
- Button Design: ${buttonStyle} with ${buttonColor} accent
- Layout & Navigation: 3-Zone Header Bar, Menu (${menuItems})
</brand_and_visual_identity>

<user_access_limits_and_pricing_gateway>
## Subscription & Payment Specs
- Free Tier Limits: ${freeTierLimit} (${freeTierDuration})
- Pricing Tiers: ${pricingPlans}
- Target UPI VPA: ${targetUpiVpa}
</user_access_limits_and_pricing_gateway>

<compulsory_features>
## Core Features & AI Engine
- Preferred AI Model: ${apiEngine}
- Required Features Checklist: ${requiredFeatures}
- Production Standard: 100% bug-free TypeScript code, zero placeholder text, responsive mobile width layout.
</compulsory_features>`;
      } else if (promptDomain === 'image') {
        generatedPromptText = `<image_generation_prompt>
# Master 3D / Photorealistic Image Generation Directive
Target Generator Engine: "${recPlatform}"
Subject / Scene Name: "${projectName || 'Cybernetic Vision'}"

## Core Visual Scene Description
"${appIdea || 'A breathtaking cinematic masterpiece with intricate details.'}"

## Art Style & Medium Specs
- Rendering Style: ${imageStyle}
- Lighting & Atmosphere: ${imageLighting}
- Aspect Ratio: ${imageAspect}
- Camera Lens & Focus: 85mm prime lens, f/1.4 aperture, shallow depth of field, sharp crisp focus on central subject.

## Quality & Model Execution Flags
- High-resolution 8k UHD render with subsurface scattering and realistic surface textures.
- Negative Constraints (Exclude): ${imageNegative}

## Ready-to-Paste Generator Prompt Syntax
/imagine prompt: ${appIdea}, ${imageStyle}, ${imageLighting}, ultra-detailed 8k, photorealistic, octane render --ar ${imageAspect.includes('16:9') ? '16:9' : imageAspect.includes('9:16') ? '9:16' : '1:1'} --v 6.1 --stylize 250 --no ${imageNegative}
</image_generation_prompt>`;
      } else if (promptDomain === 'video') {
        generatedPromptText = `<video_generation_prompt>
# Master AI Video & Motion Scene Spec
Target AI Video Generator: "${recPlatform}"
Video Project Title: "${projectName || 'Cinematic Promo Trailer'}"

## Scene Action & Narrative
"${appIdea || 'A high-impact cinematic scene with continuous fluid movement.'}"

## Motion & Camera Parameters
- Primary Action: ${videoAction}
- Camera Movement: ${videoCamera}
- Lighting & Atmosphere: ${videoMood}
- Render Specs: ${videoDuration}
- Audio / SFX Direction: Atmospheric spatial ambient sound design with synced cinematic swells.

## Prompt Directives for ${recPlatform}
High fidelity video generation, ultra-smooth motion interpolation, realistic physics, 4K HDR color grade, photorealistic cinematic lighting, sharp motion blur.
</video_generation_prompt>`;
      } else if (promptDomain === 'advertisement') {
        generatedPromptText = `<ad_campaign_prompt>
# High-Converting Advertisement & Copywriting Directive
Target Marketing Platform / AI Copywriter: "${recPlatform}"
Campaign / Product Name: "${projectName || 'PromptX AI Pro'}"

## Core Offer & Value Proposition
- Main Offer / Concept: "${appIdea}"
- Unique Value Proposition (UVP): "${adUvp}"
- Primary Customer Pain Point Solved: "${adPainPoint}"
- Copywriting Framework: ${adFramework}
- Call to Action (CTA) & Promo Offer: "${adOffer}"

## Deliverables Required
1. 3 Punchy High-CTR Headlines (< 40 characters)
2. Primary Ad Body Copy using ${adFramework} formula
3. 15-Second High-Energy Video Ad Script with On-Screen Hooks
4. 3 Carousel Card Descriptions with direct conversion CTAs
</ad_campaign_prompt>`;
      } else if (promptDomain === 'content') {
        generatedPromptText = `<content_writing_prompt>
# SEO Editorial & Content Directive
Target AI Writer / Model: "${recPlatform}"
Article Title / Topic: "${projectName || 'The Complete Guide to AI Prompt Engineering'}"

## Article Outline & Concept
"${appIdea}"

## Editorial Specifications
- Target Keywords: ${contentKeywords}
- Tone of Voice: ${contentTone}
- Structure & Word Count: ${contentFormat}
- Key Inclusions: H1-H3 clear hierarchical headers, bullet point summaries, actionable key takeaways, zero AI jargon fluff.
</content_writing_prompt>`;
      } else if (promptDomain === 'code') {
        generatedPromptText = `<code_generation_prompt>
# Production-Grade Software Engineering Directive
Target AI Code Assistant: "${recPlatform}"
Module / Script Name: "${projectName || 'Async Prompt Pipeline'}"

## Technical Architecture Overview
"${appIdea}"

## Code Specs & Constraints
- Language & Framework: ${codeLanguage}
- Input / Output Spec: ${codeIoSpec}
- Quality & Security Rules: ${codeConstraints}
- Requirements: 100% complete executable code, full error handling, clean function abstraction, comments, unit tests.
</code_generation_prompt>`;
      } else {
        generatedPromptText = `<business_pitch_prompt>
# Executive Startup Pitch Deck & Strategy Directive
Target AI Strategist: "${recPlatform}"
Company / Startup Name: "${projectName || 'PromptX AI Technologies'}"

## Core Problem & Solution Overview
"${appIdea}"

## Business Strategy Specs
- Market Opportunity (TAM/SAM/SOM): ${pitchMarketSize}
- Competitive Advantage & Moat: ${pitchMoat}
- Financial Projections & Investment Ask: ${pitchFinancials}
- Deliverables: 10-Slide Pitch Deck Storyboard, Executive Summary, 3-Year Monetization Roadmap.
</business_pitch_prompt>`;
      }

      const domainLabels: Record<PromptDomain, string> = {
        website: '🌐 Web App',
        image: '🎨 AI Image',
        video: '🎬 AI Video',
        advertisement: '📢 Ad Campaign',
        content: '✍️ Content / SEO',
        code: '💻 Code / Script',
        pitch: '📊 Business Pitch',
      };

      const newProject: UserProject = {
        id: 'proj_' + Date.now(),
        name: projectName || 'Untitled Prompt Project',
        domain: promptDomain,
        domainLabel: domainLabels[promptDomain],
        appIdea: appIdea || 'Custom Prompt Spec',
        themeColor: colorMode === 'custom' ? `Custom (${primaryHex})` : themeColor,
        buttonStyle,
        businessModel: pricingPlans,
        budgetTier: freeTierLimit,
        recommendedPlatform: recPlatform,
        apiEngine,
        hasApiKey: true,
        platformReason: `Generated via PromptX Adaptive Wizard for ${recPlatform}`,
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

      if (user?.email) {
        const result = incrementUserPromptCount(user.email);
        if (result.triggerReview && onTriggerReviewModal) {
          setTimeout(() => onTriggerReviewModal(), 1000);
        }
      }

      setIsAnalyzing(false);
      setIsWizardOpen(false);
    }, 1000);
  };

  // Helper to render active question
  const renderSingleQuestion = () => {
    // Q1 is ALWAYS Domain Selection
    if (questionIndex === 1) {
      return (
        <div className="space-y-5">
          <div>
            <label className="text-base font-black text-white block">
              STEP 1 OF {maxSteps}: What do you want to make a prompt for? *
            </label>
            <p className="text-xs text-slate-300 font-medium mt-1">
              Select your creation target below, then click Proceed to choose your AI builder/model.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                id: 'website',
                icon: Globe,
                title: '🌐 Websites & Web Apps',
                desc: 'Full-Stack React, Express, Dashboards, Landing Pages',
                color: 'from-blue-600/30 to-cyan-500/20 border-cyan-500/60',
              },
              {
                id: 'image',
                icon: ImageIcon,
                title: '🎨 AI Image Generation',
                desc: 'Photorealistic, Logos, Digital Art, Concept Art, 3D',
                color: 'from-amber-600/30 to-yellow-500/20 border-amber-500/60',
              },
              {
                id: 'video',
                icon: Video,
                title: '🎬 AI Video Creation',
                desc: 'Cinematic Scenes, Commercials, Animations, Reels',
                color: 'from-purple-600/30 to-pink-500/20 border-purple-500/60',
              },
              {
                id: 'advertisement',
                icon: Megaphone,
                title: '📢 Ads & Marketing Copy',
                desc: 'Meta Ads, Google Search Ads, Sales Copies, Funnels',
                color: 'from-emerald-600/30 to-teal-500/20 border-emerald-500/60',
              },
              {
                id: 'content',
                icon: FileText,
                title: '✍️ Articles & Content Writing',
                desc: 'SEO Blogs, Technical Articles, Social Posts, Scripts',
                color: 'from-sky-600/30 to-indigo-500/20 border-sky-500/60',
              },
              {
                id: 'code',
                icon: Terminal,
                title: '💻 Software Code & Scripts',
                desc: 'Python Scripts, APIs, Scrapers, SQL Schemas',
                color: 'from-red-600/30 to-orange-500/20 border-red-500/60',
              },
              {
                id: 'pitch',
                icon: BarChart3,
                title: '📊 Business Pitch & Strategy',
                desc: 'Startup Pitch Decks, Revenue Models, Financial Ask',
                color: 'from-amber-500/30 to-emerald-500/20 border-amber-400/60',
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPromptDomain(item.id as PromptDomain);
                  const platforms = getPlatformsForDomain(item.id as PromptDomain);
                  setTargetPlatform(platforms[0] || 'Google AI Studio Applets');
                  audioEngine.playHoverClick();
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative ${
                  promptDomain === item.id
                    ? `bg-gradient-to-r ${item.color} border-2 shadow-[0_0_25px_rgba(34,211,238,0.35)] scale-[1.02]`
                    : 'bg-[#040711] border-white/10 hover:border-white/30 text-slate-300'
                }`}
              >
                <div className="font-black text-sm text-white flex items-center justify-between">
                  <span>{item.title}</span>
                  {promptDomain === item.id && <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />}
                </div>
                <p className="text-xs text-slate-400 mt-1.5 font-normal leading-relaxed">{item.desc}</p>
              </button>
            ))}
          </div>

          {/* Direct Proceed Button in Step 1 */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleNextQuestion}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-amber-400 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center space-x-2 shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all cursor-pointer"
            >
              <span>PROCEED TO STEP 2: BUILDER SELECTION FOR {promptDomain.toUpperCase()}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    // Q2 is ALWAYS Builder / Platform Selection based on Q1
    if (questionIndex === 2) {
      const availablePlatforms = getPlatformsForDomain(promptDomain);

      return (
        <div className="space-y-4">
          <div>
            <label className="text-base font-black text-white block">
              STEP 2 OF {maxSteps}: Which AI builder, tool, or model are you planning to use? *
            </label>
            <p className="text-xs text-slate-300 font-medium mt-1">
              Selecting for: <span className="text-cyan-300 font-bold uppercase">{promptDomain}</span>
            </p>
          </div>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {availablePlatforms.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setTargetPlatform(p);
                  audioEngine.playHoverClick();
                }}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                  targetPlatform === p
                    ? 'bg-cyan-500/20 border-cyan-400 text-white font-black shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                    : 'bg-[#040711] border-white/10 text-slate-300 hover:border-white/30 font-bold'
                }`}
              >
                <span className="text-xs sm:text-sm">{p}</span>
                {targetPlatform === p && <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />}
              </button>
            ))}
          </div>

          {/* Direct Proceed Button in Step 2 */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleNextQuestion}
              className="w-full py-3 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>PROCEED TO STEP 3: CONCEPT & SPECS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    // Common Step 3: Project Title / Name
    if (questionIndex === 3) {
      return (
        <div className="space-y-4">
          <label className="text-sm font-black text-white block">
            STEP 3 OF {maxSteps}: Enter Title / Name for this {promptDomain.toUpperCase()} Prompt *
          </label>
          <input
            type="text"
            required
            autoFocus
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder={`e.g. ${
              promptDomain === 'website'
                ? 'PromptX AI Studio'
                : promptDomain === 'image'
                ? 'Cyberpunk Golden Lion'
                : promptDomain === 'video'
                ? 'Futuristic City Drone Flyover'
                : promptDomain === 'advertisement'
                ? 'Meta Ad Campaign 2026'
                : promptDomain === 'content'
                ? 'Ultimate AI Guide 2026'
                : promptDomain === 'code'
                ? 'FastAPI Async Pipeline'
                : 'SaaS Pitch Deck'
            }`}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-cyan-500/40 focus:border-cyan-400 focus:outline-none shadow-inner"
          />
          <p className="text-xs text-slate-400 font-normal">
            Used to title your saved prompt spec and generate brand assets.
          </p>
        </div>
      );
    }

    // Common Step 4: Idea / Detailed Scene / Concept Description
    if (questionIndex === 4) {
      return (
        <div className="space-y-4">
          <label className="text-sm font-black text-white block">
            STEP 4 OF {maxSteps}: Describe your idea or main concept in detail *
          </label>
          <textarea
            rows={5}
            required
            autoFocus
            value={appIdea}
            onChange={(e) => setAppIdea(e.target.value)}
            placeholder={
              promptDomain === 'website'
                ? 'Describe what your web application does, main sections, and user flow...'
                : promptDomain === 'image'
                ? 'Describe the image scene, main subject, environment, colors, and mood...'
                : promptDomain === 'video'
                ? 'Describe the video action, motion path, subject movement, and lighting...'
                : promptDomain === 'advertisement'
                ? 'Describe the product/service, main offer, and key benefit for the customer...'
                : promptDomain === 'content'
                ? 'Describe the article focus, core topic, target audience, and key sections...'
                : promptDomain === 'code'
                ? 'Describe the function, API endpoint, or script logic requirements...'
                : 'Describe the startup business model, product concept, and target market...'
            }
            className="w-full p-4 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-cyan-500/40 focus:border-cyan-400 focus:outline-none resize-none"
          />
        </div>
      );
    }

    // DOMAIN-SPECIFIC ADAPTIVE PATHS (Step 5+)
    if (promptDomain === 'website') {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 10: Target Audience & User Persona</label>
              <input
                type="text"
                autoFocus
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Developers, E-Commerce Buyers, Traders"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 6:
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-black text-white block">STEP 6 OF 10: Visual Theme Palette</label>
                <button
                  type="button"
                  onClick={() => setColorMode(colorMode === 'preset' ? 'custom' : 'preset')}
                  className="text-xs font-bold text-cyan-400 hover:underline cursor-pointer"
                >
                  {colorMode === 'preset' ? 'Switch to Custom Hex' : 'Switch to Presets'}
                </button>
              </div>
              {colorMode === 'preset' ? (
                <div className="space-y-2">
                  {presetPalettes.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setThemeColor(p.id)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                        themeColor === p.id ? 'bg-cyan-500/20 border-cyan-400 text-white font-black' : 'bg-[#040711] border-white/10 text-slate-300'
                      }`}
                    >
                      <span className="text-xs">{p.label}</span>
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.primary }} />
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.accent }} />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">Primary Hex</span>
                    <input type="color" value={customPrimaryColor} onChange={(e) => setCustomPrimaryColor(e.target.value)} className="w-full h-10 rounded-xl cursor-pointer bg-transparent" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">Accent Hex</span>
                    <input type="color" value={customAccentColor} onChange={(e) => setCustomAccentColor(e.target.value)} className="w-full h-10 rounded-xl cursor-pointer bg-transparent" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">Bg Hex</span>
                    <input type="color" value={customBgColor} onChange={(e) => setCustomBgColor(e.target.value)} className="w-full h-10 rounded-xl cursor-pointer bg-transparent" />
                  </div>
                </div>
              )}
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 10: Button Style & UI Control Geometry</label>
              <select
                value={buttonStyle}
                onChange={(e) => setButtonStyle(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              >
                <option value="Rounded Glow Pills">Rounded Glow Pills (rounded-full + ambient halo)</option>
                <option value="Glassmorphic Sharp Cyber">Glassmorphic Sharp Cyber (rounded-xl + 1px hairline)</option>
                <option value="Neumorphic Soft Depth">Neumorphic Soft Depth (rounded-2xl + drop shadow)</option>
                <option value="Minimalist Flat High Contrast">Minimalist Flat High Contrast</option>
              </select>
            </div>
          );
        case 8:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 8 OF 10: Navigation Menu Structure</label>
              <input
                type="text"
                value={menuItems}
                onChange={(e) => setMenuItems(e.target.value)}
                placeholder="Home, Features, Workspace, Vault, Pricing, Contact"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 9:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 9 OF 10: Monetization & Target UPI Gateway VPA</label>
              <input
                type="text"
                value={targetUpiVpa}
                onChange={(e) => setTargetUpiVpa(e.target.value)}
                placeholder="e.g. 9831272230@ybl (GPay / PhonePe / Paytm)"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none font-mono text-xs"
              />
            </div>
          );
        case 10:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 10 OF 10: Required Feature Checklist</label>
              <textarea
                rows={3}
                value={requiredFeatures}
                onChange={(e) => setRequiredFeatures(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-[#040711] text-white font-bold text-xs border border-white/10 focus:border-cyan-400 focus:outline-none resize-none"
              />
            </div>
          );
      }
    } else if (promptDomain === 'image') {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 8: Art Medium & Visual Style</label>
              <select
                value={imageStyle}
                onChange={(e) => setImageStyle(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              >
                <option value="Photorealistic 8K Cinematic">Photorealistic 8K Cinematic</option>
                <option value="3D Cyberpunk Octane Render">3D Cyberpunk Octane Render</option>
                <option value="Minimalist Flat Vector Art">Minimalist Flat Vector Art</option>
                <option value="Dark Fantasy Digital Painting">Dark Fantasy Digital Painting</option>
                <option value="Surrealist Anime & Studio Ghibli Style">Surrealist Anime & Studio Ghibli Style</option>
              </select>
            </div>
          );
        case 6:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 6 OF 8: Lighting & Camera Lens</label>
              <input
                type="text"
                value={imageLighting}
                onChange={(e) => setImageLighting(e.target.value)}
                placeholder="e.g. Cinematic Golden Hour Volumetric Softbox, 85mm prime lens"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 8: Aspect Ratio</label>
              <select
                value={imageAspect}
                onChange={(e) => setImageAspect(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              >
                <option value="16:9 Landscape">16:9 Landscape (YouTube / Desktop / Hero)</option>
                <option value="9:16 Vertical">9:16 Vertical (Reels / TikTok / Mobile)</option>
                <option value="1:1 Square">1:1 Square (Instagram Post / Avatar)</option>
                <option value="4:3 Classic">4:3 Classic Photo</option>
              </select>
            </div>
          );
        case 8:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 8 OF 8: Negative Prompts (Exclude)</label>
              <input
                type="text"
                value={imageNegative}
                onChange={(e) => setImageNegative(e.target.value)}
                placeholder="text, watermark, low quality, blur, extra limbs"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-xs border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
      }
    } else if (promptDomain === 'video') {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 8: Primary Action & Camera Movement</label>
              <input
                type="text"
                value={videoCamera}
                onChange={(e) => setVideoCamera(e.target.value)}
                placeholder="e.g. Smooth 4K Drone Flyover with Orbit Motion"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 6:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 6 OF 8: Lighting, Atmosphere & Frame Rate</label>
              <input
                type="text"
                value={videoMood}
                onChange={(e) => setVideoMood(e.target.value)}
                placeholder="e.g. 24fps Cyberpunk Neon Grain & Volumetric Fog"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 8: Duration & Format</label>
              <input
                type="text"
                value={videoDuration}
                onChange={(e) => setVideoDuration(e.target.value)}
                placeholder="e.g. 10 Seconds Loop • 16:9 Widescreen"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 8:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 8 OF 8: Audio & Lip-Sync Instructions</label>
              <input
                type="text"
                value={videoAction}
                onChange={(e) => setVideoAction(e.target.value)}
                placeholder="Cinematic slow pan across futuristic neon city skyline"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-xs border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
      }
    } else if (promptDomain === 'advertisement') {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 8: Unique Value Proposition (UVP)</label>
              <input
                type="text"
                value={adUvp}
                onChange={(e) => setAdUvp(e.target.value)}
                placeholder="Instant 1-Click AI Prompt Engineering with Zero Token Waste"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 6:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 6 OF 8: Copywriting Framework</label>
              <select
                value={adFramework}
                onChange={(e) => setAdFramework(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              >
                <option value="AIDA (Attention, Interest, Desire, Action)">AIDA (Attention, Interest, Desire, Action)</option>
                <option value="PAS (Problem, Agitate, Solution)">PAS (Problem, Agitate, Solution)</option>
                <option value="Hook, Story, Offer">Hook, Story, Offer</option>
                <option value="Direct Response Urgency">Direct Response Urgency</option>
              </select>
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 8: Primary Offer & CTA</label>
              <input
                type="text"
                value={adOffer}
                onChange={(e) => setAdOffer(e.target.value)}
                placeholder="Get 50% Off Lifetime Pro Access • Use Code PROMPTX50"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 8:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 8 OF 8: Customer Pain Point</label>
              <input
                type="text"
                value={adPainPoint}
                onChange={(e) => setAdPainPoint(e.target.value)}
                placeholder="Tired of spending hours typing long prompts?"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-xs border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
      }
    } else if (promptDomain === 'content') {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 7: Primary SEO Keywords</label>
              <input
                type="text"
                value={contentKeywords}
                onChange={(e) => setContentKeywords(e.target.value)}
                placeholder="AI prompt engineering, best web prompt generators"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 6:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 6 OF 7: Writing Tone & Style</label>
              <input
                type="text"
                value={contentTone}
                onChange={(e) => setContentTone(e.target.value)}
                placeholder="Authoritative, Technical & Highly Engaging"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 7: Word Count & Article Format</label>
              <input
                type="text"
                value={contentFormat}
                onChange={(e) => setContentFormat(e.target.value)}
                placeholder="2000-Word In-Depth SEO Guide with Code Snippets"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
      }
    } else if (promptDomain === 'code') {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 7: Programming Language & Framework</label>
              <input
                type="text"
                value={codeLanguage}
                onChange={(e) => setCodeLanguage(e.target.value)}
                placeholder="TypeScript / React + Express API"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 6:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 6 OF 7: Input / Output Specification</label>
              <input
                type="text"
                value={codeIoSpec}
                onChange={(e) => setCodeIoSpec(e.target.value)}
                placeholder="JSON Payload input -> Real-time streaming response"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 7: Code Quality & Error Handling Rules</label>
              <input
                type="text"
                value={codeConstraints}
                onChange={(e) => setCodeConstraints(e.target.value)}
                placeholder="100% Type Safe, Zero any types, Clean Error Handling"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-xs border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
      }
    } else {
      switch (questionIndex) {
        case 5:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 5 OF 7: Target Market Size (TAM/SAM/SOM)</label>
              <input
                type="text"
                value={pitchMarketSize}
                onChange={(e) => setPitchMarketSize(e.target.value)}
                placeholder="$15B Global AI Prompt Market"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 6:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 6 OF 7: Competitive Moat & Advantage</label>
              <input
                type="text"
                value={pitchMoat}
                onChange={(e) => setPitchMoat(e.target.value)}
                placeholder="Proprietary Adaptive Question Synthesizer"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
        case 7:
          return (
            <div className="space-y-3">
              <label className="text-sm font-black text-white block">STEP 7 OF 7: Financial Investment Ask</label>
              <input
                type="text"
                value={pitchFinancials}
                onChange={(e) => setPitchFinancials(e.target.value)}
                placeholder="Seeking $500K Seed Investment"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#040711] text-white font-bold text-sm border border-white/10 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          );
      }
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-[#02050f] text-slate-100 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#070e24] via-[#0b173d] to-[#08112e] p-6 sm:p-8 border border-cyan-500/30 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 via-purple-500 to-amber-400" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono font-bold text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Adaptive Multi-Domain Prompt Engine</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                PromptX <span className="bg-gradient-to-r from-cyan-300 via-amber-300 to-yellow-400 bg-clip-text text-transparent">Multi-Domain Builder</span>
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-2xl font-medium">
                Create precision-engineered prompts for <span className="text-cyan-300 font-bold">Websites</span>, <span className="text-amber-300 font-bold">AI Images</span>, <span className="text-purple-300 font-bold">AI Videos</span>, <span className="text-emerald-300 font-bold">Ads</span>, <span className="text-sky-300 font-bold">SEO Articles</span>, <span className="text-red-300 font-bold">Code</span>, and <span className="text-yellow-300 font-bold">Pitch Decks</span>.
              </p>
            </div>

            {/* Launch Buttons for All Domains */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleOpenWizard('website')}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4" />
                <span>Web Prompt</span>
              </button>

              <button
                onClick={() => handleOpenWizard('image')}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-500 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" />
                <span>Image Prompt</span>
              </button>

              <button
                onClick={() => handleOpenWizard('video')}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 hover:brightness-110 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span>Video Prompt</span>
              </button>

              <button
                onClick={() => handleOpenWizard('advertisement')}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all cursor-pointer"
              >
                <Megaphone className="w-4 h-4" />
                <span>Ad Prompt</span>
              </button>
            </div>
          </div>
        </div>

        {/* Saved Prompts Grid */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-white flex items-center space-x-2">
            <FolderPlus className="w-5 h-5 text-cyan-400" />
            <span>Your Generated Prompt Vault ({projects.length})</span>
          </h2>

          {projects.length === 0 ? (
            <div className="text-center py-12 rounded-3xl bg-[#050917] border border-white/10 p-8 space-y-4">
              <Sparkles className="w-12 h-12 text-cyan-400/50 mx-auto" />
              <h3 className="text-base font-black text-white">No Prompts Created Yet</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Click any of the prompt builder buttons above to start our step-by-step adaptive wizard for Web, Image, Video, Ads, or Code!
              </p>
              <button
                onClick={() => handleOpenWizard('website')}
                className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all cursor-pointer inline-flex items-center space-x-2 shadow-lg"
              >
                <Zap className="w-4 h-4" />
                <span>Launch Adaptive Wizard</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#060b1e] border border-white/10 p-5 space-y-4 hover:border-cyan-500/50 transition-all shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono font-bold text-[10px] uppercase">
                        {p.domainLabel}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{p.createdAt}</span>
                    </div>

                    <h3 className="text-base font-black text-white mt-2 line-clamp-1">{p.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{p.appIdea}</p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => handleCopyPrompt(p.id, p.generatedPrompt)}
                      className="px-3 py-1.5 rounded-xl bg-[#0c152e] border border-cyan-500/40 text-cyan-300 hover:text-white font-bold text-xs flex items-center space-x-1 transition-all cursor-pointer"
                    >
                      {copiedId === p.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === p.id ? 'Copied' : 'Copy Spec'}</span>
                    </button>

                    {onOpenWorkspaceWithPrompt && (
                      <button
                        onClick={() => onOpenWorkspaceWithPrompt(p.generatedPrompt)}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-1 transition-all cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Open Workspace</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ADAPTIVE QUESTIONNAIRE WIZARD MODAL (WITH GUARANTEED VISIBLE FOOTER & PROCEED BUTTONS) */}
      {isWizardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-2xl font-sans overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#070c1e] border border-cyan-500/40 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(34,211,238,0.3)] overflow-hidden text-slate-100 font-sans flex flex-col max-h-[92vh]">
            <div className="h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 via-amber-400 to-purple-500 shrink-0" />

            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 bg-[#091026] flex items-center justify-between shrink-0">
              <div>
                <div className="text-[10px] font-mono font-black text-cyan-400 uppercase tracking-widest">
                  PROMPTX ADAPTIVE WIZARD • {promptDomain.toUpperCase()}
                </div>
                <h3 className="text-sm sm:text-base font-black text-white mt-0.5">
                  QUESTION {questionIndex} OF {maxSteps} • {Math.round((questionIndex / maxSteps) * 100)}% COMPLETE
                </h3>
              </div>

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
            <div className="w-full h-1.5 bg-[#030612] shrink-0">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-400 transition-all duration-300"
                style={{ width: `${(questionIndex / maxSteps) * 100}%` }}
              />
            </div>

            {/* Modal Question Content (Scrollable if tall) */}
            <div className="p-5 sm:p-6 overflow-y-auto max-h-[60vh] sm:max-h-[65vh] custom-scrollbar">
              {isAnalyzing ? (
                <div className="text-center py-8 space-y-4">
                  <Sparkles className="w-12 h-12 text-cyan-400 animate-spin mx-auto" />
                  <h4 className="text-lg font-black text-white">Synthesizing Master {promptDomain.toUpperCase()} Prompt...</h4>
                  <p className="text-xs text-slate-400 font-bold">
                    Formatting machine-readable directives and generating brand asset logo...
                  </p>
                </div>
              ) : (
                renderSingleQuestion()
              )}
            </div>

            {/* Modal Footer Controls (Guaranteed Sticky at Bottom) */}
            {!isAnalyzing && (
              <div className="p-4 sm:p-5 border-t border-white/10 bg-[#050917] flex items-center justify-between shrink-0">
                <button
                  type="button"
                  onClick={handlePrevQuestion}
                  disabled={questionIndex === 1}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
                    questionIndex === 1
                      ? 'opacity-30 cursor-not-allowed bg-white/5 text-slate-500'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>PREVIOUS</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-amber-400 hover:brightness-110 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all cursor-pointer"
                >
                  <span>{questionIndex === maxSteps ? 'GENERATE MASTER PROMPT' : 'PROCEED → NEXT QUESTION'}</span>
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
