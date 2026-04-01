import { Request, Response } from 'express';
import prisma from '../utils/prisma';

// Get all tags
export const getTags = async (req: Request, res: Response) => {
  try {
    const tags = await prisma.tag.findMany({
      orderBy: { name: 'asc' },
    });
    res.json({ success: true, data: tags });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create tag
export const createTag = async (req: Request, res: Response) => {
  try {
    const { name, bnName } = req.body;
    const tag = await prisma.tag.create({
      data: { name, bnName },
    });
    res.status(201).json({ success: true, data: tag });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete tag
export const deleteTag = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.tag.delete({ where: { id: String(id) } });
    res.json({ success: true, message: 'Tag deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
