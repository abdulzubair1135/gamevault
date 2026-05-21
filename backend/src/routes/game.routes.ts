import { Router, Request, Response } from 'express';
import { PrismaClient, PlatformType } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// In-Memory Top-Tier Mock Games Dataset for resilient presentation
export const mockGames: any[] = [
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
      { id: 'aff-1-steam', platform: PlatformType.STEAM, url: 'https://store.steampowered.com/app/1091500/Cyberpunk_2077/' },
      { id: 'aff-1-epic', platform: PlatformType.EPIC, url: 'https://store.epicgames.com/p/cyberpunk-2077' },
      { id: 'aff-1-gog', platform: PlatformType.AMAZON, url: 'https://www.amazon.com/dp/B07T8HPN29' }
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
      { id: 'aff-2-steam', platform: PlatformType.STEAM, url: 'https://store.steampowered.com/app/1245620/ELDEN_RING/' },
      { id: 'aff-2-xbox', platform: PlatformType.XBOX, url: 'https://www.xbox.com/en-US/games/store/elden-ring' },
      { id: 'aff-2-ps', platform: PlatformType.PLAYSTATION, url: 'https://www.playstation.com/en-us/games/elden-ring/' }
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
      { id: 'aff-3-epic', platform: PlatformType.EPIC, url: 'https://store.epicgames.com/p/valorant' },
      { id: 'aff-3-pc', platform: PlatformType.AMAZON, url: 'https://playvalorant.com' }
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
      { id: 'aff-4-epic', platform: PlatformType.EPIC, url: 'https://store.epicgames.com/p/genshin-impact' },
      { id: 'aff-4-playstore', platform: PlatformType.PLAYSTORE, url: 'https://play.google.com/store/apps/details?id=com.miHoYo.GenshinImpact' },
      { id: 'aff-4-appstore', platform: PlatformType.APPSTORE, url: 'https://apps.apple.com/us/app/genshin-impact/id1517783697' }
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
    trailerUrl: 'https://www.youtube.com/embed/gS2D35tHh88',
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
      { id: 'aff-5-steam', platform: PlatformType.STEAM, url: 'https://store.steampowered.com/app/1145350/Hades_II/' },
      { id: 'aff-5-epic', platform: PlatformType.EPIC, url: 'https://store.epicgames.com/p/hades-ii' }
    ],
    reviews: [
      { id: 'rev-6', username: 'zagreus_fan', rating: 5, comment: 'Even better than the first game. Melinoë is amazing!' }
    ]
  }
];

// MOCK CATEGORIES
export const mockCategories = [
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

// LIST GAMES WITH SEARCH/FILTERS
router.get('/', async (req: Request, res: Response) => {
  const { search, category, platform, isFree, rating, sortBy } = req.query;

  try {
    // Optional Database Querying
    const dbGames = await prisma.game.findMany({
      include: {
        categories: { include: { category: true } },
        affiliateLinks: true
      }
    });

    if (dbGames.length > 0) {
      // Map database structure and perform in-memory filtering for robustness
      let list = dbGames.map(g => ({
        id: g.id,
        title: g.title,
        slug: g.slug,
        description: g.description,
        coverImage: g.coverImage,
        bannerImage: g.bannerImage,
        rating: g.rating,
        releaseYear: g.releaseYear,
        isFeatured: g.isFeatured,
        isFree: g.isFree,
        views: g.views,
        downloadsCount: g.downloadsCount,
        categories: g.categories.map(c => c.category.name),
        affiliateLinks: g.affiliateLinks
      }));

      // Apply Filters
      if (search) {
        const s = String(search).toLowerCase();
        list = list.filter(g => g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s));
      }
      if (category) {
        const cat = String(category).toLowerCase();
        list = list.filter(g => g.categories.some(c => c.toLowerCase() === cat));
      }
      if (platform) {
        const plat = String(platform).toUpperCase();
        list = list.filter(g => g.affiliateLinks.some(l => l.platform === plat));
      }
      if (isFree === 'true') {
        list = list.filter(g => g.isFree);
      }
      if (rating) {
        list = list.filter(g => g.rating >= parseFloat(String(rating)));
      }

      if (sortBy === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
      } else if (sortBy === 'views') {
        list.sort((a, b) => b.views - a.views);
      } else {
        list.sort((a, b) => b.releaseYear - a.releaseYear);
      }

      return res.status(200).json(list);
    }
  } catch (err) {}

  // Fallback to In-Memory Mock database
  let list = [...mockGames];

  if (search) {
    const s = String(search).toLowerCase();
    list = list.filter(g => g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s));
  }
  if (category) {
    const cat = String(category).toLowerCase();
    list = list.filter(g => g.categories.some(c => c.toLowerCase() === cat));
  }
  if (platform) {
    const plat = String(platform).toUpperCase();
    list = list.filter(g => g.affiliateLinks.some(l => l.platform === plat));
  }
  if (isFree === 'true') {
    list = list.filter(g => g.isFree);
  }
  if (rating) {
    list = list.filter(g => g.rating >= parseFloat(String(rating)));
  }

  if (sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'views') {
    list.sort((a, b) => b.views - a.views);
  } else {
    list.sort((a, b) => b.releaseYear - a.releaseYear);
  }

  return res.status(200).json(list);
});

// GET CATEGORIES LIST
router.get('/categories', (req: Request, res: Response) => {
  return res.status(200).json(mockCategories);
});

// GET DETAILS
router.get('/:slug', async (req: Request, res: Response) => {
  const { slug } = req.params;

  try {
    const dbGame = await prisma.game.findUnique({
      where: { slug },
      include: {
        categories: { include: { category: true } },
        affiliateLinks: true,
        reviews: true
      }
    });

    if (dbGame) {
      // Increment views count
      await prisma.game.update({ where: { id: dbGame.id }, data: { views: { increment: 1 } } }).catch(() => {});

      return res.status(200).json({
        ...dbGame,
        categories: dbGame.categories.map(c => c.category.name)
      });
    }
  } catch (err) {}

  // Sandbox fallback
  const mockGame = mockGames.find(g => g.slug === slug);
  if (!mockGame) {
    return res.status(404).json({ message: 'Game not found in repository.' });
  }

  // Increment mock views count
  mockGame.views += 1;
  return res.status(200).json(mockGame);
});

// POST REVIEWS
router.post('/:id/reviews', async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username, rating, comment } = req.body;

  if (!username || !rating || !comment) {
    return res.status(400).json({ message: 'username, rating, and comment are required.' });
  }

  try {
    const newReview = await prisma.review.create({
      data: { gameId: id, username, rating: parseFloat(rating), comment }
    });

    return res.status(201).json(newReview);
  } catch (error) {
    const gameIdx = mockGames.findIndex(g => g.id === id);
    if (gameIdx === -1) {
      return res.status(404).json({ message: 'Game not found' });
    }

    const mockReview = {
      id: `rev-mock-${Date.now()}`,
      username,
      rating: parseFloat(rating),
      comment,
      createdAt: new Date()
    };
    mockGames[gameIdx].reviews.push(mockReview);

    return res.status(201).json(mockReview);
  }
});

export default router;
