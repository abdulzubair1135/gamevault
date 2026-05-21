'use client';

import React, { useState, useEffect } from 'react';
import { Star, Eye, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  bannerImage: string;
  rating: number;
  releaseYear: number;
  isFree: boolean;
  views: number;
  categories: string[];
}

export default function CategoriesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [selectedCat, setSelectedCat] = useState<string>('');
  const [selectedPlat, setSelectedPlat] = useState<string>('');
  const [selectedFree, setSelectedFree] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('year');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch games & categories
  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    
    // Categories fetch
    fetch(`${API_URL}/api/games/categories`)
      .then(res => res.json())
      .then(catData => setCategories(catData))
      .catch(() => {
        import('@/lib/mockData').then(m => {
          setCategories(m.mockCategories);
        }).catch(() => {});
      });

    // Games query with triggers
    const query = new URLSearchParams();
    if (selectedCat) query.append('category', selectedCat);
    if (selectedPlat) query.append('platform', selectedPlat);
    if (selectedFree === 'free') query.append('isFree', 'true');
    query.append('sortBy', sortBy);

    fetch(`${API_URL}/api/games?${query.toString()}`)
      .then(res => res.json())
      .then(gameData => {
        setGames(gameData);
        setIsLoading(false);
      })
      .catch(() => {
        // Mock fallback
        import('@/lib/mockData').then(m => {
          let list = [...m.mockGames];
          if (selectedCat) {
            list = list.filter(g => g.categories.some(c => c.toLowerCase() === selectedCat.toLowerCase()));
          }
          if (selectedPlat) {
            const p = selectedPlat.toUpperCase();
            list = list.filter(g => g.affiliateLinks.some(l => l.platform === p));
          }
          if (selectedFree === 'free') {
            list = list.filter(g => g.isFree);
          }

          if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
          else if (sortBy === 'views') list.sort((a, b) => b.views - a.views);
          else list.sort((a, b) => b.releaseYear - a.releaseYear);

          setGames(list);
          setIsLoading(false);
        }).catch(() => setIsLoading(false));
      });
  }, [selectedCat, selectedPlat, selectedFree, sortBy]);

  return (
    <div className="space-y-10">
      
      {/* Dynamic Header */}
      <section className="text-center py-6 space-y-3">
        <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-wider">
          Marketplace Catalog
        </h1>
        <p className="text-xs text-gray-400 font-semibold max-w-md mx-auto">
          Explore keys by filtering genres, store placements, and pricing targets.
        </p>
      </section>

      {/* Grid Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        
        {/* LEFT COLUMN: FILTER CONTROLS */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Filter className="w-4 h-4 text-gaming-cyan" />
            <span className="text-xs font-black uppercase text-white tracking-widest">Filter Vault</span>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase">Gaming Genres</span>
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={() => setSelectedCat('')}
                className={`text-[10px] font-black uppercase px-2.5 py-1 rounded transition-colors ${!selectedCat ? 'bg-gaming-cyan text-black' : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'}`}
              >
                All
              </button>
              {categories.map((c) => (
                <button 
                  key={c.id}
                  onClick={() => setSelectedCat(c.name)}
                  className={`text-[10px] font-black uppercase px-2.5 py-1 rounded transition-colors ${selectedCat === c.name ? 'bg-gaming-cyan text-black' : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Platform Filter */}
          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase font-mono">Store Outlets</span>
            <select 
              value={selectedPlat} 
              onChange={e => setSelectedPlat(e.target.value)}
              className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white font-bold"
            >
              <option value="">All Storefronts</option>
              <option value="STEAM">Steam</option>
              <option value="EPIC">Epic Games</option>
              <option value="XBOX">Xbox Store</option>
              <option value="PLAYSTATION">PlayStation Store</option>
              <option value="PLAYSTORE">Google Play Store</option>
              <option value="APPSTORE">iOS App Store</option>
            </select>
          </div>

          {/* Free/Paid deals */}
          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase">Price Deal Target</span>
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedFree('')}
                className={`flex-1 text-[10px] font-black uppercase py-2 rounded text-center transition-colors ${!selectedFree ? 'bg-gaming-cyan text-black' : 'bg-white/5 border border-white/10 text-gray-400'}`}
              >
                All Deals
              </button>
              <button 
                onClick={() => setSelectedFree('free')}
                className={`flex-1 text-[10px] font-black uppercase py-2 rounded text-center transition-colors ${selectedFree === 'free' ? 'bg-gaming-cyan text-black' : 'bg-white/5 border border-white/10 text-gray-400'}`}
              >
                Free Only
              </button>
            </div>
          </div>

          {/* Sorting */}
          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase">Sort Metrics</span>
            <select 
              value={sortBy} 
              onChange={e => setSortBy(e.target.value)}
              className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white"
            >
              <option value="year">Newest Releases</option>
              <option value="rating">Top Rated (Stars)</option>
              <option value="views">Most Views (Popularity)</option>
            </select>
          </div>

        </div>

        {/* RIGHT COLUMN: CATALOG RESULTS */}
        <div className="md:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Found <span className="text-white font-extrabold">{games.length}</span> verified catalog matches</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-80 rounded-2xl bg-white/5 animate-pulse border border-white/10" />
              ))}
            </div>
          ) : games.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map((game) => (
                <div key={game.id} className="glass-card rounded-2xl overflow-hidden flex flex-col border border-white/5 hover:border-gaming-cyan/20 group hover:shadow-rgb-glow transition-all duration-300">
                  
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={game.bannerImage} 
                      alt={game.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark via-transparent to-transparent"></div>
                    
                    <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded text-[10px] text-yellow-400 font-extrabold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400" /> {game.rating}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {game.categories.slice(0, 2).map((c, idx) => (
                          <span key={idx} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-400 font-bold uppercase">{c}</span>
                        ))}
                      </div>
                      <h3 className="text-base font-extrabold uppercase text-white group-hover:text-gaming-cyan transition-colors truncate">{game.title}</h3>
                      <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">{game.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <span className="text-[10px] text-gray-500 font-bold flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5 text-gray-600" /> {game.views} VIEWS
                      </span>
                      <Link href={`/games/${game.slug}`} className="text-xs font-black text-gaming-cyan group-hover:underline">
                        REDEEM →
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center rounded-2xl border border-white/5 space-y-3">
              <span className="text-xl font-bold uppercase text-white block">No Matches Registered</span>
              <p className="text-xs text-gray-400">Try relaxing your filter parameters to search for other gaming drops.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
