export interface AffiliateLink {
  id: string;
  platform: string;
  url: string;
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  bannerImage: string;
  trailerUrl: string;
  rating: number;
  releaseYear: number;
  isFeatured: boolean;
  isFree: boolean;
  views: number;
  downloadsCount: number;
  systemReqMin?: string;
  systemReqRec?: string;
  categories: string[];
  affiliateLinks: AffiliateLink[];
  reviews: Review[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  bannerImage: string;
  authorName: string;
  views: number;
  createdAt: string;
}

export interface Ad {
  id: string;
  name: string;
  adType: string;
  scriptCode: string;
  isActive: boolean;
  impressions: number;
  clicks: number;
}

export const mockGames: Game[] = [
  {
    id: 'game-1',
    title: 'Cyberpunk 2077: Phantom Liberty',
    slug: 'cyberpunk-2077-phantom-liberty',
    description: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour and body modification. Take on the role of V, a cyberpunk mercenary, and fight against the corporate lords of the dark future.',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/8X2kIfS6fb8',
    rating: 4.8,
    releaseYear: 2023,
    isFeatured: true,
    isFree: false,
    views: 12450,
    downloadsCount: 8900,
    systemReqMin: 'OS: Windows 10 64-bit | Processor: Intel Core i7-6700 | Memory: 12 GB RAM | Graphics: NVIDIA GeForce GTX 1060 | Storage: 70 GB available space',
    systemReqRec: 'OS: Windows 11 64-bit | Processor: Intel Core i7-12700K | Memory: 16 GB RAM | Graphics: NVIDIA GeForce RTX 3070 | Storage: 70 GB SSD space',
    categories: ['RPG', 'Action', 'Open World', 'FPS'],
    affiliateLinks: [
      { id: 'aff-1-steam', platform: 'STEAM', url: 'https://store.steampowered.com/app/1091500/Cyberpunk_2077/' },
      { id: 'aff-1-epic', platform: 'EPIC', url: 'https://store.epicgames.com/p/cyberpunk-2077' },
      { id: 'aff-1-gog', platform: 'AMAZON', url: 'https://www.amazon.com/dp/B07T8HPN29' }
    ],
    reviews: [
      { id: 'rev-1', username: 'cyber_punker', rating: 5, comment: 'Hands down the best story and atmosphere of any game this decade!' },
      { id: 'rev-2', username: 'nightcity_runner', rating: 4.5, comment: 'Phantom Liberty fixed everything. A masterpiece!' }
    ]
  },
  {
    id: 'game-2',
    title: 'Elden Ring: Shadow of the Erdtree',
    slug: 'elden-ring-shadow-of-the-erdtree',
    description: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. In the Land of Shadow, discover the mysteries of Miquella the Kind.',
    coverImage: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/qLZenOn7WUo',
    rating: 4.9,
    releaseYear: 2024,
    isFeatured: true,
    isFree: false,
    views: 18500,
    downloadsCount: 15400,
    systemReqMin: 'OS: Windows 10 | Processor: Intel Core i5-8400 | Memory: 12 GB RAM | Graphics: NVIDIA GeForce GTX 1060 | Storage: 60 GB available space',
    systemReqRec: 'OS: Windows 10/11 | Processor: Intel Core i7-8700K | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1070 | Storage: 60 GB SSD space',
    categories: ['RPG', 'Indie', 'Open World'],
    affiliateLinks: [
      { id: 'aff-2-steam', platform: 'STEAM', url: 'https://store.steampowered.com/app/1245620/ELDEN_RING/' },
      { id: 'aff-2-xbox', platform: 'XBOX', url: 'https://www.xbox.com/en-US/games/store/elden-ring' },
      { id: 'aff-2-ps', platform: 'PLAYSTATION', url: 'https://www.playstation.com/en-us/games/elden-ring/' }
    ],
    reviews: [
      { id: 'rev-3', username: 'tarnished_soul', rating: 5, comment: 'Shadow of the Erdtree is massive and beautifully challenging.' }
    ]
  },
  {
    id: 'game-3',
    title: 'VALORANT',
    slug: 'valorant',
    description: 'Blend your style and experience on a global, competitive stage. You have 13 rounds to attack and defend your side using sharp gunplay and tactical abilities. And, with one life per-round, you\'ll need to think faster than your opponent.',
    coverImage: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/e_E9W2vsRbA',
    rating: 4.4,
    releaseYear: 2020,
    isFeatured: false,
    isFree: true,
    views: 29800,
    downloadsCount: 22000,
    systemReqMin: 'OS: Windows 10 64-bit | Processor: Intel Core i3-370M | Memory: 4 GB RAM | Graphics: Intel HD 4000 | Storage: 20 GB available space',
    systemReqRec: 'OS: Windows 10/11 64-bit | Processor: Intel Core i5-9400F | Memory: 8 GB RAM | Graphics: NVIDIA GeForce GTX 1050 Ti | Storage: 20 GB available space',
    categories: ['FPS', 'Multiplayer', 'Action', 'Strategy'],
    affiliateLinks: [
      { id: 'aff-3-epic', platform: 'EPIC', url: 'https://store.epicgames.com/p/valorant' },
      { id: 'aff-3-pc', platform: 'AMAZON', url: 'https://playvalorant.com' }
    ],
    reviews: [
      { id: 'rev-4', username: 'jett_main_44', rating: 4, comment: 'Great tactical shooter, super high skill ceiling.' }
    ]
  },
  {
    id: 'game-4',
    title: 'Genshin Impact',
    slug: 'genshin-impact',
    description: 'Embark on a journey across Teyvat to find your lost sibling and seek answers from The Seven — the gods of each element. Explore this wondrous open world, join forces with a diverse range of characters, and unravel the countless mysteries...',
    coverImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=1200&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/TAlKhARUcoY',
    rating: 4.5,
    releaseYear: 2020,
    isFeatured: false,
    isFree: true,
    views: 45000,
    downloadsCount: 38000,
    systemReqMin: 'OS: Windows 10 64-bit | Processor: Intel Core i5 | Memory: 8 GB RAM | Graphics: NVIDIA GeForce GT 1030 | Storage: 100 GB space',
    systemReqRec: 'OS: Windows 10/11 64-bit | Processor: Intel Core i7 | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1060 6GB | Storage: 150 GB space',
    categories: ['RPG', 'Anime', 'Open World', 'Multiplayer'],
    affiliateLinks: [
      { id: 'aff-4-epic', platform: 'EPIC', url: 'https://store.epicgames.com/p/genshin-impact' },
      { id: 'aff-4-playstore', platform: 'PLAYSTORE', url: 'https://play.google.com/store/apps/details?id=com.miHoYo.GenshinImpact' },
      { id: 'aff-4-appstore', platform: 'APPSTORE', url: 'https://apps.apple.com/us/app/genshin-impact/id1517783697' }
    ],
    reviews: [
      { id: 'rev-5', username: 'paimon_emergency', rating: 5, comment: 'Incredible music, beautiful graphics, and it is free!' }
    ]
  },
  {
    id: 'game-5',
    title: 'Hades II',
    slug: 'hades-ii',
    description: 'Battle beyond the Underworld using dark sorcery to confront the Titan of Time in this spellbinding rogue-like dungeon crawler from the creators of Bastion, Transistor, and the original Hades.',
    coverImage: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop',
    bannerImage: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1200&auto=format&fit=crop',
    trailerUrl: 'https://www.youtube.com/embed/l-kQ7N4sUyg',
    rating: 4.9,
    releaseYear: 2024,
    isFeatured: true,
    isFree: false,
    views: 11000,
    downloadsCount: 7500,
    systemReqMin: 'OS: Windows 10 64-bit | Processor: Dual Core 2.4 GHz | Memory: 8 GB RAM | Graphics: 2GB VRAM | Storage: 10 GB space',
    systemReqRec: 'OS: Windows 11 64-bit | Processor: Quad Core 3.0 GHz | Memory: 16 GB RAM | Graphics: NVIDIA GeForce GTX 1060 | Storage: 10 GB SSD space',
    categories: ['Action', 'RPG', 'Indie'],
    affiliateLinks: [
      { id: 'aff-5-steam', platform: 'STEAM', url: 'https://store.steampowered.com/app/1145350/Hades_II/' },
      { id: 'aff-5-epic', platform: 'EPIC', url: 'https://store.epicgames.com/p/hades-ii' }
    ],
    reviews: [
      { id: 'rev-6', username: 'zagreus_fan', rating: 5, comment: 'Even better than the first game. Melinoë is amazing!' }
    ]
  }
];

export const mockCategories: Category[] = [
  { id: 'cat-1', name: 'Action', slug: 'action' },
  { id: 'cat-2', name: 'RPG', slug: 'rpg' },
  { id: 'cat-3', name: 'FPS', slug: 'fps' },
  { id: 'cat-4', name: 'Horror', slug: 'horror' },
  { id: 'cat-5', name: 'Racing', slug: 'racing' },
  { id: 'cat-6', name: 'Multiplayer', slug: 'multiplayer' },
  { id: 'cat-7', name: 'Anime', slug: 'anime' },
  { id: 'cat-8', name: 'Survival', slug: 'survival' },
  { id: 'cat-9', name: 'Indie', slug: 'indie' },
  { id: 'cat-10', name: 'Open World', slug: 'open-world' },
  { id: 'cat-11', name: 'Sports', slug: 'sports' },
  { id: 'cat-12', name: 'Strategy', slug: 'strategy' }
];

export const mockBlogs: Blog[] = [
  {
    id: 'blog-1',
    title: 'Cyberpunk 2077: Will There Be Another Expansion After Phantom Liberty?',
    slug: 'cyberpunk-2077-future-expansions',
    summary: 'We dive deep into CD Projekt Red\'s future schedule, analyzing their transfer to Unreal Engine 5 and what it means for the Cyberpunk sequel.',
    content: 'CD Projekt Red has officially confirmed that Phantom Liberty is the first and only major expansion for Cyberpunk 2077. This decision isn\'t due to poor sales—in fact, the expansion has been a massive commercial hit. Instead, it is a technical transition. The developer is phasing out their proprietary REDengine in favor of Epic Games\' Unreal Engine 5 to construct their upcoming games, including "Project Orion", the Cyberpunk franchise sequel, and a brand new Witcher saga. While this spells the end for V\'s journey in Night City for now, the future of the universe looks exceptionally radiant with next-gen engine power...',
    bannerImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    authorName: 'Alex Mercer',
    views: 450,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'blog-2',
    title: 'Elden Ring DLC Guide: 5 Essential Tips to Survive the Land of Shadow',
    slug: 'elden-ring-dlc-survival-guide',
    summary: 'Struggling with the extreme difficulty in Shadow of the Erdtree? Here is the absolute best progression path and gear checklist you need.',
    content: 'Shadow of the Erdtree is notoriously difficult, pushing even veteran level 150+ players to their limits. However, the game equips you with several specialized mechanisms to overcome the challenge. First and foremost, you must prioritize Scadutree Fragments. These unique collectibles increase your damage dealt and reduce damage taken, scaling exclusively inside the Land of Shadow. Secondly, do not ignore Revered Spirit Ashes, which buff your summon spirits and spectral steed. Lastly, adapt your build—bosses are highly susceptible to bleed, frost, and specific defensive barrier talismans...',
    bannerImage: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=800&auto=format&fit=crop',
    authorName: 'Sarah Kerrigan',
    views: 1280,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const mockAds: Ad[] = [
  {
    id: 'ad-1',
    name: 'LANDING_HERO_NATIVE',
    adType: 'NATIVE',
    scriptCode: '<div class="glass-card rgb-border p-4 text-center text-xs text-gray-400">🔥 Sponsored: Upgrade to Razer Gold and get 10% bonus coins. <a href="https://razer.com" target="_blank" class="text-cyan-400 underline">Claim Now</a></div>',
    isActive: true,
    impressions: 4890,
    clicks: 420
  },
  {
    id: 'ad-2',
    name: 'SIDEBAR_BANNER',
    adType: 'BANNER',
    scriptCode: '<div class="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg p-6 border border-cyan-500/20 text-center"><p class="text-xs text-cyan-400 tracking-widest font-bold">SPONSORED PLACEMENT</p><h4 class="text-lg font-extrabold text-white mt-1">Play Raid: Shadow Legends Free!</h4><p class="text-xs text-gray-300 mt-2">Claim epic starter champions worth $50 instantly.</p><a href="https://plarium.com" target="_blank" class="inline-block mt-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xs rounded hover:shadow-cyan-500/30 shadow-md">DOWNLOAD NOW</a></div>',
    isActive: true,
    impressions: 12050,
    clicks: 780
  },
  {
    id: 'ad-3',
    name: 'POPUP_PROMO',
    adType: 'POPUP',
    scriptCode: '<div class="p-6 text-center"><span class="text-xs text-purple-400 uppercase font-bold">LIMITED TIME DEAL</span><h3 class="text-xl font-black mt-2 text-white">Save 20% on NordVPN</h3><p class="text-xs text-gray-400 mt-1">Defend your gaming connection against DDoS attacks and lag.</p><a href="https://nordvpn.com" class="inline-block mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-full">Secure Connection</a></div>',
    isActive: false,
    impressions: 340,
    clicks: 12
  }
];
