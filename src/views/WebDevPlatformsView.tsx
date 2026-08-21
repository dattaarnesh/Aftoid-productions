import React, { useState } from 'react';
import {
  Cpu,
  Search,
  ExternalLink,
  Sparkles,
  Zap,
  CheckCircle2,
  Gift,
  Crown,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

interface PlatformItem {
  id: string;
  name: string;
  category: 'free' | 'freemium' | 'paid';
  tagline: string;
  description: string;
  creditsInfo: string;
  url: string;
  features: string[];
  recommendedPromptType: string;
  badge: string;
  color: string;
}

interface WebDevPlatformsViewProps {
  onOpenWizardWithPlatform?: (platformName: string) => void;
}

export const WebDevPlatformsView: React.FC<WebDevPlatformsViewProps> = ({
  onOpenWizardWithPlatform,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'free' | 'freemium' | 'paid'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const platforms: PlatformItem[] = [
    // 100% FREE AI DEVELOPERS & APPLET ENGINES
    {
      id: 'ai-studio',
      name: 'Google AI Studio Applets',
      category: 'free',
      tagline: '100% Free Gemini 2.5 Flash & Pro Applet Builder',
      description:
        'Official web development platform by Google. Generates full React, Express, and Node.js web applications with zero setup and generous daily free API tokens.',
      creditsInfo: 'FREE: Unlimited daily applet preview & 1,500 RPD Gemini 2.5 tokens',
      url: 'https://aistudio.google.com',
      features: ['Server-side Express + Node.js', 'Vite React Tailwind SPA', 'Built-in Firebase & OAuth'],
      recommendedPromptType: 'Full-Stack React + Node + Gemini AI Apps',
      badge: 'FREE FOREVER',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      id: 'claude-artifacts',
      name: 'Claude Artifacts (Anthropic)',
      category: 'free',
      tagline: 'Instant Standalone React Component & Web App Renderer',
      description:
        'Anthropic’s built-in preview environment for rendering interactive React, HTML5, SVG, and JavaScript web apps directly side-by-side with Claude 3.5 Sonnet.',
      creditsInfo: 'FREE: Included with standard free Claude account',
      url: 'https://claude.ai',
      features: ['Live Side-by-Side React Sandbox', 'Claude 3.5 Sonnet Precision Code', 'Export Single-File Code'],
      recommendedPromptType: 'Interactive UI Dashboards & Calculators',
      badge: 'FREE SANDBOX',
      color: 'from-amber-600 to-yellow-500',
    },
    {
      id: 'wix-ai',
      name: 'Wix Studio AI',
      category: 'free',
      tagline: 'Free AI Website Creator with Drag & Drop Custom Code',
      description:
        'Automated web layout generator with built-in e-commerce, custom Velo JS logic, and free hosted domains for instant website publishing.',
      creditsInfo: 'FREE: Free .wixsite.com domain + free basic CMS storage',
      url: 'https://www.wix.com/studio',
      features: ['No-Code Responsive Grid', 'Velo Custom JS Backend', 'SEO & Payment Integration'],
      recommendedPromptType: 'E-Commerce & Agency Landing Pages',
      badge: 'FREE HOSTING',
      color: 'from-amber-500 to-yellow-400',
    },
    {
      id: 'framer-free',
      name: 'Framer AI Builder',
      category: 'free',
      tagline: 'High-end Motion & Interactive Web Studio',
      description:
        'Produce stunning 60fps animated marketing websites with Figma imports, React components, and instant publishing.',
      creditsInfo: 'FREE: Unlimited published sites on framer.app domain',
      url: 'https://www.framer.com',
      features: ['Figma to Web in 1 Click', '60fps Micro-Animations', 'Built-in CMS & SEO'],
      recommendedPromptType: 'SaaS Landing Pages & Portfolios',
      badge: 'FREE DOMAIN',
      color: 'from-purple-600 to-pink-500',
    },
    {
      id: 'replit-free',
      name: 'Replit AI & Replit Agent',
      category: 'free',
      tagline: 'Browser IDE with Autonomous Replit Agent AI',
      description:
        'Instant cloud development environment for React, Python, Node.js, and Postgres with automated deployment URLs and autonomous building agent.',
      creditsInfo: 'FREE / FREEMIUM: 3 Public Repls + Free hosting URLs & Agent trials',
      url: 'https://replit.com',
      features: ['Multi-Language Support', 'Live Cloud Container', 'Autonomous Replit Agent'],
      recommendedPromptType: 'Full-Stack Express & Python Backend Apps',
      badge: 'FREE CLOUD IDE',
      color: 'from-[#2563eb] to-indigo-600',
    },

    // FREEMIUM AI WEB DEVELOPERS
    {
      id: 'lovable',
      name: 'Lovable.dev',
      category: 'freemium',
      tagline: 'Full-Stack Web App Builder powered by GPT-4o & Claude',
      description:
        'Turn text prompts into production-grade React, Tailwind, and Supabase web applications with real-time UI previews and GitHub sync.',
      creditsInfo: 'FREEMIUM: 5 Free App Generations per day',
      url: 'https://lovable.dev',
      features: ['Supabase Auth & Database Sync', 'GitHub Repository Export', 'Tailwind UI Mastery'],
      recommendedPromptType: 'SaaS Platforms & Web Dashboards',
      badge: 'FREEMIUM TOP PICK',
      color: 'from-pink-600 to-rose-500',
    },
    {
      id: 'bolt-new',
      name: 'Bolt.new (StackBlitz AI)',
      category: 'freemium',
      tagline: 'In-Browser Full Stack Web Container & Generator',
      description:
        'Runs WebContainers directly inside the browser to compile Node, Vite, React, Next.js, and Express apps without local setup.',
      creditsInfo: 'FREEMIUM: Free daily token allowance for web builds',
      url: 'https://bolt.new',
      features: ['In-Browser WebContainers', 'Full Package Installation', 'Instant Netlify Deploy'],
      recommendedPromptType: 'Next.js & Complex React Web Apps',
      badge: 'FREEMIUM HIGH SPEED',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      id: 'v0-dev',
      name: 'v0.dev by Vercel',
      category: 'freemium',
      tagline: 'Generative UI System for Shadcn UI & Tailwind',
      description:
        'Vercel’s flagship AI UI generator tailored for React, Next.js, Radix UI, Lucide icons, and modern responsive UI components.',
      creditsInfo: 'FREEMIUM: 200 Free Generation Credits monthly',
      url: 'https://v0.dev',
      features: ['Shadcn UI Component Architecture', 'React + Tailwind Copy', 'Vercel Deployment'],
      recommendedPromptType: 'Component Libraries & Clean Web Dashboards',
      badge: 'VERCEL ECOSYSTEM',
      color: 'from-slate-100 to-slate-400',
    },
    {
      id: 'cursor-ide',
      name: 'Cursor AI IDE',
      category: 'freemium',
      tagline: 'The AI-First Code Editor for Professional Developers',
      description:
        'Fork of VS Code built from the ground up for AI pair programming with Claude 3.5 Sonnet, codebase indexing, and multi-file edits.',
      creditsInfo: 'FREEMIUM: 14-Day Free Pro Trial + 2000 free slow completions',
      url: 'https://www.cursor.com',
      features: ['Full Codebase Context Indexing', 'Multi-File Agent Edits', 'VS Code Extension Sync'],
      recommendedPromptType: 'Large Scale Commercial Codebases',
      badge: 'DEV FAVORITE',
      color: 'from-blue-500 to-teal-400',
    },
    {
      id: 'windsurf-ai',
      name: 'Windsurf AI (Codeium)',
      category: 'freemium',
      tagline: 'Cascade Flow AI Agent for Deep Code Intelligence',
      description:
        'Codeium’s revolutionary AI IDE featuring Cascade agent workflow that understands entire directory structures and executes terminal commands.',
      creditsInfo: 'FREEMIUM: Free individual tier with unlimited fast credits trial',
      url: 'https://codeium.com/windsurf',
      features: ['Cascade AI Agent Workflow', 'Terminal Command Execution', 'Multi-file Context Sync'],
      recommendedPromptType: 'Full-Stack Monorepos & Large Codebases',
      badge: 'AGENTIC IDE',
      color: 'from-teal-500 to-cyan-600',
    },
    {
      id: 'relume-ai',
      name: 'Relume AI Website Builder',
      category: 'freemium',
      tagline: 'AI Wireframe & Component Design System for Webflow',
      description:
        'Generate website sitemaps, wireframes, and component layouts in minutes, exportable straight into Webflow and Figma.',
      creditsInfo: 'FREEMIUM: Free plan includes 1 project & 300 credits',
      url: 'https://www.relume.io',
      features: ['AI Sitemap Generator', 'Webflow Component Export', 'Figma Design System Sync'],
      recommendedPromptType: 'UX Design Systems & Client Pitch Wireframes',
      badge: 'DESIGN SYSTEM',
      color: 'from-indigo-600 to-purple-600',
    },
    {
      id: 'durable-ai',
      name: 'Durable AI Builder',
      category: 'freemium',
      tagline: 'Build a Complete Website in 30 Seconds with AI',
      description:
        'Generates complete business websites including copy, images, contact forms, and automated CRM marketing tools in seconds.',
      creditsInfo: 'FREEMIUM: Free 30-day trial website build',
      url: 'https://durable.co',
      features: ['30-Second AI Site Generation', 'Built-in Invoicing & CRM', 'AI Marketing Assistant'],
      recommendedPromptType: 'Local Business & Service Agency Websites',
      badge: 'ULTRA FAST',
      color: 'from-blue-500 to-emerald-400',
    },
    {
      id: 'softr-ai',
      name: 'Softr AI Web App Builder',
      category: 'freemium',
      tagline: 'Turn Airtable & Google Sheets into Custom Web Portals',
      description:
        'No-code web application platform that builds client portals, internal tools, and membership sites powered by spreadsheets.',
      creditsInfo: 'FREEMIUM: Free forever tier for up to 5 custom domain apps',
      url: 'https://www.softr.io',
      features: ['Airtable & Google Sheets Sync', 'User Membership Auth', 'Stripe Payments'],
      recommendedPromptType: 'Client Portals & Member Directory Apps',
      badge: 'NO-CODE PORTALS',
      color: 'from-red-500 to-amber-500',
    },
    {
      id: 'glide-ai',
      name: 'Glide AI Apps',
      category: 'freemium',
      tagline: 'Mobile & Web Apps from Data in Minutes',
      description:
        'Convert Google Sheets, Excel, or SQL databases into beautifully designed responsive web applications and mobile PWAs.',
      creditsInfo: 'FREEMIUM: Free plan includes up to 100 data rows',
      url: 'https://www.glideapps.com',
      features: ['PWA Mobile & Desktop Layouts', 'Custom AI Column Workflows', 'Role-Based Access Control'],
      recommendedPromptType: 'Inventory Management & Team Operations Apps',
      badge: 'PWA BUILDER',
      color: 'from-cyan-600 to-blue-500',
    },
    {
      id: 'typedream-ai',
      name: 'Typedream AI Site Builder',
      category: 'freemium',
      tagline: 'Notion-like Editor for Simple Web Page Creation',
      description:
        'Type commands like in Notion to build landing pages, blogs, and link-in-bio sites with built-in payments and database integrations.',
      creditsInfo: 'FREEMIUM: Free 1 published page on typedream.app domain',
      url: 'https://typedream.com',
      features: ['Notion-style Slash Commands', 'Bespoke UI Design Blocks', 'SEO & Analytics Built-in'],
      recommendedPromptType: 'Creator Landing Pages & Product Catalogs',
      badge: 'NOTION STYLE',
      color: 'from-violet-600 to-fuchsia-500',
    },
    {
      id: '10web-ai',
      name: '10Web AI WordPress Builder',
      category: 'freemium',
      tagline: 'Automated AI WordPress Generation & Hosting',
      description:
        'Recreates any existing website into WordPress using AI, optimizing performance with 90+ PageSpeed score on Google Cloud.',
      creditsInfo: 'FREEMIUM: 7-Day Free Trial on all features',
      url: 'https://10web.io',
      features: ['AI Website Cloning', 'Google Cloud Infrastructure', '90+ PageSpeed Optimization'],
      recommendedPromptType: 'WordPress Sites & E-Commerce Stores',
      badge: 'WORDPRESS AI',
      color: 'from-blue-600 to-indigo-700',
    },
    {
      id: 'bricabrac-ai',
      name: 'Bricabrac AI Builder',
      category: 'freemium',
      tagline: 'Text to Web App Generator with HTML/CSS Export',
      description:
        'Generates fully functional web tools, games, and calculators using GPT-4 with full HTML, CSS, and JS source code download.',
      creditsInfo: 'FREEMIUM: Free 2 app creations per month',
      url: 'https://bricabrac.ai',
      features: ['Clean Source Code Export', 'Free Web App Hosting', 'No-Code Interface'],
      recommendedPromptType: 'Web Utilities & Interactive Calculators',
      badge: 'CODE DOWNLOAD',
      color: 'from-orange-500 to-amber-500',
    },
    {
      id: 'chatgpt-canvas',
      name: 'ChatGPT Canvas & Code Interpreter',
      category: 'freemium',
      tagline: 'OpenAI’s Collaborative Coding Workspace',
      description:
        'Interactive side-by-side editing interface for generating, testing, and refining HTML, React, and Python scripts with inline AI comments.',
      creditsInfo: 'FREEMIUM: Available for ChatGPT Free & Plus users',
      url: 'https://chatgpt.com',
      features: ['Inline Code Refactoring', 'Side-by-Side Canvas Workspace', 'Instant Bug Fixing'],
      recommendedPromptType: 'Single Page Utilities & React Snippets',
      badge: 'OPENAI CANVAS',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      id: 'github-copilot-workspace',
      name: 'GitHub Copilot Workspace',
      category: 'freemium',
      tagline: 'Copilot Environment from Issue to Pull Request',
      description:
        'Brainstorm, plan, build, and test software specifications using natural language inside GitHub’s cloud environment.',
      creditsInfo: 'FREEMIUM: Free for verified students & open source maintainers',
      url: 'https://github.com/features/copilot',
      features: ['GitHub Pull Request Automation', 'Codebase Plan Execution', 'Repository Native Context'],
      recommendedPromptType: 'Open Source GitHub Projects',
      badge: 'GITHUB NATIVE',
      color: 'from-slate-700 to-slate-900',
    },

    // PAID & ENTERPRISE PLATFORMS
    {
      id: 'webflow-ai',
      name: 'Webflow AI Platform',
      category: 'paid',
      tagline: 'Visual Web Development Platform with Enterprise CMS',
      description:
        'Industry standard visual developer for responsive websites, custom CSS animations, localized CMS, and enterprise security.',
      creditsInfo: 'PAID / FREEMIUM: Free Starter site on webflow.io subdomain',
      url: 'https://webflow.com',
      features: ['Visual CSS & Grid Canvas', 'Enterprise Localization & CMS', 'Clean Production Export'],
      recommendedPromptType: 'High-Scale Corporate & Brand Websites',
      badge: 'INDUSTRY STANDARD',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      id: 'bubble-ai',
      name: 'Bubble AI Builder',
      category: 'paid',
      tagline: 'Full-Stack No-Code Visual Programming Language',
      description:
        'Build complex SaaS platforms, marketplaces, and workflows without code using a drag-and-drop visual backend and database engine.',
      creditsInfo: 'PAID / FREEMIUM: Free development plan available',
      url: 'https://bubble.io',
      features: ['Visual Backend Workflows', 'Database Relational Engine', 'Plugin Ecosystem'],
      recommendedPromptType: 'Complex No-Code Marketplaces & SaaS',
      badge: 'VISUAL FULL-STACK',
      color: 'from-blue-700 to-indigo-800',
    },
    {
      id: 'codewp-ai',
      name: 'CodeWP AI Generator',
      category: 'paid',
      tagline: 'AI Code Generator specifically for WordPress & WooCommerce',
      description:
        'Generates error-free PHP, Snippets, WooCommerce Hooks, and Elementor widgets tailored specifically for WordPress developers.',
      creditsInfo: 'PAID / FREEMIUM: 100 Free Credits monthly',
      url: 'https://codewp.ai',
      features: ['WordPress PHP Snippets', 'WooCommerce Hooks & Filters', 'Elementor AI Integration'],
      recommendedPromptType: 'WordPress Custom Plugins & Snippets',
      badge: 'WORDPRESS DEV',
      color: 'from-blue-500 to-teal-500',
    },
    {
      id: 'hostinger-ai',
      name: 'Hostinger AI Website Builder',
      category: 'paid',
      tagline: 'Affordable AI Website Builder with Free Domain & Hosting',
      description:
        'All-in-one AI builder providing automated layout creation, free SSL certificate, custom email addresses, and e-commerce tools.',
      creditsInfo: 'PAID: Includes 30-day money-back guarantee',
      url: 'https://www.hostinger.com/ai-website-builder',
      features: ['AI Heatmaps & Analytics', 'Automated Content Writing', 'Free Custom Domain included'],
      recommendedPromptType: 'Affordable Business Websites & Blogs',
      badge: 'HOSTING INCLUDED',
      color: 'from-purple-600 to-indigo-700',
    },
    {
      id: 'teleporthq-ai',
      name: 'TeleportHQ AI Builder',
      category: 'paid',
      tagline: 'Visual Frontend Developer with Clean React & Vue Export',
      description:
        'Professional collaborative visual editor that converts UI designs and wireframes into production React, Next.js, and Vue code.',
      creditsInfo: 'PAID / FREEMIUM: Free plan includes 3 projects',
      url: 'https://teleporthq.io',
      features: ['Real-time Vision-to-Code', 'Clean React & Vue Export', 'Figma Plugin Integration'],
      recommendedPromptType: 'Frontend React & Vue App Shells',
      badge: 'CLEAN CODE EXPORT',
      color: 'from-rose-600 to-pink-500',
    },
    {
      id: 'supabase-cloud',
      name: 'Supabase Cloud Platform',
      category: 'paid',
      tagline: 'The Open Source Firebase Alternative with Postgres',
      description:
        'Postgres database, Authentication, Instant REST/GraphQL APIs, Realtime WebSockets, Edge Functions, and Storage.',
      creditsInfo: 'PAID / FREEMIUM: Free plan includes 2 projects + 500MB DB',
      url: 'https://supabase.com',
      features: ['PostgreSQL & pgvector', 'Realtime Broadcast & Sync', 'Row Level Security (RLS)'],
      recommendedPromptType: 'Relational Database Apps & Multi-User Apps',
      badge: 'TOP DB PICK',
      color: 'from-emerald-500 to-green-600',
    },
  ];

  const filteredPlatforms = platforms.filter((p) => {
    const matchesCategory = activeTab === 'all' || p.category === activeTab;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#02050e] text-slate-100 pt-20 pb-32 px-3 sm:px-6 lg:px-10 font-bold relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#070d1e] border border-blue-500/40 shadow-[0_0_50px_rgba(37,99,235,0.25)] space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 font-mono text-xs">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>AI PLATFORM EXPLORER</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Explore Web Development Platforms
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
                Discover the best free, freemium, and enterprise AI web platforms. Generate custom PromptX blueprints optimized for each target engine!
              </p>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center space-x-3 bg-[#0a1124] p-3 rounded-2xl border border-white/10 shrink-0">
              <div className="p-2 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
                <Gift className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="font-extrabold text-amber-300">Free Credits Available</div>
                <div className="text-[11px] text-slate-400 font-normal">12+ Verified Platforms</div>
              </div>
            </div>
          </div>

          {/* Search & Category Filter Tabs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-white/10">
            
            {/* Category Filter Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'all', label: 'All Platforms (12)' },
                { id: 'free', label: '100% Free Developers' },
                { id: 'freemium', label: 'Freemium Prototyping' },
                { id: 'paid', label: 'Paid & Enterprise' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    audioEngine.playHoverClick();
                    setActiveTab(tab.id as any);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer whitespace-nowrap border ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white border-cyan-400 shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                      : 'bg-[#091024] text-slate-300 border-white/10 hover:border-white/30'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search platforms, credits, features..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#091024] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlatforms.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-2xl bg-[#070d1d] border border-white/10 hover:border-cyan-500/50 transition-all shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex flex-col justify-between space-y-4 relative group"
            >
              <div className="space-y-3">
                
                {/* Platform Badge & Category */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-950 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black uppercase">
                    {p.badge}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                    {p.category}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs font-bold text-amber-300 mt-0.5">
                    {p.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 font-normal leading-relaxed">
                  {p.description}
                </p>

                {/* Free Credits Badge */}
                <div className="p-2.5 rounded-xl bg-[#050916] border border-amber-500/30 text-[11px] font-bold text-amber-200 flex items-start space-x-2">
                  <Gift className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{p.creditsInfo}</span>
                </div>

                {/* Feature Tags */}
                <div className="space-y-1 pt-1">
                  {p.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-[11px] text-slate-300 font-normal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-white/10 space-y-2">
                {onOpenWizardWithPlatform && (
                  <button
                    onClick={() => {
                      audioEngine.playCommandSweep();
                      onOpenWizardWithPlatform(p.name);
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow-md"
                  >
                    <Sparkles className="w-3 h-3 text-cyan-300" />
                    <span>Start 20-Q Wizard for {p.name.split(' ')[0]}</span>
                  </button>
                )}

                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-[#091126] hover:bg-[#0f1b3c] border border-white/10 text-slate-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                >
                  <span>Visit {p.name} Website</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
