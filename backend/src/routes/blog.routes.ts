import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateJWT, requireRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Pre-seeded gaming news items
export let mockBlogs = [
  {
    id: 'blog-1',
    title: 'Cyberpunk 2077: Will There Be Another Expansion After Phantom Liberty?',
    slug: 'cyberpunk-2077-future-expansions',
    summary: 'We dive deep into CD Projekt Red\'s future schedule, analyzing their transfer to Unreal Engine 5 and what it means for the Cyberpunk sequel.',
    content: 'CD Projekt Red has officially confirmed that Phantom Liberty is the first and only major expansion for Cyberpunk 2077. This decision isn\'t due to poor sales—in fact, the expansion has been a massive commercial hit. Instead, it is a technical transition. The developer is phasing out their proprietary REDengine in favor of Epic Games\' Unreal Engine 5 to construct their upcoming games, including "Project Orion", the Cyberpunk franchise sequel, and a brand new Witcher saga. While this spells the end for V\'s journey in Night City for now, the future of the universe looks exceptionally radiant with next-gen engine power...',
    bannerImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    authorName: 'Alex Mercer',
    views: 450,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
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
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

// GET ALL BLOGS
router.get('/', async (req: Request, res: Response) => {
  try {
    const dbBlogs = await prisma.blog.findMany({
      include: { author: { select: { username: true } } },
      orderBy: { createdAt: 'desc' }
    });

    if (dbBlogs.length > 0) {
      const list = dbBlogs.map(b => ({
        id: b.id,
        title: b.title,
        slug: b.slug,
        summary: b.summary,
        content: b.content,
        bannerImage: b.bannerImage,
        authorName: b.author.username,
        views: b.views,
        createdAt: b.createdAt
      }));
      return res.status(200).json(list);
    }
  } catch (error) {}

  return res.status(200).json(mockBlogs);
});

// GET SINGLE BLOG DETAILS
router.get('/:slug', async (req: Request, res: Response) => {
  const { slug } = req.params;

  try {
    const dbBlog = await prisma.blog.findUnique({
      where: { slug },
      include: { author: { select: { username: true } } }
    });

    if (dbBlog) {
      await prisma.blog.update({ where: { id: dbBlog.id }, data: { views: { increment: 1 } } }).catch(() => {});
      return res.status(200).json({
        ...dbBlog,
        authorName: dbBlog.author.username
      });
    }
  } catch (error) {}

  const blog = mockBlogs.find(b => b.slug === slug);
  if (!blog) return res.status(404).json({ message: 'Article not found.' });

  blog.views += 1;
  return res.status(200).json(blog);
});

// CREATE ARTICLE (Admin & Editor only)
router.post('/', authenticateJWT, requireRole(['ADMIN', 'MODERATOR']), async (req: Request, res: Response) => {
  const { title, summary, content, bannerImage } = req.body;

  if (!title || !content || !summary || !bannerImage) {
    return res.status(400).json({ message: 'All inputs (title, summary, content, bannerImage) are required.' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  try {
    const newBlog = await prisma.blog.create({
      data: {
        title,
        slug,
        summary,
        content,
        bannerImage,
        authorId: req.user!.userId
      }
    });

    return res.status(201).json(newBlog);
  } catch (error) {
    // Sandbox mock write
    const newMockBlog = {
      id: `blog-${Date.now()}`,
      title,
      slug,
      summary,
      content,
      bannerImage,
      authorName: req.user?.username || 'Admin',
      views: 0,
      createdAt: new Date()
    };
    mockBlogs.unshift(newMockBlog);

    return res.status(201).json(newMockBlog);
  }
});

export default router;
