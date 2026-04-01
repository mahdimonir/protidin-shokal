import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Article } from "@/types";
import { toRelativeTimeBn } from "@/lib/bengali-numbers";

interface CategorySectionProps {
  title: string;
  slug: string;
  articles: Article[];
  accentColor?: string;
}

export const CategorySection = ({ title, slug, articles, accentColor = "#e5001a" }: CategorySectionProps) => {
  if (!articles || articles.length === 0) return null;
  const [lead, ...rest] = articles;

  return (
    <div className="flex flex-col">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 mb-5" style={{ borderBottom: `3px solid ${accentColor}` }}>
        <h2 className="text-xl font-black font-serif text-[#111]">{title}</h2>
        <Link
          href={`/category/${slug}`}
          className="text-gray-400 hover:text-primary transition-colors"
          aria-label={`${title} বিভাগ দেখুন`}
        >
          <ArrowRight size={20} />
        </Link>
      </div>

      {/* Lead Article */}
      <Link href={`/news/${lead.slug}`} className="group mb-4">
        <div className="aspect-[16/10] overflow-hidden rounded-lg mb-3">
          <img
            src={lead.coverImage}
            alt={lead.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="font-black text-base leading-snug group-hover:text-primary transition-colors line-clamp-3">
          {lead.title}
        </h3>
        {lead.summary && (
          <p className="text-sm text-gray-500 mt-1.5 line-clamp-2">{lead.summary}</p>
        )}
      </Link>

      {/* Secondary Articles */}
      <div className="flex flex-col divide-y divide-gray-100">
        {rest.slice(0, 4).map(article => (
          <Link
            key={article.id}
            href={`/news/${article.slug}`}
            className="flex gap-3 py-3 group"
          >
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-20 h-14 object-cover rounded flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                {article.title}
              </p>
              <p className="text-[10px] text-gray-400 mt-1">{toRelativeTimeBn(article.publishDate)}</p>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href={`/category/${slug}`}
        className="mt-4 text-center text-xs font-bold text-gray-400 hover:text-primary transition-colors py-2 border-t border-gray-100"
      >
        {title}–এর আরও সংবাদ →
      </Link>
    </div>
  );
};
