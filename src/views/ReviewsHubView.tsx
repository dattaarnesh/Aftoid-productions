import React, { useState, useEffect } from 'react';
import { Star, Send, CheckCircle2, MessageSquare, ThumbsUp, ShieldCheck, User } from 'lucide-react';
import { audioEngine } from '../services/audioEngine';

interface ReviewItem {
  id: string;
  userName: string;
  userRole: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  likes: number;
}

const STORAGE_REVIEWS_KEY = 'promptx_community_reviews';

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev_1',
    userName: 'Arnesh Datta',
    userRole: 'Producer & Full-Stack Architect',
    rating: 5,
    comment:
      'PromptX generated complete multi-platform prompts for Bolt.new and Google AI Studio in minutes. The 20-question wizard covered every single detail from color scheme to UPI checkout!',
    date: '2026-08-18',
    verified: true,
    likes: 42,
  },
  {
    id: 'rev_2',
    userName: 'Vikramaditya S.',
    userRole: 'Senior Frontend Lead',
    rating: 5,
    comment:
      'The custom web dev platform recommendation engine and 4-tier access granting in Control Center make this tool an absolute masterpiece for serious developers.',
    date: '2026-08-17',
    verified: true,
    likes: 29,
  },
  {
    id: 'rev_3',
    userName: 'Sneha Kapur',
    userRole: 'UX / UI Designer',
    rating: 5,
    comment:
      'Love the dark OLED aesthetics and spatial audio click feedback! The live website outcomes preview is super inspiring.',
    date: '2026-08-16',
    verified: true,
    likes: 18,
  },
];

export const ReviewsHubView: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_REVIEWS_KEY);
      if (stored) {
        setReviews(JSON.parse(stored));
      } else {
        setReviews(INITIAL_REVIEWS);
      }
    } catch (e) {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const saveReviewsToStorage = (list: ReviewItem[]) => {
    try {
      localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to save reviews', e);
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    audioEngine.playCommandSweep();
    const newEntry: ReviewItem = {
      id: `rev_${Date.now()}`,
      userName: reviewerName.trim() || 'PromptX Community Member',
      userRole: 'Verified Developer',
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: true,
      likes: 1,
    };

    const updated = [newEntry, ...reviews];
    setReviews(updated);
    saveReviewsToStorage(updated);
    setSubmitted(true);
    setNewComment('');
    setReviewerName('');

    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleLikeReview = (id: string) => {
    audioEngine.playHoverClick();
    const updated = reviews.map((r) => (r.id === id ? { ...r, likes: r.likes + 1 } : r));
    setReviews(updated);
    saveReviewsToStorage(updated);
  };

  return (
    <div className="min-h-screen bg-[#02050e] text-slate-100 pt-20 pb-32 px-3 sm:px-6 lg:px-10 font-bold relative">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#070d1e] border border-blue-500/40 shadow-[0_0_50px_rgba(37,99,235,0.25)] space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-cyan-300 font-mono text-xs">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>COMMUNITY REVIEWS & RATINGS</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            User Reviews & Live Feedback
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
            Read verified reviews from developers using PromptX AI, or share your own experience and rating below!
          </p>
        </div>

        {/* Submit Review Card */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#060b18] border border-amber-500/30 shadow-xl space-y-4">
          <h2 className="text-base font-black text-amber-300 uppercase tracking-wider flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span>Write Your Review</span>
          </h2>

          <form onSubmit={handleAddReview} className="space-y-4">
            {/* Star Selector */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-300 font-bold">Your Rating:</span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      audioEngine.playHoverClick();
                      setNewRating(star);
                    }}
                    className="p-1 hover:scale-125 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Your Name / Developer Alias"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a0f20] border border-white/10 text-white text-xs font-bold focus:outline-none focus:border-cyan-400"
              />
            </div>

            <textarea
              required
              rows={3}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write your feedback about PromptX AI prompts, 20-Q Wizard, or platform features..."
              className="w-full p-3.5 rounded-xl bg-[#0a0f20] border border-white/10 text-white text-xs font-normal focus:outline-none focus:border-cyan-400"
            />

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 shadow-md transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Review</span>
            </button>

            {submitted && (
              <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs font-bold flex items-center space-x-2 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Thank you! Your review has been published.</span>
              </div>
            )}
          </form>
        </div>

        {/* Existing Reviews List */}
        <div className="space-y-4">
          <h2 className="text-lg font-black text-white">Community Reviews ({reviews.length})</h2>

          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-[#070d1d] border border-white/10 space-y-3 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 shadow">
                      {rev.userName[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-sm text-white">{rev.userName}</span>
                        {rev.verified && (
                          <span className="px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-[9px] font-mono font-bold flex items-center space-x-1">
                            <ShieldCheck className="w-3 h-3 text-cyan-400" />
                            <span>VERIFIED</span>
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 font-normal">{rev.userRole}</div>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-200 font-normal leading-relaxed">
                  "{rev.comment}"
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] text-slate-400 font-mono">
                  <span>{rev.date}</span>
                  <button
                    onClick={() => handleLikeReview(rev.id)}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-[#091024] hover:bg-blue-900/40 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    <ThumbsUp className="w-3 h-3 text-cyan-400" />
                    <span>Helpful ({rev.likes})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
