import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Compass,
  Star,
  Send,
  Zap,
  CheckCircle2,
  ShieldAlert,
  PlusCircle,
  Eye,
  Layers,
  FolderPlus,
  CreditCard,
  Code2,
  User,
  Phone,
  Mail,
  Calendar,
  Clock,
  Edit3,
  Check,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { PromptXLogo } from './PromptXLogo';
import { UserProfile, updateUserProfile } from '../services/userService';

interface DockDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  onNavigate: (view: string) => void;
  audioActive: boolean;
  volume: number;
  onVolumeChange: (vol: number) => void;
  user?: UserProfile | null;
  onOpenLogin?: () => void;
  onOpenCreateWizard?: () => void;
  onOpenPaymentModal?: () => void;
  onProfileUpdated?: (updated: UserProfile) => void;
}

export const DockDrawer: React.FC<DockDrawerProps> = ({
  isOpen,
  onClose,
  currentView,
  onNavigate,
  user,
  onOpenLogin,
  onOpenCreateWizard,
  onOpenPaymentModal,
  onProfileUpdated,
}) => {
  const [starRating, setStarRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Profile Edit Mode State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  const isAdmin = user?.isAdmin || user?.email?.toLowerCase() === 'dattaarnesh@gmail.com';

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.email) {
      audioEngine.playCommandSweep();
      const updated = updateUserProfile(user.email, {
        name: editName.trim() || user.name,
        phone: editPhone.trim() || user.phone,
      });
      if (updated && onProfileUpdated) {
        onProfileUpdated(updated);
      }
      setIsEditingProfile(false);
    }
  };

  const navItems = [
    {
      id: 'overview',
      label: 'Overview & Mission',
      subtitle: 'Discover PromptX AI Features & Prompt Engine',
      icon: Compass,
    },
    {
      id: 'projects',
      label: 'Projects Hub',
      subtitle: 'My Premium Prompts & Saved Projects',
      icon: FolderPlus,
    },
    {
      id: 'createProject',
      label: 'Create New Project',
      subtitle: '20-Question Guided Questionnaire',
      icon: PlusCircle,
      isAction: true,
    },
    {
      id: 'exploreOutcomes',
      label: 'Explore Prompts & UI Showcase',
      subtitle: 'Sample website pictures & live prompt outcomes',
      icon: Eye,
    },
    {
      id: 'explorePlatforms',
      label: 'Explore Web Dev Platforms',
      subtitle: 'Free (AI Studio, Wix), Freemium (Lovable, Bolt) & Paid',
      icon: Layers,
    },
    {
      id: 'reviewsHub',
      label: 'User Reviews Hub',
      subtitle: 'Live community ratings & feedback',
      icon: Star,
    },
    {
      id: 'pricing',
      label: 'Plans & Subscriptions',
      subtitle: 'Pro, Premium, Hacker, and Supreme Lifetime Tiers',
      icon: CreditCard,
    },
    {
      id: 'api',
      label: 'Developer API Hub',
      subtitle: 'Interactive endpoint sandbox & SDK',
      icon: Code2,
    },
    ...(isAdmin
      ? [
          {
            id: 'controlCenter',
            label: 'Control Center (Admin)',
            subtitle: 'Excel user database, UPI payments & plan approvals',
            icon: ShieldAlert,
          },
        ]
      : []),
  ];

  const handleNavClick = (item: (typeof navItems)[0]) => {
    audioEngine.playCommandSweep();
    if (item.id === 'createProject') {
      onClose();
      onNavigate('projects');
      if (onOpenCreateWizard) onOpenCreateWizard();
    } else {
      onNavigate(item.id);
      onClose();
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedbackText.trim()) {
      audioEngine.playHoverClick();
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackText('');
        setFeedbackSubmitted(false);
      }, 2500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-start font-sans">
          {/* Dimmed backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            onClick={onClose}
          />

          {/* Slide-out Navigation Drawer Panel */}
          <motion.div
            initial={{ x: '-100%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0.8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-sm sm:max-w-md h-full bg-[#060a17] border-r border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.95)] flex flex-col justify-between p-5 sm:p-6 z-10 overflow-y-auto font-sans text-slate-100"
          >
            <div className="space-y-5">
              {/* 1. HEADER */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <PromptXLogo sizeClassName="w-11 h-11" />
                  <div>
                    <h3 className="font-black text-amber-400 text-lg tracking-tight leading-tight">
                      PromptX AI
                    </h3>
                    <p className="text-[11px] text-white font-bold">
                      Your Personal AI Prompt Engineer
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white transition-colors cursor-pointer font-black"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>

              {/* 2. COMPREHENSIVE USER DETAILS CARD */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="p-4 rounded-2xl bg-[#0a1126] border border-blue-500/30 space-y-3 shadow-xl relative"
              >
                {!user ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-white font-black text-sm shrink-0 flex items-center justify-center border border-blue-400/30">
                        U
                      </div>
                      <div>
                        <div className="font-black text-sm text-white">Guest Visitor</div>
                        <div className="text-xs text-amber-400 font-medium">Log in to view complete details</div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        if (onOpenLogin) onOpenLogin();
                      }}
                      className="w-full py-2.5 rounded-xl bg-[#2563eb] hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_20px_rgba(37,99,235,0.4)] text-center block"
                    >
                      Log In / Create Account
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 text-xs">
                    {/* Top Row: User Avatar + Name + Edit Trigger */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-black text-sm shrink-0 flex items-center justify-center shadow-md">
                          {user.name ? user.name[0].toUpperCase() : 'U'}
                        </div>
                        <div className="min-w-0">
                          <div className="font-black text-sm text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 truncate">
                            {user.name}
                          </div>
                          <div className="text-[11px] text-cyan-300 font-mono font-bold truncate">
                            {user.email}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setEditName(user.name);
                          setEditPhone(user.phone || '');
                          setIsEditingProfile(!isEditingProfile);
                          audioEngine.playHoverClick();
                        }}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 transition-colors cursor-pointer shrink-0"
                        title="Edit Profile Information"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Inline Edit Form */}
                    {isEditingProfile ? (
                      <form onSubmit={handleSaveProfile} className="p-3 rounded-xl bg-[#040816] border border-amber-400/40 space-y-2.5 animate-fade-in">
                        <div className="text-[11px] font-black text-amber-300 uppercase tracking-wider">
                          Edit Profile Details
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-300 block mb-0.5">Full Name</label>
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#080d20] border border-white/20 text-white font-bold text-xs focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-300 block mb-0.5">Phone Contact Number</label>
                          <input
                            type="text"
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            placeholder="+91 9831272230"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#080d20] border border-white/20 text-white font-mono font-bold text-xs focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                        <div className="flex items-center space-x-2 pt-1">
                          <button
                            type="submit"
                            className="flex-1 py-1.5 rounded-lg bg-amber-400 hover:bg-yellow-300 text-slate-950 font-black text-xs flex items-center justify-center space-x-1 cursor-pointer shadow"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Save Profile</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsEditingProfile(false)}
                            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 font-bold text-xs cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* Display Full User Metadata Fields */
                      <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                        <div className="p-2 rounded-xl bg-[#050916] border border-white/5 space-y-0.5">
                          <span className="text-[9px] text-slate-400 uppercase font-bold block">Contact Phone</span>
                          <span className="font-extrabold text-cyan-300 truncate block">
                            {user.phone || '+91 9831272230'}
                          </span>
                        </div>

                        <div className="p-2 rounded-xl bg-[#050916] border border-white/5 space-y-0.5">
                          <span className="text-[9px] text-slate-400 uppercase font-bold block">Member Tier</span>
                          <span className="font-extrabold text-amber-300 uppercase truncate block">
                            PromptX {user.plan || 'Free'}
                          </span>
                        </div>

                        <div className="p-2 rounded-xl bg-[#050916] border border-white/5 space-y-0.5">
                          <span className="text-[9px] text-slate-400 uppercase font-bold block">Registered Date</span>
                          <span className="font-bold text-slate-200 block">{user.registeredAt || '2026-08-01'}</span>
                        </div>

                        <div className="p-2 rounded-xl bg-[#050916] border border-white/5 space-y-0.5">
                          <span className="text-[9px] text-slate-400 uppercase font-bold block">Prompts Usage</span>
                          <span className="font-bold text-emerald-400 block">
                            {user.isAdmin || user.plan !== 'free'
                              ? `Unlimited (${user.promptsUsed})`
                              : `${user.promptsUsed} / ${user.promptLimit}`}
                          </span>
                        </div>

                        {user.planExpiresAt && (
                          <div className="col-span-2 p-2 rounded-xl bg-[#050916] border border-white/5 flex items-center justify-between">
                            <span className="text-[9px] text-slate-400 uppercase font-bold">Plan Expiry Date:</span>
                            <span className="font-bold text-amber-300">{user.planExpiresAt}</span>
                          </div>
                        )}

                        {user.paymentRef && (
                          <div className="col-span-2 p-2 rounded-xl bg-[#050916] border border-white/5 flex items-center justify-between">
                            <span className="text-[9px] text-slate-400 uppercase font-bold">UPI UTR Ref:</span>
                            <span className="font-bold text-cyan-300">{user.paymentRef}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>

              {/* 3. NAVIGATION MENU SECTION */}
              <div className="space-y-2.5">
                <span className="text-xs font-black text-amber-400 uppercase tracking-wider block px-1">
                  NAVIGATION MENU
                </span>

                <div className="space-y-2">
                  {navItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;

                    return (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + idx * 0.04 }}
                        onClick={() => handleNavClick(item)}
                        className={`w-full text-left p-3 rounded-2xl transition-all duration-200 flex items-center space-x-3 cursor-pointer border ${
                          isActive
                            ? 'bg-[#0f1b38] border-cyan-400 text-white shadow-[0_0_20px_rgba(56,189,248,0.25)]'
                            : item.isAction
                            ? 'bg-blue-950/60 border-blue-500/40 hover:bg-blue-900/60'
                            : 'bg-[#0b1328] hover:bg-[#0f1b38] border-white/5'
                        }`}
                      >
                        <div className="w-9.5 h-9.5 rounded-xl bg-[#2563eb] text-yellow-300 border border-blue-400/60 shadow-[0_0_12px_rgba(37,99,235,0.6)] flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5 stroke-[2.5] text-yellow-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="font-black text-sm text-white truncate font-sans">
                            {item.label}
                          </div>
                          <div className="text-xs text-slate-300 truncate font-normal mt-0.5 font-sans">
                            {item.subtitle}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Upgrade Button at the end of all options in the menu */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      if (onOpenPaymentModal) onOpenPaymentModal();
                    }}
                    className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-[0_10px_25px_rgba(245,158,11,0.4)] cursor-pointer hover:brightness-110 transition-all"
                  >
                    <Zap className="w-4 h-4 fill-slate-950 text-slate-950 stroke-[2.5]" />
                    <span>UPGRADE MEMBERSHIP TIER</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 4. DRAWER FOOTER */}
            <div className="pt-4 mt-4 border-t border-white/10 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-black text-amber-400 text-xs tracking-wider uppercase">
                  RATE YOUR EXPERIENCE
                </span>
                <button
                  onClick={() => {
                    onClose();
                    onNavigate('reviewsHub');
                  }}
                  className="text-xs text-slate-400 font-bold underline cursor-pointer hover:text-amber-300"
                >
                  View All Reviews
                </button>
              </div>

              {/* 5 Star Rating Row */}
              <div className="flex items-center justify-center space-x-2 py-1 bg-[#080e20] rounded-xl border border-white/5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      setStarRating(star);
                      audioEngine.playHoverClick();
                    }}
                    className="p-1 hover:scale-125 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= starRating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Feedback Input Form */}
              <form onSubmit={handleFeedbackSubmit} className="space-y-2">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Write feedback..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080e20] border border-white/10 text-slate-100 placeholder-slate-500 font-bold text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none pr-10 shadow-inner"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 p-1.5 rounded-lg bg-amber-400 text-slate-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </div>
                {feedbackSubmitted && (
                  <div className="flex items-center space-x-1.5 text-emerald-400 font-extrabold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Thank you for your review!</span>
                  </div>
                )}
              </form>

              {/* System Version Footer */}
              <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-slate-400 font-bold">
                <span>PROMPTX V4.8</span>
                <span className="flex items-center gap-1 text-cyan-400 font-black">
                  <Zap className="w-3 h-3 text-cyan-400" /> READY
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
