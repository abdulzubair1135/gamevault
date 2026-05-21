import { Router, Request, Response } from 'express';
import { PrismaClient, AdType } from '@prisma/client';
import { authenticateJWT, requireRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Pre-seeded ad slots memory store
export let mockAds = [
  {
    id: 'ad-1',
    name: 'LANDING_HERO_NATIVE',
    adType: AdType.NATIVE,
    scriptCode: '<div class="glass-card rgb-border p-4 text-center text-xs text-gray-400">🔥 Sponsored: Upgrade to Razer Gold and get 10% bonus coins. <a href="https://razer.com" target="_blank" class="text-cyan-400 underline">Claim Now</a></div>',
    isActive: true,
    impressions: 4890,
    clicks: 420
  },
  {
    id: 'ad-2',
    name: 'SIDEBAR_BANNER',
    adType: AdType.BANNER,
    scriptCode: '<div class="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg p-6 border border-cyan-500/20 text-center"><p class="text-xs text-cyan-400 tracking-widest font-bold">SPONSORED PLACEMENT</p><h4 class="text-lg font-extrabold text-white mt-1">Play Raid: Shadow Legends Free!</h4><p class="text-xs text-gray-300 mt-2">Claim epic starter champions worth $50 instantly.</p><a href="https://plarium.com" target="_blank" class="inline-block mt-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xs rounded hover:shadow-cyan-500/30 shadow-md">DOWNLOAD NOW</a></div>',
    isActive: true,
    impressions: 12050,
    clicks: 780
  },
  {
    id: 'ad-3',
    name: 'POPUP_PROMO',
    adType: AdType.POPUP,
    scriptCode: '<div class="p-6 text-center"><span class="text-xs text-purple-400 uppercase font-bold">LIMITED TIME DEAL</span><h3 class="text-xl font-black mt-2 text-white">Save 20% on NordVPN</h3><p class="text-xs text-gray-400 mt-1">Defend your gaming connection against DDoS attacks and lag.</p><a href="https://nordvpn.com" class="inline-block mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-full">Secure Connection</a></div>',
    isActive: false,
    impressions: 340,
    clicks: 12
  }
];

// GET ACTIVE AD PLACEMENTS
router.get('/active', async (req: Request, res: Response) => {
  try {
    const dbPlacements = await prisma.adPlacement.findMany({ where: { isActive: true } });
    if (dbPlacements.length > 0) return res.status(200).json(dbPlacements);
  } catch (error) {}

  // Sandbox active fallback
  const active = mockAds.filter(a => a.isActive);
  return res.status(200).json(active);
});

// GET ALL PLACEMENTS (Admin only, but open for fallback testing)
router.get('/', async (req: Request, res: Response) => {
  try {
    const dbPlacements = await prisma.adPlacement.findMany();
    if (dbPlacements.length > 0) return res.status(200).json(dbPlacements);
  } catch (error) {}

  return res.status(200).json(mockAds);
});

// UPDATE OR CREATE PLACEMENT (Admin only check)
router.post('/', authenticateJWT, requireRole(['ADMIN', 'MODERATOR']), async (req: Request, res: Response) => {
  const { id, name, adType, scriptCode, isActive } = req.body;

  if (!name || !adType || !scriptCode) {
    return res.status(400).json({ message: 'name, adType, and scriptCode are required.' });
  }

  try {
    let ad;
    if (id) {
      ad = await prisma.adPlacement.update({
        where: { id },
        data: { name, adType, scriptCode, isActive }
      });
    } else {
      ad = await prisma.adPlacement.create({
        data: { name, adType, scriptCode, isActive }
      });
    }
    return res.status(200).json({ message: 'Placement saved successfully', ad });
  } catch (error) {
    // Sandbox write operations
    if (id) {
      const idx = mockAds.findIndex(a => a.id === id);
      if (idx !== -1) {
        mockAds[idx] = { ...mockAds[idx], name, adType, scriptCode, isActive };
        return res.status(200).json({ message: 'Placement saved in Sandbox', ad: mockAds[idx] });
      }
    }

    const newAd = {
      id: `ad-${Date.now()}`,
      name,
      adType,
      scriptCode,
      isActive: isActive !== undefined ? isActive : true,
      impressions: 0,
      clicks: 0
    };
    mockAds.push(newAd);
    return res.status(201).json({ message: 'New placement created in Sandbox', ad: newAd });
  }
});

export default router;
