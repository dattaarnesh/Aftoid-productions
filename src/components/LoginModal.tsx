import React, { useState } from 'react';
import { X, Lock, Mail, Phone, CheckCircle2, Sparkles, User } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { registerOrLoginUser } from '../services/userService';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userName: string, userEmail: string) => void;
  initialTab?: 'login' | 'register';
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  initialTab = 'login',
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  // Form fields - Empty defaults (No admin email/password hardcoded!)
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsAuthenticating(true);
    audioEngine.playCommandSweep();

    setTimeout(() => {
      setIsAuthenticating(false);
      const user = registerOrLoginUser(email.trim(), name.trim(), phone.trim());
      onLoginSuccess(user.name, user.email);
      onClose();
    }, 500);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsAuthenticating(true);
    audioEngine.playCommandSweep();

    setTimeout(() => {
      setIsAuthenticating(false);
      const user = registerOrLoginUser(
        email.trim(),
        name.trim() || email.split('@')[0],
        phone.trim() || '+91 9831272230'
      );
      onLoginSuccess(user.name, user.email);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl font-sans">
      <div className="relative w-full max-w-md p-6 sm:p-8 bg-[#090e1e] border border-cyan-500/30 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(245,158,11,0.2)] space-y-6 font-bold text-slate-100">

        {/* Close Button */}
        <button
          onClick={() => {
            audioEngine.playHoverClick();
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3.5 pt-1">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 p-0.5 shadow-[0_0_25px_rgba(245,158,11,0.4)] shrink-0 flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-[#0d1322] flex items-center justify-center font-black text-amber-300 text-sm">
              PX
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight leading-tight">
              {activeTab === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h2>
            <p className="text-xs text-amber-400 font-extrabold mt-0.5 tracking-wide">
              PromptX AI — Precision Prompt Generator
            </p>
          </div>
        </div>

        {/* Login / Register Dual Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-[#050814] p-1.5 rounded-2xl shadow-inner">
          <button
            type="button"
            onClick={() => {
              setActiveTab('login');
              audioEngine.playHoverClick();
            }}
            className={`py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'login'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('register');
              audioEngine.playHoverClick();
            }}
            className={`py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'register'
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-lg'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Register (Free Access)
          </button>
        </div>

        {/* Form: LOGIN */}
        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200 block">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050814] text-slate-100 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-inner border border-white/10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200 block">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050814] text-slate-100 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-inner border border-white/10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:brightness-110 text-white font-black text-xs tracking-wider uppercase flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(37,99,235,0.4)] cursor-pointer"
            >
              {isAuthenticating ? (
                <Sparkles className="w-4 h-4 animate-spin text-white" />
              ) : (
                <span>ENTER PROMPTX SYSTEM</span>
              )}
            </button>
          </form>
        )}

        {/* Form: REGISTER */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200 block">
                Full Name
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050814] text-slate-100 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-inner border border-white/10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200 block">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050814] text-slate-100 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-inner border border-white/10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200 block">
                Phone Contact Number
              </label>
              <div className="relative flex items-center">
                <Phone className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98312 72230"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050814] text-slate-100 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-inner border border-white/10 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-200 block">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050814] text-slate-100 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-inner border border-white/10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:brightness-110 text-white font-black text-xs tracking-wider uppercase flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(37,99,235,0.4)] cursor-pointer"
            >
              {isAuthenticating ? (
                <Sparkles className="w-4 h-4 animate-spin text-white" />
              ) : (
                <span>REGISTER & ENTER PROMPTX</span>
              )}
            </button>
          </form>
        )}

        {/* Demo Admin Sign In Quick Button */}
        <div className="pt-2 border-t border-white/10 text-center">
          <button
            onClick={() => {
              setIsAuthenticating(true);
              audioEngine.playCommandSweep();
              setTimeout(() => {
                setIsAuthenticating(false);
                onLoginSuccess('Arnesh Datta', 'dattaarnesh@gmail.com');
                onClose();
              }, 400);
            }}
            className="w-full py-2.5 rounded-xl bg-[#050814] text-amber-300 hover:text-amber-200 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md border border-amber-500/30"
          >
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Demo Sign In as Admin (Arnesh Datta)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
