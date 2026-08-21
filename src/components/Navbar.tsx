import React from 'react';
import { Menu, User, Zap, Sparkles } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { MagneticElement } from './MagneticElement';
import { UserProfile } from '../services/userService';
import { PromptXLogo } from './PromptXLogo';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onToggleDrawer: () => void;
  audioActive: boolean;
  setAudioActive: (active: boolean) => void;
  user?: UserProfile | null;
  onOpenLogin?: (mode?: 'login' | 'register') => void;
  onOpenPaymentModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onToggleDrawer,
  user,
  onOpenLogin,
  onOpenPaymentModal,
}) => {
  const isAdmin = user?.isAdmin || user?.email?.toLowerCase() === 'dattaarnesh@gmail.com';
  const isFreeTier = !user || user.plan === 'free';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 sm:h-16 bg-[#02050f]/95 backdrop-blur-2xl px-3 sm:px-6 flex items-center justify-between transition-all font-sans shadow-[0_12px_40px_rgba(0,0,0,0.9)] border-b border-white/10 relative">
      
      {/* Left Zone: Hamburger Drawer + Brand Wordmark + Admin Badge */}
      <div className="flex items-center space-x-2.5 sm:space-x-3.5 shrink-0">
        {/* Circle Hamburger Drawer Trigger */}
        <MagneticElement audioFeedback="click" onClick={onToggleDrawer}>
          <button
            type="button"
            className="p-2 rounded-full bg-[#0b1329] border border-blue-500/30 text-slate-200 hover:text-white transition-all duration-200 cursor-pointer shadow-md"
            aria-label="Toggle Navigation Dock"
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        </MagneticElement>

        {/* Logo Emblem & Brand Wordmark: PromptX AI + ADMIN Badge */}
        <div
          onClick={() => onNavigate('landing')}
          className="flex items-center space-x-2.5 cursor-pointer group select-none shrink-0"
        >
          <PromptXLogo sizeClassName="w-9 h-9 sm:w-10 sm:h-10" />

          <div className="flex flex-col justify-center leading-tight">
            <div className="flex items-center space-x-2">
              <span className="font-black text-base sm:text-lg text-amber-400 tracking-tight drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]">
                PromptX
              </span>
              {/* ADMIN Badge beside logo name when admin is logged in */}
              {isAdmin && (
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-black border border-amber-400/50 uppercase tracking-widest shrink-0 shadow-[0_0_10px_rgba(245,158,11,0.3)]">
                  ADMIN
                </span>
              )}
            </div>
            <span className="text-[10px] sm:text-[11px] font-bold text-white leading-none mt-0.5 whitespace-nowrap truncate max-w-[150px] sm:max-w-none">
              Precision AI Prompt Generator
            </span>
          </div>
        </div>
      </div>

      {/* Right Zone: Controls + Login or PromptX [Tier] User Pill */}
      <div className="flex items-center space-x-2 text-xs font-semibold shrink-0">
        {!user ? (
          /* NOT LOGGED IN: Show Log In (Blue) & Sign Up (White) Buttons */
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                audioEngine.playHoverClick();
                if (onOpenLogin) onOpenLogin('login');
              }}
              className="px-3 sm:px-4 py-1.5 text-white bg-blue-600 hover:bg-blue-500 font-black text-xs rounded-full transition-all cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.5)] whitespace-nowrap shrink-0"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playHoverClick();
                if (onOpenLogin) onOpenLogin('register');
              }}
              className="px-3 sm:px-4 py-1.5 text-slate-950 bg-white hover:bg-slate-100 font-black text-xs rounded-full transition-all cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.4)] whitespace-nowrap shrink-0"
            >
              Sign Up
            </button>
          </div>
        ) : (
          /* LOGGED IN: Show PromptX [Tier] Badge & User Name */
          <div className="flex items-center space-x-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                audioEngine.playHoverClick();
                onNavigate(user.isAdmin ? 'controlCenter' : 'projects');
              }}
              className="px-3 sm:px-4 py-1.5 rounded-full bg-[#0a1128] border border-amber-400/60 flex items-center space-x-2 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all cursor-pointer shrink-0 group hover:border-amber-400"
            >
              <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300 text-[10px] font-black border border-amber-400/40 shrink-0">
                <User className="w-3 h-3 text-amber-300 stroke-[2.5]" />
              </div>
              <div className="flex items-center space-x-1.5 min-w-0">
                <span className="font-black text-xs text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 tracking-tight whitespace-nowrap truncate max-w-[90px] sm:max-w-[140px]">
                  {user.name}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 font-extrabold text-[10px] uppercase whitespace-nowrap shrink-0">
                  PromptX {user.plan}
                </span>
              </div>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
