import Link from "next/link";
import Image from "next/image";
import { Article } from "@/types";
import { formatRelativeTime } from "@/utils/date";

interface ArticleCardProps {
  article: Article;
  variant?: "hero" | "standard" | "compact" | "text-only" | "media-left";
}

export const ArticleCard = ({ article, variant = "standard" }: ArticleCardProps) => {
  const formattedDate = formatRelativeTime(article.publishDate);

  if (variant === "hero") {
    return (
      <Link href={`/news/${article.slug}`} className="group block relative overflow-hidden rounded-xl shadow-lg">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 p-6 text-white w-full">
          <span className="bg-primary text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block shadow-sm">
            ফিচার্ড
          </span>
          <h2 className="text-2xl lg:text-3xl font-serif font-extrabold leading-tight group-hover:underline">
            {article.title}
          </h2>
          <p className="mt-2 text-gray-200 text-sm line-clamp-2 max-w-2xl">{article.summary}</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
            <span>{formattedDate}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/news/${article.slug}`} className="group flex gap-4 border-b border-gray-100 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0 transition-colors duration-300">
        <div className="flex-1">
          <h3 className="text-sm font-bold font-serif leading-snug text-black group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          <span className="text-[10px] text-gray-400 mt-1 block">{formattedDate}</span>
        </div>
        <div className="relative w-20 h-20 flex-shrink-0">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover rounded-md"
          />
        </div>
      </Link>
    );
  }

  if (variant === "text-only") {
    return (
      <Link href={`/news/${article.slug}`} className="group block border-b border-gray-100 py-3 last:border-0 transition-colors duration-300">
        <h3 className="text-sm font-bold font-serif leading-snug text-black group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <span className="text-[10px] text-gray-400 mt-1 block">{formattedDate}</span>
      </Link>
    );
  }

  if (variant === "media-left") {
    return (
      <Link href={`/news/${article.slug}`} className="group flex gap-4 items-center transition-all duration-300">
        <div className="relative w-24 h-16 flex-shrink-0 overflow-hidden rounded-md">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold font-serif leading-tight text-black group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
          <span className="text-[10px] text-gray-400 mt-1 block">{formattedDate}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/news/${article.slug}`} className="group block transition-all">
      <div className="relative aspect-video w-full mb-3 overflow-hidden rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div>
        <h3 className="text-lg font-bold font-serif leading-tight text-black group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="mt-2 text-gray-500 text-sm line-clamp-2">{article.summary}</p>
        <div className="mt-3 text-xs text-gray-400">{formattedDate}</div>
      </div>
    </Link>
  );
};
