import { Request, Response } from 'express';
import prisma from '../utils/prisma';

// Get all authors
export const getAuthors = async (req: Request, res: Response) => {
  try {
    const authors = await prisma.author.findMany({
      orderBy: { name: 'asc' },
    });
    res.json({ success: true, data: authors });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create author
export const createAuthor = async (req: Request, res: Response) => {
  try {
    const { name, bnName, bio, bnBio, image, designation } = req.body;
    const author = await prisma.author.create({
      data: { name, bnName, bio, bnBio, image, designation },
    });
    res.status(201).json({ success: true, data: author });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update author
export const updateAuthor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const author = await prisma.author.update({
      where: { id: String(id) },
      data: req.body,
    });
    res.json({ success: true, data: author });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete author
export const deleteAuthor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.author.delete({ where: { id: String(id) } });
    res.json({ success: true, message: 'Author deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
