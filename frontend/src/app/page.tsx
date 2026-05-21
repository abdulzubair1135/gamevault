'use client';

import React, { useState, useEffect } from 'react';
import { useGameVaultStore } from '@/store';
import { Play, TrendingUp, Sparkles, Download, Layers, ShieldCheck, Newspaper, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  bannerImage: string;
  trailerUrl?: string;
  rating: number;
  releaseYear: number;
  isFeatured: boolean;
  isFree: boolean;
  views: number;
  downloadsCount: number;
  categories: string[];
}

export default function Home() {
  const [games, setGames] = useState<Game[]>([]);
  const [featuredGames, setFeaturedGames] = useState<Game[]>([]);
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch games index from backend on mount
  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${API_URL}/api/games`)
      .then(res => res.json())
      .then(data => {
        setGames(data);
        const feat = data.filter((g: any) => g.isFeatured);
        setFeaturedGames(feat.length > 0 ? feat : data.slice(0, 3));
        setIsLoading(false);
      })
      .catch(() => {
        // Safe sandbox fallback
        import('@/lib/mockData').then(m => {
          setGames(m.mockGames);
          setFeaturedGames(m.mockGames.filter(g => g.isFeatured));
          setIsLoading(false);
        }).catch(() => setIsLoading(false));
      });
  }, []);

  // Cycle through featured hero headers automatically
  useEffect(() => {
    if (featuredGames.length <= 1) return;
    const interval = setInterval(() => {
      setActiveHeroIdx(prev => (prev + 1) % featuredGames.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [featuredGames]);

  const activeHero = featuredGames[activeHeroIdx];

  return (
    <div className="space-y-16">
      
      {/* 1. Cinematic Hero Banner Section */}
      {activeHero && (
        <section className="relative w-full min-h-[500px] md:min-h-[600px] rounded-3xl overflow-hidden shadow-rgb-glow border border-white/5 bg-gaming-dark">
          
          {/* Parallax Image / Video Ambient Layer */}
          <div className="absolute inset-0 z-0">
            {activeHero.trailerUrl ? (
              <iframe 
                src={`${activeHero.trailerUrl}?autoplay=1&mute=1&controls=0&loop=1&playlist=${activeHero.trailerUrl.split('/').pop()}`}
                className="w-full h-full object-cover scale-105 pointer-events-none opacity-40 filter blur-xs"
                allow="autoplay; encrypted-media"
                title="Hero trailer background"
              />
            ) : (
              <img 
                src={activeHero.bannerImage} 
                alt={activeHero.title} 
                className="w-full h-full object-cover opacity-50"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-gaming-void via-gaming-void/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gaming-void via-transparent to-gaming-void/30"></div>
          </div>

          {/* Hero Content Details */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-10 space-y-4 max-w-2xl">
            
            <div className="flex items-center gap-2 text-gaming-cyan text-xs font-black tracking-widest uppercase bg-gaming-cyan/10 px-3 py-1.5 rounded-full border border-gaming-cyan/20 w-max">
              <Sparkles className="w-3.5 h-3.5" /> Featured Spot
            </div>

            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-none">
              {activeHero.title}
            </h1>

            <p className="text-gray-300 text-sm md:text-base font-medium line-clamp-3">
              {activeHero.description}
            </p>

            <div className="flex items-center gap-6 font-semibold text-xs md:text-sm text-gray-400">
              <span className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4 h-4 fill-yellow-400" /> {activeHero.rating} Rating
              </span>
              <span>📅 {activeHero.releaseYear} Release</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-0.5 rounded text-white text-xs uppercase font-mono">
                {activeHero.isFree ? 'Free to Play' : 'Affiliate Deals'}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href={`/games/${activeHero.slug}`} className="flex items-center gap-2 px-6 py-3 rounded-xl font-black uppercase text-xs tracking-wider bg-neon-gradient hover:shadow-rgb-glow transition-all hover:scale-105 active:scale-95 text-black">
                <Play className="w-4 h-4 fill-black" /> Get Game Vault Keys
              </Link>
              <Link href="/categories" className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold border border-white/15 hover:bg-white/5 transition-all text-xs text-white">
                Browse Marketplace <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

          {/* Slider Pagination Dot indicator */}
          <div className="absolute right-8 bottom-8 z-20 flex gap-2">
            {featuredGames.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveHeroIdx(idx)}
                className={`w-3.5 h-1.5 rounded-full transition-all ${activeHeroIdx === idx ? 'w-8 bg-gaming-cyan shadow-neon-cyan' : 'bg-white/30'}`}
              />
            ))}
          </div>

        </section>
      )}

      {/* 2. Platform Highlights Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-lg mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-white">Supported Retail Channels</h2>
          <p className="text-xs text-gray-400 font-medium">Browse verified external installations and download pipelines globally.</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {['Steam', 'Epic Games', 'Xbox Store', 'PlayStation', 'Nintendo Switch', 'Amazon Games'].map((plat, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer hover:border-gaming-cyan/40">
              <span className="font-extrabold text-xs uppercase tracking-widest text-gray-400 group-hover:text-gaming-cyan transition-colors">{plat}</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase mt-1 group-hover:underline">Verify Drops</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Trending Grid Display */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-gaming-cyan" /> Trending Keys
          </h2>
          <Link href="/categories" className="text-xs font-bold text-gaming-cyan hover:underline flex items-center gap-1">
            See All Discoveries <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 rounded-2xl bg-white/5 animate-pulse border border-white/10" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.slice(0, 6).map((game) => (
              <div key={game.id} className="glass-card rounded-2xl overflow-hidden flex flex-col border border-white/5 hover:border-gaming-cyan/20 group hover:shadow-rgb-glow transition-all duration-300">
                
                {/* Cover Frame */}
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={game.bannerImage} 
                    alt={game.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark via-transparent to-transparent"></div>
                  
                  <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded text-xs text-yellow-400 font-extrabold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-400" /> {game.rating}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {game.categories.slice(0, 3).map((cat, cidx) => (
                        <span key={cidx} className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-400 font-semibold">{cat}</span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-gaming-cyan transition-colors">{game.title}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{game.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="text-xs text-gray-500 font-bold uppercase">{game.isFree ? 'FREE DEALS' : 'COMPARE DEALS'}</span>
                    <Link href={`/games/${game.slug}`} className="flex items-center gap-1 text-xs font-black text-gaming-cyan group-hover:text-white transition-colors">
                      GET KEYS <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Statistics Ribbon */}
      <section className="relative glass-card rounded-3xl p-8 md:p-12 border border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none"></div>
        
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <h3 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-neon-gradient">2.8M+</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Affiliate Clicks</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-neon-gradient">98.4%</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Commission CTR</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-neon-gradient">180+</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gaming Storefronts</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-neon-gradient">$42K+</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Monthly Ad Revenue</p>
          </div>
        </div>
      </section>

      {/* 5. Marketing Affiliate Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-gaming-cyan/10 border border-gaming-cyan/20 flex items-center justify-center text-gaming-cyan">
            <Download className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-black uppercase text-white">Direct Installation Redirects</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            One-click redirection to official publisher stores. No repackaged installers, no redirects to unsafe files—fully verified Steam and PlayStation platforms.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-gaming-accent/10 border border-gaming-accent/20 flex items-center justify-center text-gaming-accent">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-black uppercase text-white">Dynamic Smart Filters</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Filter your gaming libraries with smart categories, cross-platform options, rating indexes, and free-to-play criteria seamlessly.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-gaming-magenta/10 border border-gaming-magenta/20 flex items-center justify-center text-gaming-magenta">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-black uppercase text-white">Enterprise DDoS Audits</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            High security platform architecture designed to identify malicious bots, scrapers, and suspicious requests to secure user transactions.
          </p>
        </div>
      </section>

    </div>
  );
}
