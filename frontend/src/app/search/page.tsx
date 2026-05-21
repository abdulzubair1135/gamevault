'use client';

import React, { useState, useEffect } from 'react';
import { Search, Sparkles, Star, Gamepad2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  rating: number;
  releaseYear: number;
  categories: string[];
}

export default function SmartSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [games, setGames] = useState<Game[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Dynamic Suggestion clicks
  const samplePrompts = [
    'Rogue-like with deep sorcery',
    'Open world corporate future',
    'Challenging fantasy RPGs',
    'High skill competitive FPS'
  ];

  useEffect(() => {
    setIsLoading(true);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    
    // Add searching triggers
    const url = searchTerm ? `${API_URL}/api/games?search=${encodeURIComponent(searchTerm)}` : `${API_URL}/api/games`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setGames(data);
        setIsLoading(false);
      })
      .catch(() => {
        // Fallback
        import('@/lib/mockData').then(m => {
          let list = [...m.mockGames];
          if (searchTerm) {
            const s = searchTerm.toLowerCase();
            list = list.filter(g => g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s));
          }
          setGames(list);
          setIsLoading(false);
        }).catch(() => setIsLoading(false));
      });
  }, [searchTerm]);

  const handleAISearch = (prompt: string) => {
    setSearchTerm(prompt);
    // Dynamic mock suggestions
    if (prompt.includes('sorcery')) {
      setAiSuggestions(['Hades II', 'Elden Ring: Shadow of the Erdtree']);
    } else if (prompt.includes('future')) {
      setAiSuggestions(['Cyberpunk 2077: Phantom Liberty']);
    } else if (prompt.includes('FPS')) {
      setAiSuggestions(['VALORANT', 'Counter-Strike 2']);
    } else {
      setAiSuggestions(['Hades II', 'Minecraft']);
    }
  };

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      
      {/* Header */}
      <section className="text-center space-y-3">
        <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-widest flex items-center justify-center gap-2">
          <Gamepad2 className="w-8 h-8 text-gaming-cyan animate-bounce" /> Smart Search
        </h1>
        <p className="text-xs text-gray-400 font-semibold">
          Search the GameVault registry instantly or trigger AI suggestions.
        </p>
      </section>

      {/* Input Field */}
      <div className="relative w-full">
        <input 
          type="text" 
          placeholder="Search games, platforms, or tags..." 
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-gaming-dark/80 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-sm focus:outline-none focus:border-gaming-cyan focus:shadow-neon-cyan text-white font-medium"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
      </div>

      {/* AI Suggestion Box */}
      <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
        <div className="flex items-center gap-2 text-gaming-cyan text-xs font-black uppercase tracking-widest">
          <Sparkles className="w-4 h-4 text-glow-cyan" /> AI Discovery Suggestion Channels
        </div>
        
        <div className="flex flex-wrap gap-2">
          {samplePrompts.map((prompt, idx) => (
            <button 
              key={idx}
              onClick={() => handleAISearch(prompt)}
              className="text-[10px] font-bold text-gray-400 bg-white/5 border border-white/10 hover:border-gaming-cyan/40 hover:text-white px-3 py-1.5 rounded-full transition-all"
            >
              🚀 {prompt}
            </button>
          ))}
        </div>

        {aiSuggestions.length > 0 && (
          <div className="pt-3 border-t border-white/5 space-y-2 text-xs font-medium text-gray-400">
            <span>✨ AI recommends: </span>
            <div className="flex gap-2 mt-1">
              {aiSuggestions.map((s, idx) => (
                <button key={idx} onClick={() => setSearchTerm(s)} className="text-[10px] font-extrabold uppercase text-gaming-cyan bg-gaming-cyan/5 px-2.5 py-1 rounded border border-gaming-cyan/25">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase text-white tracking-widest border-b border-white/5 pb-2">Results matches</h3>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="h-24 rounded-xl bg-white/5 border border-white/10 animate-pulse" />
            ))}
          </div>
        ) : games.length > 0 ? (
          <div className="space-y-3">
            {games.map((game) => (
              <Link key={game.id} href={`/games/${game.slug}`} className="glass-card p-4 rounded-xl border border-white/5 flex items-center gap-4 hover:border-gaming-cyan/30 group">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gaming-dark">
                  <img src={game.coverImage} alt={game.title} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between">
                    <h4 className="text-sm font-extrabold text-white group-hover:text-gaming-cyan transition-colors uppercase">{game.title}</h4>
                    <span className="text-xs text-yellow-400 font-bold flex items-center gap-0.5">
                      ★ {game.rating}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {game.categories.slice(0, 3).map((c, idx) => (
                      <span key={idx} className="text-[9px] bg-white/5 border border-white/10 text-gray-500 px-2 py-0.5 rounded font-bold uppercase">{c}</span>
                    ))}
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-gaming-cyan transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center rounded-xl border border-white/5 text-xs text-gray-500 italic">
            No matching titles registered. Try searching another term.
          </div>
        )}
      </div>

    </div>
  );
}
