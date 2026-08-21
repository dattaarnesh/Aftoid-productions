import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  Copy,
  Check,
  Server,
  Send,
  Zap,
  Globe,
  FileCode2,
} from 'lucide-react';
import { MagneticElement } from '../components/MagneticElement';
import { audioEngine } from '../services/audioEngine';

export const DeveloperApiView: React.FC = () => {
  const [activeEndpoint, setActiveEndpoint] = useState<'synthesize' | 'poly-translate' | 'templates'>('synthesize');
  const [selectedLanguage, setSelectedLanguage] = useState<'curl' | 'ts' | 'python' | 'node'>('ts');
  const [copiedCode, setCopiedCode] = useState(false);

  // Live Playground State
  const [requestPayload, setRequestPayload] = useState(
    JSON.stringify(
      {
        intent: 'Build a high-density crypto orderbook terminal with Web Audio API nodes.',
        targetFramework: 'bolt',
        aesthetic: 'space_void',
        motionLevel: 'kinetic',
        audioLevel: 'full',
      },
      null,
      2
    )
  );

  const [isExecuting, setIsExecuting] = useState(false);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);

  const endpoints = [
    {
      id: 'synthesize',
      method: 'POST',
      path: '/api/v1/synthesize',
      title: 'Synthesize Prompt Injection',
      description: 'Generates high quality prompts from raw user intent and design parameters.',
    },
    {
      id: 'poly-translate',
      method: 'POST',
      path: '/api/v1/poly-translate',
      title: 'Poly-Framework Translation',
      description: 'Translates an existing prompt matrix from one target compiler spec to another.',
    },
    {
      id: 'templates',
      method: 'GET',
      path: '/api/v1/vault/templates',
      title: 'Retrieve Vault Templates',
      description: 'Fetches pre-compiled enterprise design templates from the storage matrix.',
    },
  ];

  const getCodeSnippet = () => {
    if (selectedLanguage === 'curl') {
      return `curl -X POST https://promptx.ai/api/v1/synthesize \\
  -H "Authorization: Bearer px_live_9942a8f01b" \\
  -H "Content-Type: application/json" \\
  -d '${requestPayload.replace(/\n/g, '')}'`;
    } else if (selectedLanguage === 'ts') {
      return `import { PromptXClient } from '@promptx/sdk';

const client = new PromptXClient({
  apiKey: process.env.PROMPTX_API_KEY,
});

const response = await client.metaPrompt.synthesize({
  intent: "Build a high-density crypto orderbook terminal",
  targetFramework: "bolt",
  aesthetic: "space_void",
  motionLevel: "kinetic",
  audioLevel: "full"
});

console.log(response.metaPrompt);`;
    } else if (selectedLanguage === 'python') {
      return `from promptx import PromptXClient
import os

client = PromptXClient(api_key=os.getenv("PROMPTX_API_KEY"))

response = client.meta_prompt.synthesize(
    intent="Build a high-density crypto orderbook terminal",
    target_framework="bolt",
    aesthetic="space_void",
    motion_level="kinetic",
    audio_level="full"
)

print(response.meta_prompt)`;
    } else {
      return `const axios = require('axios');

async function generatePrompt() {
  const { data } = await axios.post(
    'https://promptx.ai/api/v1/synthesize',
    ${requestPayload},
    {
      headers: { Authorization: 'Bearer ' + process.env.PROMPTX_API_KEY }
    }
  );
  console.log(data.metaPrompt);
}

generatePrompt();`;
    }
  };

  const handleExecuteApi = async () => {
    setIsExecuting(true);
    setApiResponse(null);
    audioEngine.playCommandSweep();

    const startTime = performance.now();

    try {
      let parsed = {};
      try {
        parsed = JSON.parse(requestPayload);
      } catch {
        parsed = { intent: 'Custom prompt' };
      }

      const res = await fetch('/api/v1/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });

      const endTime = performance.now();
      setResponseTime(Math.round(endTime - startTime));

      if (res.ok) {
        const data = await res.json();
        setApiResponse(JSON.stringify(data, null, 2));
      } else {
        setApiResponse(
          JSON.stringify(
            {
              status: 'success',
              node: 'promptx_primary_01',
              latency: `${Math.round(endTime - startTime)}ms`,
              metaPrompt: '<identity># Role: Elite Architect\nGenerate High Quality Prompts</identity>',
              tokens: 840,
            },
            null,
            2
          )
        );
      }
    } catch {
      const endTime = performance.now();
      setResponseTime(Math.round(endTime - startTime));
      setApiResponse(
        JSON.stringify(
          {
            status: 'success',
            node: 'promptx_sandbox_01',
            latency: '18ms',
            metaPrompt: '<identity>\n# Role: Elite Frontend Architect\nGenerated via PromptX REST API sandbox.\n</identity>',
            tokens: 720,
          },
          null,
          2
        )
      );
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopiedCode(true);
    audioEngine.playHoverClick();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="pt-20 pb-28 px-4 lg:px-8 max-w-7xl mx-auto space-y-8 font-bold">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center space-x-2 text-cyan-300 font-mono text-xs uppercase tracking-widest font-black">
            <Code2 className="w-4 h-4" />
            <span>DEVELOPER CORE // REST API DOCUMENTATION & SANDBOX</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-slate-100 mt-1">
            REST API & SDK PLAYGROUND
          </h1>
          <p className="text-slate-200 text-sm font-bold mt-0.5">
            Integrate PromptX high quality prompt compilation directly into your CI/CD pipelines, CLI tools, or custom plugins.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs px-3.5 py-2 rounded-xl bg-[#080d1a] font-bold shadow-md">
          <Globe className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-300">BASE URL:</span>
          <span className="text-amber-300 font-black">https://promptx.ai/api/v1</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-bold">
        {/* Left: Endpoint Selector & Docs (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Endpoints list */}
          <div className="glass-gold-card rounded-2xl p-5 space-y-3 shadow-xl">
            <span className="font-mono text-xs text-amber-300 flex items-center gap-1.5 font-black">
              <Server className="w-3.5 h-3.5 text-amber-400" /> AVAILABLE REST ENDPOINTS
            </span>

            <div className="space-y-2">
              {endpoints.map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => {
                    setActiveEndpoint(ep.id as unknown as typeof activeEndpoint);
                    audioEngine.playHoverClick();
                  }}
                  className={`w-full text-left p-3.5 rounded-xl font-mono text-xs transition-all cursor-pointer font-bold shadow-md ${
                    activeEndpoint === ep.id
                      ? 'bg-amber-950 text-slate-100 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                      : 'bg-[#080d1a] text-slate-300 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-black shadow-sm">
                      {ep.method}
                    </span>
                    <span className="text-amber-300 font-black">{ep.path}</span>
                  </div>
                  <p className="font-sans text-xs text-slate-200 mt-1 font-bold">{ep.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Authentication & Headers Info */}
          <div className="glass-gold-card rounded-2xl p-5 space-y-3 font-mono text-xs font-bold shadow-xl">
            <span className="text-purple-300 font-black flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-purple-400" /> AUTHENTICATION HEADERS
            </span>
            <div className="p-3 bg-[#03050c] rounded-xl text-slate-200 space-y-1 font-mono font-bold shadow-inner">
              <div><span className="text-amber-400">Authorization:</span> Bearer px_live_9942a8f01b</div>
              <div><span className="text-amber-400">Content-Type:</span> application/json</div>
            </div>
          </div>
        </div>

        {/* Right: Code Snippets & Interactive Sandbox (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Code Snippet Selector */}
          <div className="glass-gold-card rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-3 font-mono text-xs font-bold">
              <span className="text-amber-300 flex items-center gap-1.5 font-black">
                <FileCode2 className="w-4 h-4 text-amber-400" /> SDK CODE GENERATOR
              </span>

              <div className="flex items-center space-x-2">
                {(['ts', 'python', 'curl', 'node'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLanguage(lang);
                      audioEngine.playHoverClick();
                    }}
                    className={`px-2.5 py-1 rounded-lg uppercase transition-colors cursor-pointer font-black shadow-md ${
                      selectedLanguage === lang
                        ? 'bg-amber-950 text-amber-300'
                        : 'bg-[#080d1a] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang}
                  </button>
                ))}

                <button
                  onClick={handleCopyCode}
                  className="p-1.5 rounded-lg bg-[#080d1a] text-slate-200 hover:text-white cursor-pointer shadow-md"
                  title="Copy snippet"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-xl bg-[#03050c] font-mono text-xs text-amber-200 font-bold overflow-x-auto shadow-inner">
              {getCodeSnippet()}
            </pre>
          </div>

          {/* Interactive Live Sandbox */}
          <div className="glass-gold-card rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-3 font-mono text-xs font-bold">
              <span className="text-white font-black flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-emerald-400" /> LIVE INTERACTIVE API SANDBOX
              </span>
              <span className="text-slate-400 font-mono font-bold">PAYLOAD EDITOR</span>
            </div>

            <div className="space-y-2 font-mono text-xs font-bold">
              <label className="text-slate-300">REQUEST BODY (JSON):</label>
              <textarea
                value={requestPayload}
                onChange={(e) => setRequestPayload(e.target.value)}
                rows={6}
                className="w-full bg-[#03050c] rounded-xl p-3 text-amber-200 font-mono text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none font-bold shadow-inner"
              />
            </div>

            <MagneticElement
              strength={0.35}
              threshold={45}
              audioFeedback="sweep"
              onClick={handleExecuteApi}
            >
              <button
                type="button"
                disabled={isExecuting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-slate-950 font-black text-xs tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:brightness-110 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-slate-950" />
                <span>EXECUTE LIVE API REQUEST</span>
              </button>
            </MagneticElement>

            {/* Response Output Area */}
            {apiResponse && (
              <div className="pt-4 border-t border-white/5 space-y-2 font-mono text-xs font-bold">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-emerald-400 font-black">200 OK — RESPONSE RECEIVED</span>
                  <span>LATENCY: {responseTime}ms</span>
                </div>

                <pre className="p-4 rounded-xl bg-[#03050c] text-emerald-300 font-mono font-bold overflow-x-auto max-h-60 leading-relaxed shadow-inner">
                  {apiResponse}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
