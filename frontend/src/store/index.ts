import { create } from 'zustand';

interface User {
  id: string;
  username: string;
  email: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
}

interface GameVaultState {
  user: User | null;
  token: string | null;
  wishlist: string[]; // List of game slugs
  favorites: string[]; // List of game slugs
  utmTags: { source: string; medium: string; campaign: string };
  
  // Actions
  login: (user: User, token: string) => void;
  logout: () => void;
  toggleWishlist: (slug: string) => void;
  toggleFavorite: (slug: string) => void;
  setUtmTags: (source: string, medium: string, campaign: string) => void;
  trackClick: (affiliateLinkId: string, gameId: string, platformName: string) => Promise<string>;
}

export const useGameVaultStore = create<GameVaultState>((set, get) => {
  // Try loading initial state from localStorage safely in Next.js CSR
  let initialUser = null;
  let initialToken = null;
  let initialWishlist: string[] = [];
  let initialFavorites: string[] = [];

  if (typeof window !== 'undefined') {
    try {
      const storedUser = localStorage.getItem('gv_user');
      const storedToken = localStorage.getItem('gv_token');
      const storedWishlist = localStorage.getItem('gv_wishlist');
      const storedFavorites = localStorage.getItem('gv_favorites');

      if (storedUser) initialUser = JSON.parse(storedUser);
      if (storedToken) initialToken = storedToken;
      if (storedWishlist) initialWishlist = JSON.parse(storedWishlist);
      if (storedFavorites) initialFavorites = JSON.parse(storedFavorites);
    } catch (_) {}
  }

  return {
    user: initialUser,
    token: initialToken,
    wishlist: initialWishlist,
    favorites: initialFavorites,
    utmTags: { source: 'direct', medium: 'organic', campaign: 'none' },

    login: (user, token) => {
      localStorage.setItem('gv_user', JSON.stringify(user));
      localStorage.setItem('gv_token', token);
      set({ user, token });
    },

    logout: () => {
      localStorage.removeItem('gv_user');
      localStorage.removeItem('gv_token');
      set({ user: null, token: null });
    },

    toggleWishlist: (slug) => {
      const current = get().wishlist;
      const updated = current.includes(slug)
        ? current.filter(s => s !== slug)
        : [...current, slug];
      
      localStorage.setItem('gv_wishlist', JSON.stringify(updated));
      set({ wishlist: updated });
    },

    toggleFavorite: (slug) => {
      const current = get().favorites;
      const updated = current.includes(slug)
        ? current.filter(s => s !== slug)
        : [...current, slug];
      
      localStorage.setItem('gv_favorites', JSON.stringify(updated));
      set({ favorites: updated });
    },

    setUtmTags: (source, medium, campaign) => {
      set({ utmTags: { source, medium, campaign } });
    },

    trackClick: async (affiliateLinkId, gameId, platformName) => {
      const { user, utmTags } = get();
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

      try {
        const response = await fetch(`${API_URL}/api/clicks/track`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            affiliateLinkId,
            gameId,
            userId: user?.id || null,
            utmSource: utmTags.source,
            utmMedium: utmTags.medium,
            utmCampaign: utmTags.campaign
          })
        });

        const data = await response.json();
        
        // Log locally to the console for tracking confirmation
        console.log(`📡 [ClickTrack] Registered ${platformName} click in analytics: ${data.clickId}`);
        
        return data.redirectUrl || 'https://store.steampowered.com';
      } catch (error) {
        console.warn('⚠️ [ClickTrack] API error, performing standard redirect fallback');
        return 'https://store.steampowered.com';
      }
    }
  };
});
