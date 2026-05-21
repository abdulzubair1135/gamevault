import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Memory Log of clicks for robust offline dashboard presentation
export let mockClicks: any[] = [];

// TRACK CLICK & REDIRECT
router.post('/track', async (req: Request, res: Response) => {
  const { affiliateLinkId, gameId, userId, utmSource, utmMedium, utmCampaign } = req.body;

  if (!affiliateLinkId || !gameId) {
    return res.status(400).json({ message: 'affiliateLinkId and gameId are required.' });
  }

  const clickId = `click-${Math.random().toString(36).substring(2, 15)}-${Date.now()}`;
  const ipAddress = req.ip || req.socket.remoteAddress || '127.0.0.1';
  const userAgent = req.headers['user-agent'] || 'Unknown Device';
  const referrer = req.headers['referer'] || 'Direct';

  // Parse basic device type
  let device = 'Desktop';
  if (/mobile/i.test(userAgent)) device = 'Mobile';
  else if (/tablet/i.test(userAgent)) device = 'Tablet';

  // Basic IP Geolocation mock helper (normally uses geoip-lite or similar service)
  const countries = ['USA', 'Canada', 'United Kingdom', 'Germany', 'Japan', 'Brazil', 'Australia'];
  const country = countries[Math.floor(Math.random() * countries.length)];

  let targetUrl = 'https://store.steampowered.com';

  try {
    // Increment total clicks on the affiliate link
    await prisma.affiliateLink.update({
      where: { id: affiliateLinkId },
      data: { clicksCount: { increment: 1 } }
    }).catch(() => {});

    // Try finding the actual target URL
    const dbLink = await prisma.affiliateLink.findUnique({
      where: { id: affiliateLinkId }
    });
    if (dbLink) targetUrl = dbLink.url;

    // Log the click
    const dbClick = await prisma.clickTracking.create({
      data: {
        affiliateLinkId,
        gameId,
        userId: userId || null,
        clickId,
        ipAddress,
        device,
        country,
        referrer,
        utmSource: utmSource || 'direct',
        utmMedium: utmMedium || 'organic',
        utmCampaign: utmCampaign || 'none'
      }
    });

    // Also record a mock earning in case of simulation
    // Let's simulate a 5% commission rate (e.g. 5% chance of making an install commission of $1.50)
    const isSale = Math.random() < 0.15; // 15% conversion rate for simulation
    if (isSale) {
      const commission = parseFloat((Math.random() * 5 + 0.50).toFixed(2));
      await prisma.earning.create({
        data: {
          amount: commission,
          source: 'AFFILIATE',
          referenceId: dbClick.id,
          status: 'PENDING',
          notes: `Affiliate commission generated via ${utmSource || 'organic'} click`
        }
      }).catch(() => {});
    }

    return res.status(200).json({ clickId, redirectUrl: targetUrl });
  } catch (error) {
    // Sandbox Mock logging
    const mockClick = {
      id: `clk-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      affiliateLinkId,
      gameId,
      userId: userId || null,
      clickId,
      ipAddress,
      device,
      country,
      referrer,
      utmSource: utmSource || 'direct',
      utmMedium: utmMedium || 'organic',
      utmCampaign: utmCampaign || 'none',
      createdAt: new Date()
    };
    mockClicks.push(mockClick);

    // Also record a mock commission in memory for presentation
    const isSale = Math.random() < 0.15;
    if (isSale) {
      const commission = parseFloat((Math.random() * 5 + 0.50).toFixed(2));
      const mockEarning = {
        id: `ern-${Date.now()}`,
        amount: commission,
        source: 'AFFILIATE',
        referenceId: mockClick.id,
        status: 'PENDING',
        date: new Date(),
        notes: `Affiliate commission generated via ${utmSource || 'organic'} click`
      };
      // We will export earnings array or write inside earnings database fallback
      import('./earning.routes').then(m => {
        m.mockEarnings.push(mockEarning);
      }).catch(() => {});
    }

    return res.status(200).json({
      message: 'Click recorded in Sandbox',
      clickId,
      redirectUrl: 'https://store.steampowered.com' // Fallback target
    });
  }
});

export default router;
