import React, { useState } from 'react';
import { X, CheckCircle2, QrCode, ArrowRight, AlertCircle, Crown, Clock } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { submitPaymentRequest, UserProfile } from '../services/userService';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onPaymentSubmitted: (updatedUser: UserProfile) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  user,
  onPaymentSubmitted,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'premium' | 'hacker' | 'supreme'>('premium');
  const [utrNumber, setUtrNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const planPrices: Record<
    'pro' | 'premium' | 'hacker' | 'supreme',
    { amount: string; title: string; duration: string; per: string; popular?: boolean; discount?: string }
  > = {
    pro: { amount: '₹199', title: 'Pro', duration: '1 Week Access', per: '/week' },
    premium: { amount: '₹499', title: 'Premium', duration: '1 Month Access', per: '/month', popular: true },
    hacker: { amount: '₹2,999', title: 'Hacker', duration: '1 Year Full Access', per: '/year', discount: 'SAVE 50%' },
    supreme: { amount: '₹15,000', title: 'Supreme', duration: 'Lifetime One-Time Payment', per: 'One-Time', popular: false, discount: 'LIFETIME' },
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!utrNumber.trim()) {
      setErrorMsg('Please enter your UPI Transaction ID / UTR / Reference number');
      return;
    }

    if (!user) {
      setErrorMsg('Please sign in to upgrade your membership tier');
      return;
    }

    audioEngine.playCommandSweep();
    const updated = submitPaymentRequest(user.email, selectedPlan, utrNumber.trim());
    if (updated) {
      setSubmitted(true);
      onPaymentSubmitted(updated);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/90 backdrop-blur-2xl font-sans">
      <div className="relative w-full max-w-xl bg-[#060b18] border border-amber-400/40 rounded-3xl shadow-[0_0_60px_rgba(245,158,11,0.25)] overflow-hidden text-slate-100">
        
        {/* Top Colorful Accent Line */}
        <div className="h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 via-amber-400 to-yellow-300" />

        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-[#091024]">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
              <Crown className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white tracking-wide">
                Plans & Subscriptions
              </h3>
              <p className="text-[11px] text-amber-400 font-bold">
                Upgrade Pro, Premium, Hacker or Supreme Tier
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              audioEngine.playHoverClick();
              onClose();
            }}
            className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5 max-h-[82vh] overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(245,158,11,0.4)]">
                <Clock className="w-10 h-10 stroke-[2.5]" />
              </div>
              <h4 className="text-xl font-black text-white">Payment Submission Received!</h4>
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/50 text-xs text-amber-200 max-w-md mx-auto space-y-1.5">
                <p className="font-bold text-amber-300 text-sm">
                  Please wait for the Admin for payment and tier approval.
                </p>
                <p className="text-[11px] text-slate-300 font-medium">
                  Transaction Ref: <strong className="text-cyan-300 font-mono">{utrNumber}</strong> for <strong className="text-amber-300 uppercase">{selectedPlan}</strong> plan. Admin Arnesh Datta will review and activate your plan.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                Close & Return to App
              </button>
            </div>
          ) : (
            <>
              {/* Free Limit Warning */}
              {user && user.promptsUsed >= 4 && user.plan === 'free' && (
                <div className="p-3.5 rounded-2xl bg-amber-950/60 border border-amber-500/60 flex items-start space-x-3 text-xs text-amber-200">
                  <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-extrabold text-amber-300 text-xs">
                      All 4 Free Prompts Have Been Used
                    </strong>
                    <p className="text-[11px] text-amber-200/90 mt-0.5 font-medium leading-relaxed">
                      Upgrade to Pro, Premium, Hacker or Supreme tier to generate unlimited precision prompts.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 1: Select Plan */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-300 uppercase tracking-wider block">
                  1. Select Membership Tier
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['pro', 'premium', 'hacker', 'supreme'] as const).map((key) => {
                    const plan = planPrices[key];
                    const isSelected = selectedPlan === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          audioEngine.playHoverClick();
                          setSelectedPlan(key);
                        }}
                        className={`relative p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-950/80 border-cyan-400 text-white shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                            : 'bg-[#080f20] border-white/10 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        {plan.popular && (
                          <span className="absolute -top-2.5 right-1.5 px-1.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-black text-[8px] uppercase tracking-wider shadow">
                            POPULAR
                          </span>
                        )}
                        {plan.discount && (
                          <span className="absolute -top-2.5 right-1.5 px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[8px] uppercase tracking-wider shadow">
                            {plan.discount}
                          </span>
                        )}
                        <div className="text-[12px] font-black text-amber-300 uppercase">{plan.title}</div>
                        <div className="text-sm font-black text-cyan-300 mt-0.5">{plan.amount}</div>
                        <div className="text-[9px] text-slate-400 font-medium">{plan.duration}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: UPI Payment Information */}
              <div className="p-4 rounded-xl bg-[#081024] border border-blue-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300">
                    <QrCode className="w-4 h-4 text-cyan-400" />
                    <span>2. Pay via PhonePe / GPay / UPI</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                    UPI: 9831272230
                  </span>
                </div>

                <div className="bg-[#040814] p-3 rounded-lg border border-white/10 space-y-2 text-xs font-medium">
                  <div className="flex justify-between items-center text-slate-200">
                    <span>PhonePe / GPay Number:</span>
                    <strong className="text-white font-mono text-sm bg-blue-900/40 px-2 py-0.5 rounded border border-blue-500/40 select-all">
                      9831272230
                    </strong>
                  </div>
                  <div className="flex justify-between items-center text-slate-300 text-[11px]">
                    <span>Target VPA / UPI ID:</span>
                    <span className="font-mono text-cyan-300">9831272230@ybl</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-300 text-[11px]">
                    <span>Selected Plan & Amount:</span>
                    <span className="font-bold text-amber-300 uppercase">
                      {planPrices[selectedPlan].title} ({planPrices[selectedPlan].amount})
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-normal">
                  Open PhonePe or GPay, send{' '}
                  <strong className="text-amber-300">{planPrices[selectedPlan].amount}</strong> to{' '}
                  <strong className="text-white">9831272230</strong>, and enter your UTR / Transaction ID below.
                </p>
              </div>

              {/* Step 3: Enter UTR & Submit */}
              <form onSubmit={handleSubmitPayment} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">
                    Enter Payment Transaction ID / UTR Reference No.
                  </label>
                  <input
                    type="text"
                    value={utrNumber}
                    onChange={(e) => {
                      setUtrNumber(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="e.g. 423910827361 or PhonePe Txn Ref"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080d1e] border border-blue-500/40 text-white placeholder-slate-500 text-xs font-mono font-bold focus:outline-none focus:border-cyan-400"
                  />
                  {errorMsg && <p className="text-[11px] text-rose-400 font-bold mt-1">{errorMsg}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-slate-950" />
                  <span>SUBMIT PAYMENT FOR APPROVAL</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
