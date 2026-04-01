import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import Link from "next/link";
import { toRelativeTimeBn } from "@/lib/bengali-numbers";
import { AdPlaceholder } from "@/components/shared/AdPlaceholder";

interface TagPageProps {
  params: { tag: string };
}

export default function TagPage({ params }: TagPageProps) {
  const tagSlug = decodeURIComponent(params.tag);
  const tagArticles = articles.filter(
    (a) => a.tags && a.tags.some((t) => t.toLowerCase() === tagSlug.toLowerCase() || t.replace(/\s+/g, "-").toLowerCase() === tagSlug)
  );

  const displayTag = tagSlug.replace(/-/g, " ");

  return (
    <div className="news-container py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-7 bg-primary rounded-full" />
        <h1 className="text-2xl font-black text-[#111]">
          ট্যাগ: <span className="text-primary">{displayTag}</span>
        </h1>
        <span className="text-sm text-gray-400">({tagArticles.length} টি সংবাদ)</span>
      </div>

      {tagArticles.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">এই ট্যাগে কোনো সংবাদ পাওয়া যায়নি</p>
          <Link href="/" className="mt-4 inline-block text-primary font-bold hover:underline">
            হোমপেজে ফিরুন
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <div className="space-y-4">
            {tagArticles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="flex gap-4 p-4 border border-gray-100 rounded-lg hover:border-primary/30 hover:shadow-sm transition-all group"
              >
                <img src={article.coverImage} alt={article.title} className="w-28 h-20 object-cover rounded flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-2 mb-2">{article.title}</p>
                  <p className="text-sm text-gray-500 line-clamp-2">{article.summary}</p>
                  <p className="text-xs text-gray-400 mt-2">{toRelativeTimeBn(article.publishDate)}</p>
                </div>
              </Link>
            ))}
          </div>
          <aside><AdPlaceholder variant="square" /></aside>
        </div>
      )}
    </div>
  );
}
