import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import Link from "next/link";
import { Clock } from "lucide-react";
import { toRelativeTimeBn } from "@/lib/bengali-numbers";
import { AdPlaceholder } from "@/components/shared/AdPlaceholder";

export default function LatestPage() {
  const latestArticles = [...articles]
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, 50);

  return (
    <div className="news-container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        {/* Main Feed */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <h1 className="text-2xl font-black text-[#111]">সর্বশেষ সংবাদ</h1>
          </div>

          <div className="space-y-0 divide-y divide-gray-100">
            {latestArticles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="flex gap-4 py-4 hover:bg-gray-50 -mx-4 px-4 transition-colors group"
              >
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-24 h-16 object-cover flex-shrink-0 rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-2 mb-1">
                    {article.title}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-gray-400">
                    <span className="text-primary font-bold">{categories.find(c => c.id === article.categoryId)?.name}</span>
                    <span>·</span>
                    <Clock size={10} />
                    <span>{toRelativeTimeBn(article.publishDate)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <AdPlaceholder variant="square" />
        </aside>
      </div>
    </div>
  );
}
