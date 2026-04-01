export interface Author {
  id: string;
  name: string;
  image?: string;
  bio?: string;
  slug?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  color?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  authorId: string;
  categoryId: string;
  publishDate: string;
  views: number;
  isBreaking?: boolean;
  isTrending?: boolean;
  isLive?: boolean;
  isFeatured?: boolean;
  tags?: string[];
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  thumbnail: string;
  duration: string;
  publishedAt: string;
  category?: string;
}
