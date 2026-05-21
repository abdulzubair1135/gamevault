'use client';

import React, { useState, useEffect } from 'react';
import { useGameVaultStore } from '@/store';
import { Star, ArrowUpRight, Monitor, ChevronRight, Activity, MessageSquare } from 'lucide-react';
import Link from 'next/link';

interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

interface AffiliateLink {
  id: string;
  platform: string;
  url: string;
}

interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  bannerImage: string;
  trailerUrl: string;
  rating: number;
  releaseYear: number;
  isFree: boolean;
  views: number;
  downloadsCount: number;
  systemReqMin?: string;
  systemReqRec?: string;
  categories: string[];
  affiliateLinks: AffiliateLink[];
  reviews: Review[];
}

export default function GameDetails({ params }: { params: { slug: string } }) {
  const [game, setGame] = useState<Game | null>(null);
  const [related, setRelated] = useState<Game[]>([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState('5');
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { wishlist, toggleWishlist, trackClick } = useGameVaultStore();

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    
    // Fetch details
    fetch(`${API_URL}/api/games/${params.slug}`)
      .then(res => res.json())
      .then(data => {
        setGame(data);
        setIsLoading(false);

        // Fetch related games by using category query
        const cat = data.categories?.[0] || 'RPG';
        fetch(`${API_URL}/api/games?category=${cat}`)
          .then(r => r.json())
          .then(relatedData => {
            setRelated(relatedData.filter((g: any) => g.slug !== data.slug).slice(0, 3));
          }).catch(() => {});
      })
      .catch(() => {
        // Fallback to local sandbox mock data
        import('@/lib/mockData').then(m => {
          const matched = m.mockGames.find(g => g.slug === params.slug);
          if (matched) {
            setGame(matched);
            const cat = matched.categories?.[0] || 'RPG';
            const filt = m.mockGames.filter(g => g.categories.includes(cat) && g.slug !== matched.slug);
            setRelated(filt.slice(0, 3));
          }
          setIsLoading(false);
        }).catch(() => setIsLoading(false));
      });
  }, [params.slug]);

  // Affiliate link redirection click tracker
  const handleAffiliateRedirect = async (linkId: string, url: string, platform: string) => {
    if (!game) return;
    // Record click details in analytics via store action and fetch target redirects
    const finalUrl = await trackClick(linkId, game.id, platform);
    // Securely redirect in a new tab
    window.open(finalUrl || url, '_blank', 'noopener,noreferrer');
  };

  // Submit review form
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!game || !reviewName || !reviewComment) return;
    setIsSubmitting(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    try {
      const response = await fetch(`${API_URL}/api/games/${game.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: reviewName, rating: reviewRating, comment: reviewComment })
      });
      const newRev = await response.json();
      
      setGame(prev => prev ? { ...prev, reviews: [newRev, ...prev.reviews] } : null);
      setReviewName('');
      setReviewComment('');
    } catch (_) {
      // Mock review write update
      const mockRev = {
        id: `rev-mock-${Date.now()}`,
        username: reviewName,
        rating: parseFloat(reviewRating),
        comment: reviewComment,
        createdAt: new Date().toISOString()
      };
      setGame(prev => prev ? { ...prev, reviews: [mockRev, ...prev.reviews] } : null);
      setReviewName('');
      setReviewComment('');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest animate-pulse">Loading Game Specs...</div>;
  }

  if (!game) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-black text-white uppercase">Game Not Found</h2>
        <p className="text-gray-400 text-xs">The requested title is not registered in the Vault catalog.</p>
        <Link href="/" className="px-5 py-2 rounded-xl bg-neon-gradient text-black font-extrabold text-xs uppercase">Return Discovery</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(game.slug);

  return (
    <div className="space-y-12">
      
      {/* Cinematic Banner */}
      <section className="relative w-full h-[350px] rounded-3xl overflow-hidden border border-white/5 bg-gaming-dark">
        <img src={game.bannerImage} alt={game.title} className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-gaming-void to-transparent"></div>
        
        <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1">
              {game.categories.map((c, idx) => (
                <span key={idx} className="text-[10px] bg-gaming-cyan/15 border border-gaming-cyan/30 text-gaming-cyan px-2.5 py-0.5 rounded font-extrabold uppercase">{c}</span>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">{game.title}</h1>
            <p className="text-xs text-gray-400 font-medium">📅 Released in {game.releaseYear} | Rating: <span className="text-yellow-400 font-bold">★ {game.rating}</span></p>
          </div>

          <button 
            onClick={() => toggleWishlist(game.slug)}
            className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${isWishlisted ? 'bg-gaming-magenta/20 border border-gaming-magenta/40 text-gaming-magenta' : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'}`}
          >
            {isWishlisted ? '♥ Wishlisted' : '♡ Add Wishlist'}
          </button>
        </div>
      </section>

      {/* Main Core Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Overview, Media, Requirements */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Overview */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
            <h2 className="text-xl font-black uppercase text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-gaming-cyan" /> Overview & Discovery
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed font-medium">{game.description}</p>
          </div>

          {/* Media / Video Trailer */}
          {game.trailerUrl && (
            <div className="glass-card p-4 rounded-2xl border border-white/5 overflow-hidden">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 pt-2 block mb-3">Cinema Preview</span>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <iframe 
                  src={game.trailerUrl} 
                  className="w-full h-full"
                  allowFullScreen
                  title={`${game.title} cinematic trailer`}
                />
              </div>
            </div>
          )}

          {/* System Requirements */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
            <h2 className="text-xl font-black uppercase text-white flex items-center gap-2">
              <Monitor className="w-5 h-5 text-gaming-cyan" /> PC System Requirements
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-400 font-medium leading-relaxed">
              <div className="space-y-2 p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="font-extrabold text-white text-xs uppercase tracking-widest text-gaming-cyan">Minimum Specifications</h4>
                <p>{game.systemReqMin || 'OS: Windows 10 64-bit | RAM: 8GB | GPU: GTX 1060'}</p>
              </div>
              <div className="space-y-2 p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="font-extrabold text-white text-xs uppercase tracking-widest text-gaming-magenta">Recommended Specifications</h4>
                <p>{game.systemReqRec || 'OS: Windows 11 64-bit | RAM: 16GB | GPU: RTX 3060'}</p>
              </div>
            </div>
          </div>

          {/* Reviews section */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-8">
            <h2 className="text-xl font-black uppercase text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-gaming-cyan" /> User Reviews ({game.reviews?.length || 0})
            </h2>

            {/* Review form */}
            <form onSubmit={handleAddReview} className="space-y-4 p-4 bg-white/5 border border-white/5 rounded-xl">
              <span className="text-xs font-bold text-gray-300 block">Submit Your Feedback</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Gamer Tag" 
                  value={reviewName}
                  onChange={e => setReviewName(e.target.value)}
                  className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white"
                  required
                />
                <select 
                  value={reviewRating}
                  onChange={e => setReviewRating(e.target.value)}
                  className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white font-bold"
                >
                  <option value="5">★ ★ ★ ★ ★ (Excellent)</option>
                  <option value="4">★ ★ ★ ★ ☆ (Good)</option>
                  <option value="3">★ ★ ★ ☆ ☆ (Average)</option>
                  <option value="2">★ ★ ☆ ☆ ☆ (Poor)</option>
                  <option value="1">★ ☆ ☆ ☆ ☆ (Terrible)</option>
                </select>
              </div>
              <textarea 
                placeholder="Write your review comments here..." 
                rows={3}
                value={reviewComment}
                onChange={e => setReviewComment(e.target.value)}
                className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white"
                required
              />
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="px-5 py-2 bg-neon-gradient text-black font-extrabold text-xs rounded-lg uppercase tracking-wider disabled:opacity-50 hover:shadow-rgb-glow transition-all"
              >
                {isSubmitting ? 'Submitting...' : 'Post Review'}
              </button>
            </form>

            {/* Review list */}
            <div className="space-y-4">
              {game.reviews && game.reviews.length > 0 ? (
                game.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 border-b border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-extrabold text-gaming-cyan">🎮 {rev.username}</span>
                      <span className="text-yellow-400 font-bold">★ {rev.rating}</span>
                    </div>
                    <p className="text-xs text-gray-300 italic">"{rev.comment}"</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic text-center">No reviews have been posted for this game yet.</p>
              )}
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Affiliate purchase slots & sponsorships */}
        <div className="space-y-6">
          
          {/* Affiliate Deal Box */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
            <div className="text-center">
              <span className="text-[10px] text-gaming-cyan tracking-widest font-black uppercase bg-gaming-cyan/10 border border-gaming-cyan/20 px-3 py-1 rounded-full">COMMISSION DROPS</span>
              <h3 className="text-lg font-black uppercase text-white mt-3">Compare Deal Keys</h3>
              <p className="text-xs text-gray-400 mt-1 font-medium">Select a retail storefront below to browse the official keys.</p>
            </div>

            <div className="space-y-3">
              {game.affiliateLinks && game.affiliateLinks.length > 0 ? (
                game.affiliateLinks.map((link) => (
                  <button 
                    key={link.id}
                    onClick={() => handleAffiliateRedirect(link.id, link.url, link.platform)}
                    className="w-full rgb-border group p-4 flex items-center justify-between transition-all hover:scale-102 cursor-pointer"
                  >
                    <div className="text-left space-y-1">
                      <span className="text-xs text-white font-extrabold tracking-wider group-hover:text-gaming-cyan transition-colors uppercase block">
                        Get on {link.platform}
                      </span>
                      <span className="text-[10px] text-gray-500 font-bold uppercase block">Official Store Redirection</span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-gaming-cyan transition-colors" />
                  </button>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic text-center py-4">No affiliate download channels registered for this game.</p>
              )}
            </div>
          </div>

          {/* Premium Sponsored placements */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <span className="text-[10px] text-gaming-magenta tracking-widest font-black uppercase bg-gaming-magenta/10 border border-gaming-magenta/20 px-3 py-1 rounded-full">SPONSORED PLACEMENT</span>
            <div className="bg-gradient-to-br from-purple-950/40 to-indigo-950/40 border border-purple-500/20 p-4 rounded-xl space-y-2">
              <h4 className="font-extrabold text-white text-xs uppercase">Need a Ping Booster?</h4>
              <p className="text-[10px] text-gray-400 leading-relaxed font-medium">Get ExitLag today and experience lag-free competitive gameplay with 20% off.</p>
              <a href="https://exitlag.com" target="_blank" className="inline-block text-[10px] font-extrabold text-gaming-cyan hover:underline">UPGRADE PING →</a>
            </div>
          </div>

          {/* Similar Recommendations */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-xs font-black uppercase text-white tracking-widest">Recommended Keys</h3>
            <div className="space-y-4">
              {related.map((rel) => (
                <Link key={rel.id} href={`/games/${rel.slug}`} className="flex items-center gap-3 group">
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-gaming-dark">
                    <img src={rel.coverImage} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white group-hover:text-gaming-cyan transition-colors uppercase line-clamp-1">{rel.title}</h4>
                    <span className="text-[10px] text-yellow-400 font-bold">★ {rel.rating}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600 ml-auto" />
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
