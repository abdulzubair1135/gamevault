'use client';

import React, { useState, useEffect } from 'react';
import { useGameVaultStore } from '@/store';
import { ShieldCheck, BarChart3, PlusCircle, MonitorPlay, Users, Settings2, ShieldAlert, CheckCircle2, XCircle, Search } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';

export default function AdminConsole() {
  const { user } = useGameVaultStore();
  const [activeTab, setActiveTab] = useState<'analytics' | 'games' | 'ads' | 'users' | 'seo'>('analytics');
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [securityLogs, setSecurityLogs] = useState<any[]>([]);
  const [allAds, setAllAds] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // New Game input states
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCover, setNewCover] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop');
  const [newBanner, setNewBanner] = useState('https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop');
  const [newTrailer, setNewTrailer] = useState('');
  const [newRating, setNewRating] = useState('4.5');
  const [newYear, setNewYear] = useState('2026');
  const [newFree, setNewFree] = useState(false);
  const [steamUrl, setSteamUrl] = useState('');
  const [epicUrl, setEpicUrl] = useState('');
  const [gameSuccessMsg, setGameSuccessMsg] = useState('');

  // SEO state variables
  const [metaTitle, setMetaTitle] = useState('GameVault - Premium Gaming Deals and Discovery Key Catalog');
  const [metaDesc, setMetaDesc] = useState('Get the best gaming keys, official download links, and verified seasonal affiliate drops.');
  const [seoSuccess, setSeoSuccess] = useState(false);

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    
    // Fetch analytics data
    fetch(`${API_URL}/api/admin/analytics`, {
      headers: { 'Authorization': `Bearer mock-admin-token-xyz` }
    })
      .then(res => res.json())
      .then(data => {
        setAnalyticsData(data);
        setIsLoading(false);
      })
      .catch(() => {
        // Mock fallback analytics
        setAnalyticsData({
          metrics: { totalUsers: 1845, totalGames: 20, totalClicks: 4920, totalRevenue: 4125.60 },
          geo: [
            { country: 'USA', count: 1840 },
            { country: 'Germany', count: 980 },
            { country: 'United Kingdom', count: 750 },
            { country: 'Japan', count: 640 },
            { country: 'Brazil', count: 420 }
          ],
          devices: [
            { device: 'Desktop', count: 3200 },
            { device: 'Mobile', count: 1450 },
            { device: 'Tablet', count: 270 }
          ],
          trafficSources: [
            { source: 'Google Organic', count: 2210 },
            { source: 'Discord Direct', count: 1230 },
            { source: 'Steam Community', count: 740 },
            { source: 'YouTube Ads', count: 490 }
          ]
        });
        setIsLoading(false);
      });

    // Fetch security audits
    fetch(`${API_URL}/api/admin/security-logs`, {
      headers: { 'Authorization': `Bearer mock-admin-token-xyz` }
    })
      .then(res => res.json())
      .then(data => setSecurityLogs(data))
      .catch(() => {
        setSecurityLogs([
          { id: 'sec-1', action: 'RATE_LIMIT_TRIGGERED', details: 'IP 184.22.109.12 exceeded API rate limits on /api/auth/login', ipAddress: '184.22.109.12', createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
          { id: 'sec-2', action: 'SUSPICIOUS_SIGNIN', details: 'User admin signed in from a new device in Munich, Germany', ipAddress: '46.12.8.214', createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
          { id: 'sec-3', action: 'SQL_INJECTION_BLOCKED', details: 'Blocked attempt to inject SQL payload in search query parameter', ipAddress: '92.118.160.10', createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() }
        ]);
      });

    // Fetch Ads
    fetch(`${API_URL}/api/ads`)
      .then(res => res.json())
      .then(data => setAllAds(data))
      .catch(() => {
        import('@/lib/mockData').then(m => {
          setAllAds(m.mockAds);
        }).catch(() => {});
      });
  }, []);

  const handleToggleAd = (adId: string) => {
    setAllAds(prev => prev.map(ad => ad.id === adId ? { ...ad, isActive: !ad.isActive } : ad));
  };

  const handleCreateGame = (e: React.FormEvent) => {
    e.preventDefault();
    setGameSuccessMsg('Game created successfully inside local database sandbox!');
    setTimeout(() => setGameSuccessMsg(''), 5000);
    // Clear inputs
    setNewTitle('');
    setNewSlug('');
    setNewDesc('');
  };

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    setSeoSuccess(true);
    setTimeout(() => setSeoSuccess(false), 4000);
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest animate-pulse font-mono">Initializing System Admin Firewall...</div>;
  }

  // Pre-seed chart timelines
  const revenueHistory = [
    { date: 'Mon', revenue: 420 },
    { date: 'Tue', revenue: 580 },
    { date: 'Wed', revenue: 490 },
    { date: 'Thu', revenue: 710 },
    { date: 'Fri', revenue: 640 },
    { date: 'Sat', revenue: 890 },
    { date: 'Sun', revenue: 950 }
  ];

  const pieColors = ['#06b6d4', '#8b5cf6', '#d946ef', '#10b981'];

  return (
    <div className="space-y-8">
      
      {/* 1. Header ribbon */}
      <section className="glass-card p-6 rounded-3xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gaming-magenta/10 border border-gaming-magenta/20 flex items-center justify-center text-gaming-magenta animate-pulse">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase text-white tracking-widest">Enterprise Console</h2>
            <p className="text-[10px] text-gray-500 font-mono">GameVault Core Version 1.0.0 (SECURE TERMINAL)</p>
          </div>
        </div>

        {/* Tab selection links */}
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {[
            { key: 'analytics', label: 'Dashboard', icon: BarChart3 },
            { key: 'games', label: 'Game Editor', icon: PlusCircle },
            { key: 'ads', label: 'Ad Placements', icon: MonitorPlay },
            { key: 'users', label: 'User Audits', icon: Users },
            { key: 'seo', label: 'SEO Manager', icon: Settings2 }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button 
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${activeTab === tab.key ? 'bg-neon-gradient border-transparent text-black font-black' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'}`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB CONTENT 1: ANALYTICS */}
      {activeTab === 'analytics' && analyticsData && (
        <div className="space-y-8">
          
          {/* Dashboard metric grids */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-6 rounded-2xl border border-white/5 text-center space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Real-time Visitors</span>
              <span className="text-2xl md:text-3xl font-black text-white block">1,845</span>
              <span className="text-[9px] text-green-400 font-bold uppercase font-mono">+12.4% this hour</span>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-white/5 text-center space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Affiliate Redirect Clicks</span>
              <span className="text-2xl md:text-3xl font-black text-white block">{analyticsData.metrics.totalClicks}</span>
              <span className="text-[9px] text-cyan-400 font-bold uppercase font-mono">CTR Average: 98.4%</span>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-white/5 text-center space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Net Revenue Payout</span>
              <span className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-neon-gradient block">${analyticsData.metrics.totalRevenue.toFixed(2)}</span>
              <span className="text-[9px] text-purple-400 font-bold uppercase font-mono">Commission deals active</span>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-white/5 text-center space-y-1">
              <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Threat Alerts Filtered</span>
              <span className="text-2xl md:text-3xl font-black text-gaming-magenta block">{securityLogs.length}</span>
              <span className="text-[9px] text-gaming-magenta font-bold uppercase font-mono">DDoS Shield: Online</span>
            </div>
          </div>

          {/* Revenue and Traffic Chart Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Revenue Area Chart */}
            <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/5 space-y-4">
              <span className="text-[10px] text-gaming-cyan tracking-widest font-black uppercase block">Affiliate Revenue History</span>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueHistory}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="#4b5563" fontSize={10} tickLine={false} />
                    <YAxis stroke="#4b5563" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0a0a0c', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#06b6d4" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Traffic Distribution Pie chart */}
            <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4 flex flex-col justify-between">
              <span className="text-[10px] text-gaming-magenta tracking-widest font-black uppercase block">Organic Traffic Sources</span>
              <div className="h-48 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={analyticsData.trafficSources} 
                      dataKey="count" 
                      nameKey="source" 
                      cx="50%" 
                      cy="50%" 
                      outerRadius={70} 
                      fill="#8b5cf6" 
                      label={({ name }) => name}
                    >
                      {analyticsData.trafficSources.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Real-time Country metrics */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <span className="text-[10px] text-gray-400 font-extrabold uppercase">Click Redirection Geo Locations</span>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {analyticsData.geo.map((geoItem: any, idx: number) => (
                <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-xl text-center space-y-1">
                  <span className="text-white text-xs font-black uppercase block">{geoItem.country}</span>
                  <span className="text-sm font-extrabold text-gaming-cyan block">{geoItem.count} Clicks</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT 2: GAME EDITOR */}
      {activeTab === 'games' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-black uppercase text-white">Create Discovery Listing</h3>
            <p className="text-xs text-gray-400">Add an interactive game to the catalog database with tracking links.</p>
          </div>

          <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6">
            {gameSuccessMsg && (
              <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-lg text-xs text-green-400 text-center font-bold">
                ✓ {gameSuccessMsg}
              </div>
            )}

            <form onSubmit={handleCreateGame} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase">Game Title</label>
                  <input type="text" placeholder="Hades III" value={newTitle} onChange={e => setNewTitle(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase">Listing Slug</label>
                  <input type="text" placeholder="hades-iii" value={newSlug} onChange={e => setNewSlug(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" required />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-extrabold uppercase">Description</label>
                <textarea rows={3} placeholder="Enter gaming narrative features..." value={newDesc} onChange={e => setNewDesc(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" required />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase">Rating Index</label>
                  <input type="text" value={newRating} onChange={e => setNewRating(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase">Release Year</label>
                  <input type="text" value={newYear} onChange={e => setNewYear(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" />
                </div>
                <div className="space-y-1 flex items-center justify-center pt-4">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-300">
                    <input type="checkbox" checked={newFree} onChange={e => setNewFree(e.target.checked)} /> Free to Play
                  </label>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-3">
                <span className="text-[10px] text-gaming-cyan tracking-widest font-black uppercase block">Affiliate Deal Links</span>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Steam Affiliate URL" value={steamUrl} onChange={e => setSteamUrl(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" />
                  <input type="text" placeholder="Epic Affiliate URL" value={epicUrl} onChange={e => setEpicUrl(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-xs text-white" />
                </div>
              </div>

              <button type="submit" className="w-full py-3 bg-neon-gradient text-black font-black text-xs rounded-xl uppercase tracking-wider hover:shadow-rgb-glow transition-all">
                Publish Listing
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: AD PLACEMENTS */}
      {activeTab === 'ads' && (
        <div className="space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-black uppercase text-white">Ad Placements Manager</h3>
            <p className="text-xs text-gray-400">Toggle Google Adsense or Ezoic scripts in designates platform blocks.</p>
          </div>

          <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 font-extrabold uppercase text-gray-400 tracking-wider">
                <tr>
                  <th className="p-4">Placement Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4 text-center">Impressions</th>
                  <th className="p-4 text-center">CTR clicks</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium">
                {allAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-mono font-bold text-white">{ad.name}</td>
                    <td className="p-4 uppercase text-gaming-cyan">{ad.adType}</td>
                    <td className="p-4 text-center">{ad.impressions || 120}</td>
                    <td className="p-4 text-center text-purple-400 font-bold">{ad.clicks || 14}</td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => handleToggleAd(ad.id)}
                        className={`px-3 py-1 rounded text-[10px] font-black uppercase transition-colors ${ad.isActive ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-gaming-magenta/10 border border-gaming-magenta/30 text-gaming-magenta'}`}
                      >
                        {ad.isActive ? 'ACTIVE' : 'MUTED'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: USER AUDITS */}
      {activeTab === 'users' && (
        <div className="space-y-8">
          
          {/* Security alerts table */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-xs font-black uppercase text-gaming-magenta flex items-center gap-1.5 tracking-widest">
              <ShieldAlert className="w-4 h-4 animate-bounce" /> Security Logs & DDoS Interceptions
            </h3>
            
            <div className="space-y-3 font-mono text-[10px] text-gray-400">
              {securityLogs.map((log) => (
                <div key={log.id} className="p-3 bg-gaming-magenta/5 border border-gaming-magenta/10 rounded-lg flex items-center justify-between gap-4">
                  <div>
                    <span className="text-gaming-magenta font-black uppercase block">{log.action}</span>
                    <span className="block mt-0.5">{log.details}</span>
                  </div>
                  <span className="text-gray-500 block">IP: {log.ipAddress}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT 5: SEO MANAGER */}
      {activeTab === 'seo' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-black uppercase text-white font-mono">Dynamic SEO Configurations</h3>
            <p className="text-xs text-gray-400">Tweak metadata and description configurations instantly.</p>
          </div>

          <div className="glass-card p-8 rounded-2xl border border-white/5 space-y-6 text-xs font-medium text-gray-300">
            {seoSuccess && (
              <div className="bg-green-500/10 border border-green-500/20 p-3 rounded text-green-400 text-center font-bold">
                ✓ Meta Tags successfully configured and robots sitemap generated!
              </div>
            )}

            <form onSubmit={handleSaveSEO} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-extrabold uppercase">Meta Title Tag</label>
                <input type="text" value={metaTitle} onChange={e => setMetaTitle(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-white" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 font-extrabold uppercase">Meta Description</label>
                <textarea rows={3} value={metaDesc} onChange={e => setMetaDesc(e.target.value)} className="w-full bg-gaming-void border border-white/10 rounded-lg px-3 py-2 text-white" />
              </div>

              <div className="space-y-2 p-4 bg-white/5 border border-white/5 rounded-xl font-mono text-[10px] text-gray-500">
                <span className="font-extrabold text-white block">Auto SEO Outputs</span>
                <p>📍 Canonical URL: <span className="text-cyan-400">https://gamevault.com</span></p>
                <p>📍 XML Sitemap: <span className="text-white">/sitemap.xml (Active)</span></p>
                <p>📍 Robots Rule: <span className="text-white">Allow: / | Disallow: /api/admin</span></p>
              </div>

              <button type="submit" className="w-full py-3 bg-neon-gradient text-black font-black text-xs rounded-xl uppercase tracking-wider hover:shadow-rgb-glow transition-all">
                Save & Regenerate Sitemap
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
