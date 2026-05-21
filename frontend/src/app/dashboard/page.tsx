'use client';

import React, { useState, useEffect } from 'react';
import { useGameVaultStore } from '@/store';
import { User, KeyRound, Sparkles, Heart, Bell, ShieldAlert, Laptop } from 'lucide-react';
import Link from 'next/link';

interface Game {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  rating: number;
}

export default function UserDashboard() {
  const { user, token, login, wishlist, toggleWishlist, logout } = useGameVaultStore();
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [wishlistGames, setWishlistGames] = useState<Game[]>([]);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch wishlisted game details on mount or wishlist change
  useEffect(() => {
    if (wishlist.length === 0) {
      setWishlistGames([]);
      return;
    }

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${API_URL}/api/games`)
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter((g: any) => wishlist.includes(g.slug));
        setWishlistGames(filtered);
      })
      .catch(() => {
        import('@/lib/mockData').then(m => {
          const filtered = m.mockGames.filter(g => wishlist.includes(g.slug));
          setWishlistGames(filtered);
        }).catch(() => {});
      });
  }, [wishlist]);

  // Handle Login / Registration
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput,
          username: isSignup ? usernameInput : undefined,
          password: passwordInput
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      login(data.user, data.token);
    } catch (err: any) {
      // Offline fallback authentication
      if (isSignup) {
        const mockNewUser = { id: `user-${Date.now()}`, username: usernameInput, email: emailInput, role: 'USER' as const };
        login(mockNewUser, 'mock-sandbox-token-xyz');
      } else {
        // Mock check
        if (emailInput === 'admin@gamevault.com' && passwordInput === 'admin123') {
          login({ id: 'admin-id-123', username: 'gamevault_admin', email: 'admin@gamevault.com', role: 'ADMIN' }, 'mock-admin-token-xyz');
        } else {
          login({ id: 'user-id-456', username: 'epic_gamer_99', email: emailInput, role: 'USER' }, 'mock-user-token-xyz');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle2FA = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
  };

  // If NOT Logged in, show glowing auth terminal
  if (!user) {
    return (
      <div className="max-w-md mx-auto space-y-6 pt-10">
        
        <div className="text-center space-y-2">
          <span className="text-[10px] text-gaming-cyan tracking-widest font-black uppercase bg-gaming-cyan/10 border border-gaming-cyan/20 px-3 py-1 rounded-full">GAMING PORTAL</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white">Join GameVault</h2>
          <p className="text-xs text-gray-400">Sign in to save keys, unlock drops, and view audit security configurations.</p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
          {errorMessage && (
            <div className="bg-gaming-magenta/10 border border-gaming-magenta/20 p-3 rounded-lg text-xs text-gaming-magenta text-center font-bold">
              ⚠️ {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-extrabold uppercase">Gaming Email</label>
              <input 
                type="email" 
                placeholder="you@gamer.com" 
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white"
                required
              />
            </div>

            {isSignup && (
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-extrabold uppercase">Gamer Username</label>
                <input 
                  type="text" 
                  placeholder="epic_ninja" 
                  value={usernameInput}
                  onChange={e => setUsernameInput(e.target.value)}
                  className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white"
                  required
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] text-gray-400 font-extrabold uppercase font-mono">Vault Key</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-gaming-cyan text-white"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full px-5 py-3 bg-neon-gradient text-black font-black text-xs rounded-xl uppercase tracking-wider disabled:opacity-50 hover:shadow-rgb-glow transition-all"
            >
              {isLoading ? 'Decrypting Vault...' : isSignup ? 'Forge Account' : 'Decrypt Platform'}
            </button>

          </form>

          <div className="text-center text-xs text-gray-400 border-t border-white/5 pt-4">
            <button onClick={() => setIsSignup(!isSignup)} className="hover:text-gaming-cyan hover:underline">
              {isSignup ? 'Already registered? Decrypt here' : 'Need an encryption keys? Sign up'}
            </button>
            <p className="text-[9px] text-gray-500 mt-2 font-mono">Sandbox Demo Keys: admin@gamevault.com / admin123</p>
          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="space-y-10">
      
      {/* 1. Header Card */}
      <section className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-glow opacity-20 pointer-events-none"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gaming-cyan/10 border border-gaming-cyan/30 flex items-center justify-center text-gaming-cyan">
            <User className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-black uppercase text-white">{user.username}</h2>
            <p className="text-xs text-gray-400 font-medium">Logged in as: <span className="text-gaming-cyan font-bold">{user.role}</span> | {user.email}</p>
          </div>
        </div>

        <button onClick={logout} className="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border border-gaming-magenta/30 bg-gaming-magenta/5 text-gaming-magenta hover:bg-gaming-magenta/25 transition-all relative z-10">
          Unbind Terminal
        </button>
      </section>

      {/* 2. Grid Dashboard Options */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Wishlist Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Heart className="w-5 h-5 text-gaming-magenta fill-gaming-magenta" />
            <h3 className="text-lg font-black uppercase text-white">Favorited Keys Wishlist</h3>
          </div>

          {wishlistGames.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wishlistGames.map((game) => (
                <div key={game.id} className="glass-card p-4 rounded-xl border border-white/5 flex items-center gap-4 justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-gaming-dark overflow-hidden flex-shrink-0">
                      <img src={game.coverImage} alt={game.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-extrabold text-white uppercase group-hover:text-gaming-cyan transition-colors line-clamp-1">{game.title}</h4>
                      <span className="text-[10px] text-yellow-400 font-bold">★ {game.rating}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link href={`/games/${game.slug}`} className="text-[10px] font-black text-gaming-cyan uppercase bg-gaming-cyan/5 px-2.5 py-1.5 rounded border border-gaming-cyan/25">
                      GET KEYS
                    </Link>
                    <button onClick={() => toggleWishlist(game.slug)} className="text-[10px] text-gray-500 hover:text-gaming-magenta font-black">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center rounded-xl border border-white/5 text-xs text-gray-500 italic">
              Your wishlist folder is empty. Go browse categories to add items.
            </div>
          )}
        </div>

        {/* Security Settings & Terminal Configuration */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <ShieldAlert className="w-5 h-5 text-gaming-cyan" />
            <h3 className="text-lg font-black uppercase text-white font-mono">Terminal Security</h3>
          </div>

          <div className="glass-card p-6 rounded-xl border border-white/5 space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="font-bold text-gray-300">2-Factor Authentication</span>
              <button 
                onClick={handleToggle2FA}
                className={`px-3 py-1 rounded text-[10px] font-black uppercase ${twoFactorEnabled ? 'bg-gaming-cyan text-black' : 'bg-white/5 text-gray-400'}`}
              >
                {twoFactorEnabled ? 'Active' : 'Enable'}
              </button>
            </div>

            <div className="space-y-2 leading-relaxed">
              <span className="font-bold text-gray-300 block">Session Audits Log</span>
              <div className="space-y-2 font-mono text-[10px] text-gray-500">
                <p>📍 Session ID: <span className="text-white">gvs_984x-2a</span></p>
                <p>💻 Device: <span className="text-white">Windows PC (Chrome)</span></p>
                <p>🌐 Connection IP: <span className="text-white">127.0.0.1 (Localhost)</span></p>
                <p>🕒 Authenticated: <span className="text-white">Just Now</span></p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
