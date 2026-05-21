import { PrismaClient, PlatformType, Role, UserStatus, AdType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding script...');

  // 1. Clear database
  await prisma.auditLog.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.clickTracking.deleteMany({});
  await prisma.affiliateLink.deleteMany({});
  await prisma.gameCategory.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.earning.deleteMany({});
  await prisma.adPlacement.deleteMany({});
  await prisma.blog.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.game.deleteMany({});

  // 2. Create Users
  const passwordHash = await bcrypt.hash('admin123', 10);
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@gamevault.com',
      username: 'gamevault_admin',
      passwordHash,
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
      twoFactorEnabled: true,
      twoFactorSecret: 'GVSUPER2FASECRETKEY77'
    }
  });

  const normalUser = await prisma.user.create({
    data: {
      email: 'gamer@gmail.com',
      username: 'epic_gamer_99',
      passwordHash: await bcrypt.hash('gamer123', 10),
      role: Role.USER,
      status: UserStatus.ACTIVE
    }
  });

  console.log('✅ Users successfully seeded');

  // 3. Create Categories
  const categories = [
    { name: 'Action', slug: 'action' },
    { name: 'RPG', slug: 'rpg' },
    { name: 'FPS', slug: 'fps' },
    { name: 'Horror', slug: 'horror' },
    { name: 'Racing', slug: 'racing' },
    { name: 'Multiplayer', slug: 'multiplayer' },
    { name: 'Anime', slug: 'anime' },
    { name: 'Survival', slug: 'survival' },
    { name: 'Indie', slug: 'indie' },
    { name: 'Open World', slug: 'open-world' },
    { name: 'Sports', slug: 'sports' },
    { name: 'Strategy', slug: 'strategy' }
  ];

  const catRecords: Record<string, any> = {};
  for (const cat of categories) {
    const c = await prisma.category.create({ data: cat });
    catRecords[cat.name] = c;
  }
  console.log('✅ Categories successfully seeded');

  // 4. Seed Games list (20 items as requested!)
  const gamesData = [
    { title: 'Cyberpunk 2077: Phantom Liberty', slug: 'cyberpunk-2077-phantom-liberty', rating: 4.8, year: 2023, isFree: false, featured: true, categories: ['RPG', 'Action', 'Open World', 'FPS'] },
    { title: 'Elden Ring: Shadow of the Erdtree', slug: 'elden-ring-shadow-of-the-erdtree', rating: 4.9, year: 2024, isFree: false, featured: true, categories: ['RPG', 'Action', 'Open World'] },
    { title: 'VALORANT', slug: 'valorant', rating: 4.4, year: 2020, isFree: true, featured: false, categories: ['FPS', 'Multiplayer', 'Action', 'Strategy'] },
    { title: 'Genshin Impact', slug: 'genshin-impact', rating: 4.5, year: 2020, isFree: true, featured: false, categories: ['RPG', 'Anime', 'Open World', 'Multiplayer'] },
    { title: 'Hades II', slug: 'hades-ii', rating: 4.9, year: 2024, isFree: false, featured: true, categories: ['Action', 'RPG', 'Indie'] },
    { title: 'Red Dead Redemption 2', slug: 'red-dead-redemption-2', rating: 4.9, year: 2018, isFree: false, featured: false, categories: ['Action', 'Open World', 'RPG'] },
    { title: 'Grand Theft Auto V', slug: 'gta-v', rating: 4.8, year: 2013, isFree: false, featured: false, categories: ['Action', 'Open World', 'Multiplayer'] },
    { title: 'Minecraft', slug: 'minecraft', rating: 4.7, year: 2011, isFree: false, featured: false, categories: ['Survival', 'Indie', 'Open World', 'Multiplayer'] },
    { title: 'Counter-Strike 2', slug: 'counter-strike-2', rating: 4.3, year: 2023, isFree: true, featured: false, categories: ['FPS', 'Multiplayer', 'Action'] },
    { title: 'Resident Evil 4 Remake', slug: 'resident-evil-4', rating: 4.8, year: 2023, isFree: false, featured: false, categories: ['Horror', 'Action'] },
    { title: 'Forza Horizon 5', slug: 'forza-horizon-5', rating: 4.6, year: 2021, isFree: false, featured: false, categories: ['Racing', 'Sports', 'Open World'] },
    { title: 'League of Legends', slug: 'league-of-legends', rating: 4.2, year: 2009, isFree: true, featured: false, categories: ['Strategy', 'Multiplayer'] },
    { title: 'Apex Legends', slug: 'apex-legends', rating: 4.3, year: 2019, isFree: true, featured: false, categories: ['FPS', 'Action', 'Multiplayer'] },
    { title: 'Alan Wake 2', slug: 'alan-wake-2', rating: 4.7, year: 2023, isFree: false, featured: true, categories: ['Horror', 'Action', 'Indie'] },
    { title: 'Dota 2', slug: 'dota-2', rating: 4.1, year: 2013, isFree: true, featured: false, categories: ['Strategy', 'Multiplayer'] },
    { title: 'Cyberpunk 2077', slug: 'cyberpunk-2077', rating: 4.5, year: 2020, isFree: false, featured: false, categories: ['RPG', 'Action', 'Open World'] },
    { title: 'Call of Duty: Warzone', slug: 'cod-warzone', rating: 4.0, year: 2020, isFree: true, featured: false, categories: ['FPS', 'Multiplayer', 'Action'] },
    { title: 'EA SPORTS FC 24', slug: 'ea-fc-24', rating: 3.9, year: 2023, isFree: false, featured: false, categories: ['Sports', 'Multiplayer'] },
    { title: 'Hollow Knight', slug: 'hollow-knight', rating: 4.8, year: 2017, isFree: false, featured: false, categories: ['Indie', 'Action', 'RPG'] },
    { title: 'Sons of the Forest', slug: 'sons-of-the-forest', rating: 4.5, year: 2024, isFree: false, featured: false, categories: ['Survival', 'Horror', 'Multiplayer'] }
  ];

  for (const game of gamesData) {
    const createdGame = await prisma.game.create({
      data: {
        title: game.title,
        slug: game.slug,
        description: `${game.title} is an award-winning high-tier title widely loved by players globally. Exquisite aesthetics, fluid gameplay mechanics, and active content updates. Discover optimal download setups and affiliate link details here.`,
        coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
        bannerImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop',
        rating: game.rating,
        releaseYear: game.year,
        isFeatured: game.featured,
        isFree: game.isFree,
        views: Math.floor(Math.random() * 5000) + 100,
        downloadsCount: Math.floor(Math.random() * 2000) + 50,
        systemReqMin: 'OS: Windows 10 | CPU: Intel Core i5 | GPU: NVIDIA GTX 1060 | RAM: 8GB',
        systemReqRec: 'OS: Windows 11 | CPU: Intel Core i7 | GPU: NVIDIA RTX 3060 | RAM: 16GB'
      }
    });

    // Link categories
    for (const catName of game.categories) {
      const catRecord = catRecords[catName];
      if (catRecord) {
        await prisma.gameCategory.create({
          data: { gameId: createdGame.id, categoryId: catRecord.id }
        });
      }
    }

    // Add standard affiliate links
    await prisma.affiliateLink.create({
      data: {
        gameId: createdGame.id,
        platform: PlatformType.STEAM,
        url: `https://store.steampowered.com/search/?term=${encodeURIComponent(game.title)}`
      }
    });

    if (!game.isFree) {
      await prisma.affiliateLink.create({
        data: {
          gameId: createdGame.id,
          platform: PlatformType.EPIC,
          url: `https://store.epicgames.com/en-US/browse?q=${encodeURIComponent(game.title)}`
        }
      });
    } else {
      await prisma.affiliateLink.create({
        data: {
          gameId: createdGame.id,
          platform: PlatformType.PLAYSTORE,
          url: `https://play.google.com/store/search?q=${encodeURIComponent(game.title)}`
        }
      });
    }
  }
  console.log('✅ Games (20 entries) & store affiliate redirects successfully seeded');

  // 5. Seed Placements
  await prisma.adPlacement.createMany({
    data: [
      { name: 'LANDING_HERO', adType: AdType.NATIVE, scriptCode: '🔥 Sponsored Ad: Razer Blades discounts', isActive: true },
      { name: 'SIDEBAR', adType: AdType.BANNER, scriptCode: '🛡️ VPN Special Promo code', isActive: true }
    ]
  });
  console.log('✅ Ad placements successfully seeded');

  // 6. Seed Blogs
  await prisma.blog.create({
    data: {
      title: 'Elden Ring DLC Guide: 5 Essential Tips to Survive the Land of Shadow',
      slug: 'elden-ring-dlc-survival-guide',
      summary: 'Struggling with the extreme difficulty in Shadow of the Erdtree? Here is the absolute best progression path and gear checklist.',
      content: 'Shadow of the Erdtree is notoriously difficult, pushing even veteran players to their limits. First and foremost, you must prioritize Scadutree Fragments. These increase your damage dealt and reduce damage taken...',
      bannerImage: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=800&auto=format&fit=crop',
      authorId: adminUser.id
    }
  });
  console.log('✅ Blogs successfully seeded');

  console.log('🎉 Seeding successfully completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
