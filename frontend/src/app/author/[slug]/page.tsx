import { articles } from "@/data/articles";
import { authors } from "@/data/authors";
import { categories } from "@/data/categories";
import Link from "next/link";
import { toRelativeTimeBn } from "@/lib/bengali-numbers";

interface AuthorPageProps {
  params: { slug: string };
}

export default function AuthorPage({ params }: AuthorPageProps) {
  const authorSlug = params.slug;
  const authorArticles = articles.filter((a) => {
    const authorObj = authors.find(au => au.id === a.authorId);
    return authorObj?.name?.toLowerCase().replace(/\s+/g, "-") === authorSlug;
  });
  const author = authors.find(au => au.id === authorArticles[0]?.authorId);

  const displayName = author?.name || decodeURIComponent(authorSlug).replace(/-/g, " ");

  return (
    <div className="news-container py-8">
      {/* Author Header */}
      <div className="flex items-center gap-5 mb-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-black text-primary flex-shrink-0">
          {displayName.charAt(0)}
        </div>
        <div>
          <h1 className="text-2xl font-black text-[#111]">{displayName}</h1>
          <p className="text-sm text-gray-500 mt-1">প্রতিদিন সকাল সংবাদদাতা</p>
          <p className="text-xs text-gray-400 mt-1">{authorArticles.length} টি সংবাদ প্রকাশিত হয়েছে</p>
        </div>
      </div>

      {authorArticles.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">এই লেখকের কোনো সংবাদ পাওয়া যায়নি</p>
          <Link href="/" className="mt-4 inline-block text-primary font-bold hover:underline">হোমপেজে ফিরুন</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {authorArticles.map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`} className="group border border-gray-100 rounded-lg overflow-hidden hover:shadow-md hover:border-primary/30 transition-all">
              <img src={article.coverImage} alt={article.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider">{categories.find(c => c.id === article.categoryId)?.name}</span>
                <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors mt-1 line-clamp-2">{article.title}</h3>
                <p className="text-xs text-gray-400 mt-2">{toRelativeTimeBn(article.publishDate)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
