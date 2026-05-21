'use client';

import React, { useEffect } from 'react';
import { useGameVaultStore } from '@/store';
import { LayoutGrid, Search, Layers, User, ShieldAlert, BookOpen, LogOut, Flame } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, setUtmTags } = useGameVaultStore();
  const pathname = usePathname();

  // Capture UTM parameters from browser address bar automatically to trigger click trackings
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const source = urlParams.get('utm_source') || 'direct';
      const medium = urlParams.get('utm_medium') || 'organic';
      const campaign = urlParams.get('utm_campaign') || 'none';
      setUtmTags(source, medium, campaign);
    }
  }, [setUtmTags, pathname]);

  return (
    <html lang="en">
      <body className="bg-gaming-void text-gray-100 min-h-screen flex flex-col selection:bg-gaming-cyan selection:text-gaming-dark">
        
        {/* Futuristic Floating Navbar */}
        <header className="sticky top-0 z-50 px-4 md:px-8 py-4">
          <nav className="max-w-7xl mx-auto glass-card rounded-2xl px-6 py-4 flex items-center justify-between border border-white/5 shadow-2xl">
            
            {/* Brand Logo with RGB Glow */}
            <Link href="/" className="flex items-center gap-2 font-black text-xl md:text-2xl uppercase tracking-widest text-transparent bg-clip-text bg-neon-gradient hover:opacity-85 transition-opacity">
              <Flame className="w-6 h-6 text-gaming-cyan animate-pulse" />
              Game<span className="text-white text-glow-cyan">Vault</span>
            </Link>

            {/* Core Links */}
            <div className="hidden md:flex items-center gap-8 font-semibold text-sm">
              <Link href="/" className={`flex items-center gap-1 transition-colors ${pathname === '/' ? 'text-gaming-cyan text-glow-cyan' : 'text-gray-400 hover:text-white'}`}>
                <LayoutGrid className="w-4 h-4" /> Discovery
              </Link>
              <Link href="/categories" className={`flex items-center gap-1 transition-colors ${pathname === '/categories' ? 'text-gaming-cyan text-glow-cyan' : 'text-gray-400 hover:text-white'}`}>
                <Layers className="w-4 h-4" /> Categories
              </Link>
              <Link href="/search" className={`flex items-center gap-1 transition-colors ${pathname === '/search' ? 'text-gaming-cyan text-glow-cyan' : 'text-gray-400 hover:text-white'}`}>
                <Search className="w-4 h-4" /> Smart Search
              </Link>
              <Link href="/blog" className={`flex items-center gap-1 transition-colors ${pathname === '/blog' ? 'text-gaming-cyan text-glow-cyan' : 'text-gray-400 hover:text-white'}`}>
                <BookOpen className="w-4 h-4" /> Game News
              </Link>
              {user && (
                <Link href="/dashboard" className={`flex items-center gap-1 transition-colors ${pathname === '/dashboard' ? 'text-gaming-cyan text-glow-cyan' : 'text-gray-400 hover:text-white'}`}>
                  <User className="w-4 h-4" /> My Vault
                </Link>
              )}
              {user?.role === 'ADMIN' && (
                <Link href="/admin" className="flex items-center gap-1 text-gaming-magenta text-glow-purple border border-gaming-magenta/30 px-3 py-1 rounded-md bg-gaming-magenta/5 hover:bg-gaming-magenta/20 transition-all font-bold">
                  <ShieldAlert className="w-4 h-4" /> Admin Panel
                </Link>
              )}
            </div>

            {/* Profile Action / Authentication states */}
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline-block text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-cyan-400 font-mono">
                    👋 {user.username}
                  </span>
                  <button onClick={logout} className="p-2 text-gray-400 hover:text-gaming-magenta hover:bg-white/5 rounded-full transition-all" title="Logout">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link href="/dashboard" className="px-5 py-2 rounded-xl text-xs md:text-sm font-extrabold uppercase tracking-wider bg-neon-gradient hover:shadow-rgb-glow transition-all hover:scale-105 active:scale-95 text-black">
                  Join Platform
                </Link>
              )}
            </div>

          </nav>
        </header>

        {/* Custom Interactive RGB Ambient Background Ring */}
        <div className="fixed top-0 left-1/4 w-96 h-96 bg-gaming-cyan/10 rounded-full filter blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
        <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-gaming-magenta/10 rounded-full filter blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>

        {/* Content Portal */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-6">
          {children}
        </main>

        {/* Universal Footer */}
        <footer className="w-full border-t border-white/5 bg-gaming-dark/60 py-12 mt-16 px-4 md:px-8 text-center text-gray-500 text-sm">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            
            <div className="text-left">
              <span className="font-extrabold text-transparent bg-clip-text bg-neon-gradient text-lg uppercase tracking-wider">GAMEVAULT</span>
              <p className="text-xs text-gray-400 mt-2 max-w-xs">
                A premium gaming discovery ecosystem redirecting users to verified external storefronts. Commission is earned from affiliate channels.
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">© 2026 GameVault Ecosystem. Designed for AAA gaming enthusiasts.</p>
              <div className="flex justify-center gap-6 mt-4 font-semibold text-xs">
                <Link href="/" className="hover:text-gaming-cyan transition-colors">Privacy Policy</Link>
                <Link href="/" className="hover:text-gaming-cyan transition-colors">Terms of Use</Link>
                <Link href="/blog" className="hover:text-gaming-cyan transition-colors">Game News</Link>
              </div>
            </div>

            <div className="text-right flex flex-col items-end">
              <span className="text-xs font-bold text-gray-300">Subscribe for Free Drops</span>
              <div className="flex gap-2 mt-2 w-full max-w-xs">
                <input type="email" placeholder="Enter gaming email" className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-gaming-cyan text-white" />
                <button className="px-3 bg-neon-gradient text-black font-extrabold text-xs rounded-lg uppercase">Join</button>
              </div>
            </div>

          </div>
        </footer>

      </body>
    </html>
  );
}
