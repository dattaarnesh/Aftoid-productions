import React, { useState } from 'react';
import { Star, X, CheckCircle2, MessageSquareHeart } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import { setUserHasReviewed, UserProfile } from '../services/userService';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onReviewSubmitted?: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  user,
  onReviewSubmitted,
}) => {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audioEngine.playCommandSweep();

    if (user?.email) {
      setUserHasReviewed(user.email);
    }

    // Save review to local community reviews store
    try {
      const existingReviews = JSON.parse(localStorage.getItem('promptx_user_reviews') || '[]');
      existingReviews.unshift({
        id: `rev_${Date.now()}`,
        userName: user?.name || 'Happy User',
        userEmail: user?.email || '',
        rating,
        text: reviewText.trim() || 'PromptX generated incredible AI prompts for my application!',
        date: new Date().toISOString().split('T')[0],
      });
      localStorage.setItem('promptx_user_reviews', JSON.stringify(existingReviews));
    } catch (e) {
      console.error('Error saving review', e);
    }

    setSubmitted(true);
    if (onReviewSubmitted) onReviewSubmitted();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl font-sans">
      <div className="relative w-full max-w-md p-6 sm:p-8 bg-[#080d1f] border border-amber-400/40 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_60px_rgba(245,158,11,0.25)] space-y-5 text-slate-100">

        {/* Close Button */}
        <button
          onClick={() => {
            audioEngine.playHoverClick();
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(245,158,11,0.4)]">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>
            <h3 className="text-xl font-black text-white">Thank You For Your Review!</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Your 5-star rating helps us train and improve PromptX AI models for developers worldwide.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 transition-all cursor-pointer"
            >
              Continue Prompting
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30 shrink-0">
                <MessageSquareHeart className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  Enjoying PromptX AI?
                </h3>
                <p className="text-xs text-amber-400 font-extrabold">
                  You’ve generated 3 high quality prompts!
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              Please leave us a quick review to support our ongoing AI model development:
            </p>

            {/* 5 Star Selection */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-1">
              <div className="flex items-center justify-center space-x-2 py-3 bg-[#040814] rounded-2xl border border-white/10 shadow-inner">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      setRating(star);
                      audioEngine.playHoverClick();
                    }}
                    className="p-1 hover:scale-125 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 sm:w-8 sm:h-8 ${
                        star <= rating ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]' : 'text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Your Review / Feedback
                </label>
                <textarea
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="PromptX helped me generate an entire full-stack app prompt in seconds..."
                  className="w-full p-3 rounded-xl bg-[#040814] border border-white/10 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-amber-400 shadow-inner resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:brightness-110 transition-all cursor-pointer"
              >
                SUBMIT 5-STAR REVIEW
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
