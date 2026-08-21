import React, { useState, useEffect } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { SpotlightCursor } from './components/SpotlightCursor';
import { Navbar } from './components/Navbar';
import { DockDrawer } from './components/DockDrawer';
import { LoginModal } from './components/LoginModal';
import { PaymentModal } from './components/PaymentModal';
import { ReviewModal } from './components/ReviewModal';
import { LandingApexView } from './views/LandingApexView';
import { ForgeWorkspaceView, SavedPrompt } from './views/ForgeWorkspaceView';
import { PromptVaultView } from './views/PromptVaultView';
import { SubNodePricingView } from './views/SubNodePricingView';
import { DeveloperApiView } from './views/DeveloperApiView';
import { ProjectsView } from './views/ProjectsView';
import { ControlCenterView } from './views/ControlCenterView';
import { WebDevPlatformsView } from './views/WebDevPlatformsView';
import { OutcomesShowcaseView } from './views/OutcomesShowcaseView';
import { ReviewsHubView } from './views/ReviewsHubView';
import { OverviewMissionView } from './views/OverviewMissionView';
import {
  registerOrLoginUser,
  loadUsers,
  checkAndExpireUserPlans,
  UserProfile,
} from './services/userService';
import { Clock, CheckCircle2, XCircle, AlertCircle, X } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [audioActive, setAudioActive] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.7);

  // Active User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Status Toast Notice
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Prompt workspace pre-filled idea state
  const [activeIdeaPrompt, setActiveIdeaPrompt] = useState<string>('');

  // Retained User Saved Prompts
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);

  // Check user expiration & state on mount
  useEffect(() => {
    const users = loadUsers();
    checkAndExpireUserPlans(users);
  }, []);

  const handleOpenLogin = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setIsLoginModalOpen(true);
  };

  const handleSaveToVault = (newPrompt: SavedPrompt) => {
    setSavedPrompts((prev) => [newPrompt, ...prev]);
  };

  const handleDeletePrompt = (id: string) => {
    setSavedPrompts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLoadInWorkspace = (prompt: SavedPrompt) => {
    setActiveIdeaPrompt(prompt.content);
    setCurrentView('workspace');
  };

  const handleEnterWorkspaceWithIdea = (idea?: string) => {
    if (idea && idea.trim()) {
      setActiveIdeaPrompt(idea.trim());
    }
    setCurrentView('workspace');
  };

  const handleLoginSuccess = (userName: string, userEmail: string) => {
    const profile = registerOrLoginUser(userEmail, userName);
    setUserProfile(profile);

    // Notify user of plan status
    if (profile.planStatus === 'pending') {
      setStatusNotice('Payment submission received! Please wait for Admin approval.');
    } else if (profile.planStatus === 'rejected') {
      setStatusNotice('Your previous payment submission was denied by Admin.');
    } else if (profile.planStatus === 'expired') {
      setStatusNotice('Your membership plan has expired. Please upgrade or renew your tier.');
    }
    
    // If admin logs in, navigate to Control Center, otherwise Projects
    if (profile.isAdmin) {
      setCurrentView('controlCenter');
    } else {
      setCurrentView('projects');
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020204] text-slate-100 overflow-x-hidden selection:bg-amber-500/30 selection:text-amber-200 font-bold">
      {/* 1. Interactive HTML5 Canvas Particle Engine & Scan Matrix */}
      <BackgroundCanvas />

      {/* 2. Kinetic Cursor & Spotlight Glow Tracker */}
      <SpotlightCursor />

      {/* 3. Status Toast Banner */}
      {statusNotice && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 max-w-lg w-[90%] p-3.5 rounded-2xl bg-[#091024] border border-amber-400 text-amber-300 font-bold text-xs flex items-center justify-between shadow-[0_10px_40px_rgba(245,158,11,0.4)]">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{statusNotice}</span>
          </div>
          <button
            onClick={() => setStatusNotice(null)}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4. Dual-Axis Header Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => {
          if (!userProfile && (view === 'projects' || view === 'workspace' || view === 'controlCenter')) {
            handleOpenLogin('login');
          } else {
            setCurrentView(view);
          }
        }}
        onToggleDrawer={() => setIsDrawerOpen(!isDrawerOpen)}
        audioActive={audioActive}
        setAudioActive={setAudioActive}
        user={userProfile}
        onOpenLogin={handleOpenLogin}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
      />

      {/* 5. Slide-out Navigation Dock Drawer */}
      <DockDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentView={currentView}
        onNavigate={(view) => {
          if (!userProfile && (view === 'projects' || view === 'workspace' || view === 'controlCenter')) {
            handleOpenLogin('login');
          } else {
            setCurrentView(view);
          }
        }}
        audioActive={audioActive}
        volume={volume}
        onVolumeChange={setVolume}
        user={userProfile}
        onOpenLogin={() => handleOpenLogin('login')}
        onOpenCreateWizard={() => {
          setCurrentView('projects');
        }}
        onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
        onProfileUpdated={(updated) => setUserProfile(updated)}
      />

      {/* 6. Login / Register Gateway Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialTab={authModalMode}
      />

      {/* 7. UPI Payment Upgrade Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        user={userProfile}
        onPaymentSubmitted={(updatedUser) => {
          setUserProfile(updatedUser);
          setStatusNotice('Payment submission received! Please wait for Admin for approval.');
        }}
      />

      {/* 8. 5-Star Review Pop-Up Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        user={userProfile}
      />

      {/* 9. Main View Router */}
      <main className="relative z-10 min-h-screen font-bold">
        {currentView === 'landing' && (
          <LandingApexView
            user={userProfile}
            onOpenLogin={() => handleOpenLogin('login')}
            onNavigateOverview={() => setCurrentView('overview')}
            onNavigateProjects={() => setCurrentView('projects')}
            onEnterWorkspace={handleEnterWorkspaceWithIdea}
            onNavigateVault={() => setCurrentView('vault')}
            onNavigateApi={() => setCurrentView('api')}
          />
        )}

        {currentView === 'overview' && (
          <OverviewMissionView
            onEnterWizard={() => {
              if (!userProfile) {
                handleOpenLogin('login');
              } else {
                setCurrentView('projects');
              }
            }}
            onExploreVault={() => setCurrentView('vault')}
            onExplorePlatforms={() => setCurrentView('explorePlatforms')}
          />
        )}

        {currentView === 'projects' && (
          <ProjectsView
            user={userProfile}
            onOpenLogin={() => handleOpenLogin('login')}
            onOpenWorkspaceWithPrompt={(prompt) => {
              setActiveIdeaPrompt(prompt);
              setCurrentView('workspace');
            }}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
            onTriggerReviewModal={() => setIsReviewModalOpen(true)}
          />
        )}

        {currentView === 'exploreOutcomes' && (
          <OutcomesShowcaseView
            onRemixPrompt={(promptText) => {
              if (!userProfile) {
                handleOpenLogin('login');
              } else {
                setActiveIdeaPrompt(promptText);
                setCurrentView('projects');
              }
            }}
          />
        )}

        {currentView === 'explorePlatforms' && (
          <WebDevPlatformsView
            onOpenWizardWithPlatform={(platformName) => {
              if (!userProfile) {
                handleOpenLogin('login');
              } else {
                setCurrentView('projects');
              }
            }}
          />
        )}

        {currentView === 'reviewsHub' && <ReviewsHubView />}

        {currentView === 'workspace' && (
          <ForgeWorkspaceView
            onSaveToVault={handleSaveToVault}
            initialPromptIdea={activeIdeaPrompt}
            user={userProfile}
            onOpenLoginModal={() => setIsLoginModalOpen(true)}
          />
        )}

        {currentView === 'vault' && (
          <PromptVaultView
            savedPrompts={savedPrompts}
            onDeletePrompt={handleDeletePrompt}
            onLoadInWorkspace={handleLoadInWorkspace}
          />
        )}

        {currentView === 'pricing' && <SubNodePricingView />}

        {currentView === 'api' && <DeveloperApiView />}

        {currentView === 'controlCenter' && (
          <ControlCenterView
            currentUser={userProfile}
            onNavigateHome={() => setCurrentView('landing')}
          />
        )}
      </main>
    </div>
  );
}
