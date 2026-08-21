import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Code2,
  Volume2,
  VolumeX,
  Gauge,
  Calendar,
  Layers,
  Activity,
  Sliders,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Send,
  Zap,
  Terminal,
  Cpu,
  Clock,
  ShieldCheck,
  Check,
  ChevronRight,
  Sun,
  Moon,
  Compass,
  ArrowUpRight,
  Video,
  Mic,
  FileText,
  Workflow,
  MousePointer,
  Server,
  Database,
  MessageSquare,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

// ==========================================
// MODEL 1: CODERSHUB EDTECH ACADEMY PREVIEW
// ==========================================
export const CodersHubPreview: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<'react' | 'rust' | 'ai'>('react');
  const [code, setCode] = useState(
    `// React 19 Custom Hook Challenge\nfunction usePromptXEngine(apiKey) {\n  const [status, setStatus] = React.useState('ready');\n  const executePrompt = async (promptText) => {\n    setStatus('compiling');\n    return { success: true, latencyMs: 42 };\n  };\n  return { status, executePrompt };\n}`
  );
  const [terminalOutput, setTerminalOutput] = useState<string[]>(['[System] Sandbox initialized. Ready to compile.']);
  const [isRunning, setIsRunning] = useState(false);
  const [mentorDrawerOpen, setMentorDrawerOpen] = useState(false);

  const handleRunCode = () => {
    audioEngine.playCommandSweep();
    setIsRunning(true);
    setTerminalOutput((prev) => [...prev, `> Executing ${activeTrack.toUpperCase()} challenge test suite...`]);
    setTimeout(() => {
      setIsRunning(false);
      setTerminalOutput((prev) => [
        ...prev,
        `[Passed] Test 1: Hook initialization ok`,
        `[Passed] Test 2: Async execution returned latency 42ms`,
        `🎉 All tests passed! +250 XP earned.`,
      ]);
    }, 600);
  };

  return (
    <div className="rounded-2xl bg-[#070b18] border border-cyan-500/30 overflow-hidden text-left font-sans shadow-xl">
      {/* Mini Header */}
      <div className="p-3 bg-[#0a1024] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-black text-white font-mono">CodersHub Studio v2.4</span>
        </div>
        <div className="flex space-x-1">
          {(['react', 'rust', 'ai'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setActiveTrack(t);
                if (t === 'react') setCode(`function usePromptXEngine() { return 'React 19 Ready'; }`);
                if (t === 'rust') setCode(`pub fn main() { println!("Hello from Rust Microservice!"); }`);
                if (t === 'ai') setCode(`const response = await ai.generate({ prompt: "Synthesize API" });`);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold capitalize transition-all cursor-pointer ${
                activeTrack === t ? 'bg-cyan-500 text-black' : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Console */}
      <div className="p-3 space-y-3">
        <div className="relative rounded-xl bg-[#030611] p-3 border border-white/10 font-mono text-xs text-cyan-200">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-24 bg-transparent outline-none resize-none font-mono text-xs text-cyan-200"
          />
          <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[10px]">
            <span className="text-slate-400">Target: ESNext / WebAssembly</span>
            <div className="flex gap-2">
              <button
                onClick={() => setMentorDrawerOpen(!mentorDrawerOpen)}
                className="px-2 py-1 rounded bg-indigo-900/60 hover:bg-indigo-800 text-indigo-300 font-bold cursor-pointer"
              >
                {mentorDrawerOpen ? 'Close AI Mentor' : '💡 Ask AI Mentor'}
              </button>
              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="px-3 py-1 rounded bg-cyan-500 hover:bg-cyan-400 text-black font-black flex items-center gap-1 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>{isRunning ? 'Compiling...' : 'Run Code'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* AI Mentor Drawer */}
        {mentorDrawerOpen && (
          <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-500/40 text-xs text-indigo-200 animate-fadeIn space-y-1">
            <span className="font-bold text-amber-300">🤖 AI Mentor Analysis:</span>
            <p className="text-[11px] leading-relaxed">
              Your function structure is clean. Consider wrapping `executePrompt` inside `useCallback` to prevent unnecessary re-renders in heavy production apps.
            </p>
          </div>
        )}

        {/* Console Log */}
        <div className="rounded-xl bg-black p-2.5 font-mono text-[11px] text-emerald-400 max-h-24 overflow-y-auto border border-emerald-500/20">
          {terminalOutput.map((log, i) => (
            <div key={i}>{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 2: OMAKASE CULINARY STUDIO PREVIEW
// ==========================================
export const OmakasePreview: React.FC = () => {
  const courses = [
    { name: '1. Amuse-Bouche', dish: 'Kumamoto Oyster & Yuzu Foam', origin: 'Miyagi Prefecture' },
    { name: '2. Uni Symphony', dish: 'Hokkaido Sea Urchin & Black Caviar', origin: 'Hokkaido Bay' },
    { name: '3. Miyazaki Wagyu', dish: 'A5 BMS12 Beef & Truffle Soy', origin: 'Miyazaki' },
    { name: '4. Matcha Silk', dish: 'Uji Matcha Soufflé & Gold Leaf', origin: 'Kyoto' },
  ];
  const [selectedCourse, setSelectedCourse] = useState(1);
  const [sakeIntensity, setSakeIntensity] = useState(25);
  const [booked, setBooked] = useState(false);

  return (
    <div className="rounded-2xl bg-[#080608] border border-amber-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#110c0e] border-b border-amber-500/20 flex justify-between items-center">
        <span className="text-xs font-serif font-black text-amber-400 tracking-wider">
          🍣 OMAKASE EXECUTIVE DINING
        </span>
        <span className="text-[10px] text-amber-200/60 font-mono">Counter Seating Only</span>
      </div>

      <div className="p-3 space-y-3">
        {/* Course Cards */}
        <div className="grid grid-cols-2 gap-2">
          {courses.map((c, idx) => (
            <button
              key={idx}
              onClick={() => {
                audioEngine.playHoverClick();
                setSelectedCourse(idx);
              }}
              className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
                selectedCourse === idx
                  ? 'bg-amber-950/60 border-amber-400 text-white'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:border-amber-500/40'
              }`}
            >
              <div className="text-[10px] font-mono text-amber-400">{c.name}</div>
              <div className="text-xs font-bold text-white truncate">{c.dish}</div>
            </button>
          ))}
        </div>

        {/* Selected Course Detail */}
        <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs space-y-1">
          <div className="flex justify-between font-bold text-amber-200">
            <span>{courses[selectedCourse].dish}</span>
            <span className="text-amber-400">Sourced: {courses[selectedCourse].origin}</span>
          </div>
          <p className="text-[11px] text-slate-300">
            Hand-crafted in front of you at the master chef counter. Served with artisanal grated fresh wasabi.
          </p>
        </div>

        {/* Sake Pairing Slider */}
        <div className="p-3 rounded-xl bg-black/60 border border-white/10 space-y-1">
          <div className="flex justify-between text-[11px] font-mono text-amber-300">
            <span>Sake Pairing Intensity:</span>
            <span>{sakeIntensity}% (Junmai Daiginjo 2018)</span>
          </div>
          <input
            type="range"
            min="10"
            max="50"
            value={sakeIntensity}
            onChange={(e) => setSakeIntensity(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Reserve Button */}
        <button
          onClick={() => {
            audioEngine.playCommandSweep();
            setBooked(true);
            setTimeout(() => setBooked(false), 3000);
          }}
          className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs transition-all cursor-pointer"
        >
          {booked ? '✓ VIP Counter Table Reserved!' : 'Reserve Chef Table (2 Seats)'}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 3: TOURBILLON SWISS WATCH PREVIEW
// ==========================================
export const TourbillonPreview: React.FC = () => {
  const [rotationAngle, setRotationAngle] = useState(45);
  const [casing, setCasing] = useState<'Rose Gold' | 'Titanium' | 'Platinum'>('Rose Gold');
  const [isTicking, setIsTicking] = useState(false);

  const priceMap = { 'Rose Gold': 42000, Titanium: 32000, Platinum: 58000 };

  return (
    <div className="rounded-2xl bg-[#030612] border border-yellow-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#080d21] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-serif font-bold text-yellow-400 tracking-wider">
          ⌚ TOURBILLON SKELETON N°07
        </span>
        <span className="text-xs font-mono font-bold text-emerald-400">
          ${priceMap[casing].toLocaleString()} USD
        </span>
      </div>

      <div className="p-3 space-y-3">
        {/* Interactive Rotatable Dial Simulator */}
        <div className="relative h-32 rounded-xl bg-[#060a1c] border border-white/10 flex items-center justify-center overflow-hidden">
          {/* Animated Balance Wheel Dial Graphic */}
          <div
            className="w-24 h-24 rounded-full border-4 border-yellow-400/80 flex items-center justify-center relative transition-transform duration-300 shadow-[0_0_30px_rgba(234,179,8,0.3)]"
            style={{ transform: `rotate(${rotationAngle}deg)` }}
          >
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-yellow-200 animate-spin" style={{ animationDuration: isTicking ? '1s' : '8s' }} />
            <div className="absolute w-1 h-10 bg-yellow-400 rounded-full" />
            <div className="absolute w-8 h-1 bg-yellow-200 rounded-full" />
          </div>

          <div className="absolute bottom-2 left-3 text-[10px] font-mono text-slate-400">
            Drag angle: {rotationAngle}°
          </div>
        </div>

        {/* Dial Angle Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-mono text-slate-300">
            <span>360° Movement Inspection:</span>
            <span>{rotationAngle}° Rotated</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={rotationAngle}
            onChange={(e) => setRotationAngle(Number(e.target.value))}
            className="w-full accent-yellow-400 cursor-pointer"
          />
        </div>

        {/* Casing & SFX Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1">
            {(['Rose Gold', 'Titanium', 'Platinum'] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  audioEngine.playHoverClick();
                  setCasing(m);
                }}
                className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer ${
                  casing === m ? 'bg-yellow-500 text-black' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              audioEngine.playHoverClick();
              setIsTicking(!isTicking);
            }}
            className={`px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
              isTicking ? 'bg-emerald-500 text-black' : 'bg-white/10 text-white'
            }`}
          >
            <Volume2 className="w-3 h-3" />
            <span>{isTicking ? '28,800 VpH ON' : 'Audio SFX'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 4: VELOCITA HYPERCAR PREVIEW
// ==========================================
export const VelocitaPreview: React.FC = () => {
  const [paintColor, setPaintColor] = useState('#ef4444');
  const [trackMode, setTrackMode] = useState(false);
  const [rpm, setRpm] = useState(1200);

  const handleRevEngine = () => {
    audioEngine.playCommandSweep();
    setRpm(8500);
    setTimeout(() => setRpm(1200), 1200);
  };

  return (
    <div className="rounded-2xl bg-[#040711] border border-lime-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#0a0f24] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-black text-lime-400 tracking-wider">
          🏎️ VELOCITA V12 HYPERCAR
        </span>
        <span className="text-[10px] font-mono text-slate-300">1,100 HP • 0-60 in 2.1s</span>
      </div>

      <div className="p-3 space-y-3">
        {/* Car Silhouette Canvas with Active Color & Aero Wing */}
        <div className="relative h-28 rounded-xl bg-black border border-white/10 flex items-center justify-center overflow-hidden">
          {/* Animated Vehicle Silhouette */}
          <div
            className="w-48 h-14 rounded-3xl transition-all duration-300 relative flex items-center justify-center shadow-lg"
            style={{ backgroundColor: paintColor }}
          >
            {/* Windshield */}
            <div className="w-20 h-6 bg-slate-900/90 rounded-t-xl border border-white/20" />

            {/* Active Spoiler Wing */}
            <div
              className={`absolute -top-2 right-2 w-12 h-2 rounded bg-slate-200 transition-all duration-300 ${
                trackMode ? '-translate-y-2 rotate-12 bg-lime-400' : ''
              }`}
            />
          </div>

          <div className="absolute top-2 left-3 text-[10px] font-mono text-lime-400">
            {trackMode ? '⚡ TRACK MODE ENGAGED (HIGH DOWNFORCE)' : 'STREET MODE'}
          </div>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-2 gap-2">
          {/* Color Switcher */}
          <div className="p-2 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 block">Paint Finish:</span>
            <div className="flex gap-1.5">
              {[
                { name: 'Rosso Corsa', hex: '#ef4444' },
                { name: 'Mantis Green', hex: '#84cc16' },
                { name: 'Liquid Gold', hex: '#eab308' },
                { name: 'Stealth Carbon', hex: '#1e293b' },
              ].map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setPaintColor(c.hex)}
                  className="w-6 h-6 rounded-full border border-white/40 cursor-pointer transition-transform hover:scale-110"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* RPM & Rev Engine */}
          <div className="p-2 rounded-xl bg-white/5 border border-white/10 space-y-1 text-center">
            <div className="flex justify-between text-[10px] font-mono text-slate-300">
              <span>RPM Gauge:</span>
              <span className="text-lime-400 font-bold">{rpm} RPM</span>
            </div>
            <button
              onClick={handleRevEngine}
              className="w-full py-1 rounded bg-lime-500 hover:bg-lime-400 text-black font-black text-[11px] cursor-pointer"
            >
              🔥 Rev V12 Engine
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 5: LOFT360 PENTHOUSE PREVIEW
// ==========================================
export const Loft360Preview: React.FC = () => {
  const [timeOfDay, setTimeOfDay] = useState(14);
  const [selectedRoom, setSelectedRoom] = useState<'master' | 'terrace' | 'wine'>('master');

  const roomDetails = {
    master: { title: 'Master Sky Suite', size: '920 sq ft', view: '360° Skyline View' },
    terrace: { title: 'Infinity Pool Terrace', size: '1,400 sq ft', view: 'Heated Ocean View Pool' },
    wine: { title: 'Sommelier Wine Vault', size: '450 sq ft', view: 'Climate-Controlled 1,200 Bottles' },
  };

  return (
    <div className="rounded-2xl bg-[#090b14] border border-blue-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#0f1428] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-black text-blue-400 tracking-wider">
          🏛️ LOFT360 SKY PENTHOUSE 88
        </span>
        <span className="text-xs font-mono font-bold text-amber-300">$18,500,000 USD</span>
      </div>

      <div className="p-3 space-y-3">
        {/* Floorplan Layout Node Canvas */}
        <div
          className="relative h-28 rounded-xl border border-white/10 p-3 transition-colors duration-500 flex items-center justify-around"
          style={{
            backgroundColor: timeOfDay > 18 || timeOfDay < 7 ? '#030611' : '#1e293b',
          }}
        >
          {(['master', 'terrace', 'wine'] as const).map((r) => (
            <button
              key={r}
              onClick={() => {
                audioEngine.playHoverClick();
                setSelectedRoom(r);
              }}
              className={`p-2 rounded-xl text-center border transition-all cursor-pointer ${
                selectedRoom === r
                  ? 'bg-blue-600 border-white text-white shadow-lg'
                  : 'bg-black/40 border-white/10 text-slate-300 hover:border-blue-400'
              }`}
            >
              <div className="text-[10px] font-bold">{roomDetails[r].title}</div>
              <div className="text-[9px] font-mono text-blue-200">{roomDetails[r].size}</div>
            </button>
          ))}
        </div>

        {/* Sun Lighting Slider */}
        <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 space-y-1">
          <div className="flex justify-between text-[10px] font-mono text-slate-300">
            <span>Spatial Sun Lighting Simulation:</span>
            <span className="text-blue-300 font-bold">{timeOfDay}:00 {timeOfDay >= 12 ? 'PM' : 'AM'}</span>
          </div>
          <input
            type="range"
            min="6"
            max="22"
            value={timeOfDay}
            onChange={(e) => setTimeOfDay(Number(e.target.value))}
            className="w-full accent-blue-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 6: ALPHAQUANTUM ALGO TRADING PREVIEW
// ==========================================
export const AlphaQuantumPreview: React.FC = () => {
  const [leverage, setLeverage] = useState(10);
  const [executedOrder, setExecutedOrder] = useState(false);

  return (
    <div className="rounded-2xl bg-[#02050e] border border-emerald-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#080e21] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-mono font-black text-emerald-400">
          📈 ALPHAQUANTUM TRADING DESK
        </span>
        <span className="text-xs font-mono font-bold text-white">BTC/USD $96,480.50</span>
      </div>

      <div className="p-3 space-y-3">
        {/* Candlestick Simulator Canvas */}
        <div className="h-24 rounded-xl bg-black border border-white/10 p-2 flex items-end justify-between gap-1 overflow-hidden">
          {[60, 75, 45, 90, 80, 110, 95, 130, 120, 150, 140, 170].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
              <div
                className={`w-full rounded ${i % 2 === 0 ? 'bg-emerald-500' : 'bg-red-500'}`}
                style={{ height: `${h * 0.4}px` }}
              />
            </div>
          ))}
        </div>

        {/* Order Form & Execution */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 space-y-1">
            <span className="text-[10px] font-mono text-slate-400">Leverage: {leverage}x</span>
            <input
              type="range"
              min="1"
              max="50"
              value={leverage}
              onChange={(e) => setLeverage(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <button
            onClick={() => {
              audioEngine.playCommandSweep();
              setExecutedOrder(true);
              setTimeout(() => setExecutedOrder(false), 2500);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs cursor-pointer shrink-0"
          >
            {executedOrder ? '✓ Order Filled!' : 'Execute TWAP Buy'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 7: VELOX KINETIC APPAREL PREVIEW
// ==========================================
export const VeloxPreview: React.FC = () => {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="rounded-2xl bg-[#060814] border border-violet-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#0d1026] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-black text-violet-400 tracking-wider">
          🛍️ VELOX KINETIC STORE
        </span>
        <div className="px-2.5 py-1 rounded-full bg-violet-950 border border-violet-500/40 text-violet-300 text-[10px] font-bold">
          Cart ({cartCount})
        </div>
      </div>

      <div className="p-3 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: 'Cyber Parka v2', price: '$240' },
            { name: 'Kinetic Runners', price: '$180' },
          ].map((prod, i) => (
            <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-xs font-bold text-white">{prod.name}</div>
              <div className="text-[11px] font-mono text-violet-300">{prod.price}</div>
              <button
                onClick={() => {
                  audioEngine.playHoverClick();
                  setCartCount((c) => c + 1);
                }}
                className="w-full py-1 rounded bg-violet-600 hover:bg-violet-500 text-white font-bold text-[10px] cursor-pointer"
              >
                + Add To Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 8: PULSECARE TELEMEDICINE PREVIEW
// ==========================================
export const PulseCarePreview: React.FC = () => {
  const [step, setStep] = useState(1);
  const [painLevel, setPainLevel] = useState(3);

  return (
    <div className="rounded-2xl bg-[#040a16] border border-teal-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#091328] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-black text-teal-400 tracking-wider">
          ❤️ PULSECARE TELEMEDICINE
        </span>
        <span className="text-[10px] font-mono text-emerald-400">Dr. Sarah Jenkins Online</span>
      </div>

      <div className="p-3 space-y-3">
        {step === 1 ? (
          <div className="space-y-2">
            <span className="text-xs font-bold text-white">Step 1: Symptom Severity Index</span>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-300">
                <span>Pain Level:</span>
                <span className="text-teal-300 font-bold">{painLevel} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={painLevel}
                onChange={(e) => setPainLevel(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer"
              />
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full py-1.5 rounded bg-teal-500 text-black font-bold text-xs cursor-pointer"
            >
              Proceed to Consult Queue →
            </button>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-teal-950/40 border border-teal-500/30 space-y-2 text-center">
            <Video className="w-6 h-6 text-teal-400 mx-auto animate-bounce" />
            <div className="text-xs font-bold text-white">Virtual Consult Room Ready</div>
            <div className="text-[10px] text-slate-300 font-mono">Vitals: HR 74 BPM • SpO2 99%</div>
            <button
              onClick={() => setStep(1)}
              className="px-3 py-1 rounded bg-white/10 text-white text-[10px] font-bold cursor-pointer"
            >
              ← Back to Triage
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// MODEL 9: RHYTHMSTUDIO DAW PREVIEW
// ==========================================
export const RhythmStudioPreview: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(124);

  return (
    <div className="rounded-2xl bg-[#060812] border border-amber-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#0d1226] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-black text-amber-400 tracking-wider">
          🎧 RHYTHMSTUDIO DAW
        </span>
        <span className="text-[10px] font-mono text-cyan-300">{bpm} BPM • Stereo 48kHz</span>
      </div>

      <div className="p-3 space-y-3">
        {/* Sequencer Grid Pads */}
        <div className="grid grid-cols-8 gap-1">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={`h-6 rounded border transition-all ${
                isPlaying && i % 4 === 0 ? 'bg-amber-400 border-white' : 'bg-white/10 border-white/5'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              audioEngine.playHoverClick();
              setIsPlaying(!isPlaying);
            }}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer ${
              isPlaying ? 'bg-amber-500 text-black' : 'bg-white/10 text-white'
            }`}
          >
            {isPlaying ? '⏸ Pause DAW' : '▶ Play 16-Step Loop'}
          </button>

          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-300">
            <span>BPM:</span>
            <input
              type="number"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-12 bg-black border border-white/20 rounded px-1 text-center font-bold text-amber-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// MODEL 10: WORKFLOWX AUTOMATION PREVIEW
// ==========================================
export const WorkflowXPreview: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="rounded-2xl bg-[#030612] border border-blue-500/30 overflow-hidden text-left font-sans shadow-xl">
      <div className="p-3 bg-[#090e24] border-b border-white/10 flex justify-between items-center">
        <span className="text-xs font-black text-blue-400 tracking-wider">
          ⚡ WORKFLOWX API PIPELINE
        </span>
        <span className="text-[10px] font-mono text-emerald-400">4 Connected Nodes</span>
      </div>

      <div className="p-3 space-y-3">
        {/* Node Graph Connection Canvas */}
        <div className="p-3 rounded-xl bg-black border border-white/10 flex items-center justify-between gap-1 text-[10px] font-mono">
          <div className="p-1.5 rounded bg-blue-950 border border-blue-500 text-blue-300">HTTP Webhook</div>
          <div className="w-4 h-0.5 bg-blue-500" />
          <div className="p-1.5 rounded bg-indigo-950 border border-indigo-500 text-indigo-300">AI PromptX</div>
          <div className="w-4 h-0.5 bg-indigo-500" />
          <div className="p-1.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-300">PostgreSQL</div>
        </div>

        <button
          onClick={() => {
            audioEngine.playCommandSweep();
            setIsRunning(true);
            setTimeout(() => setIsRunning(false), 2000);
          }}
          className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer"
        >
          {isRunning ? '⚡ Testing Webhook Payload Transmission...' : 'Run Pipeline Test'}
        </button>
      </div>
    </div>
  );
};
