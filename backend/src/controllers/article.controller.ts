import { Request, Response } from 'express';
import prisma from '../utils/prisma';

// Get all articles with pagination
export const getArticles = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, category, isPublished } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {};
    if (category) where.category = { slug: String(category) };
    if (isPublished !== undefined) where.isPublished = isPublished === 'true';

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        skip,
        take: Number(limit),
        include: {
          author: true,
          category: true,
          tags: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.article.count({ where }),
    ]);

    res.json({
      success: true,
      data: articles,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single article by slug
export const getArticleBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const article = await prisma.article.findUnique({
      where: { slug: String(slug) },
      include: {
        author: true,
        category: true,
        tags: true,
        comments: {
          where: { isApproved: true },
          include: { user: { select: { name: true, profileImage: true } } },
        },
      },
    });

    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    // Increment views
    await prisma.article.update({
      where: { id: article.id },
      data: { views: { increment: 1 } },
    });

    res.json({ success: true, data: article });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create article
export const createArticle = async (req: Request, res: Response) => {
  try {
    const { 
      title, bnTitle, slug, summary, bnSummary, content, bnContent, 
      featuredImage, authorId, categoryId, isPublished, isBreaking, isFeatured 
    } = req.body;

    const article = await prisma.article.create({
      data: {
        title, bnTitle, slug, summary, bnSummary, content, bnContent,
        featuredImage, isPublished, isBreaking, isFeatured,
        author: { connect: { id: authorId } },
        category: { connect: { id: categoryId } },
        publishedAt: isPublished ? new Date() : null,
      },
    });

    res.status(201).json({ success: true, data: article });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update article
export const updateArticle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (updateData.isPublished && !updateData.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const article = await prisma.article.update({
      where: { id: String(id) },
      data: updateData,
    });

    res.json({ success: true, data: article });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete article
export const deleteArticle = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.article.delete({ where: { id: String(id) } });
    res.json({ success: true, message: 'Article deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
