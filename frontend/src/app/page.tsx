import { articles as allArticles } from "@/data/articles";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { AdPlaceholder } from "@/components/shared/AdPlaceholder";
import { VideoIsland } from "@/components/home/VideoIsland";
import { RegionalFilter } from "@/components/home/RegionalFilter";
import { MostRead } from "@/components/home/MostRead";
import { CategorySection } from "@/components/home/CategorySection";
import { OpinionSection } from "@/components/shared/OpinionSection";
import { MediaSection } from "@/components/shared/MediaSection";
import { Article } from "@/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Map categoryId to slug for article filtering
const byCategoryId = (id: string, limit = 10) =>
  allArticles.filter(a => a.categoryId === id).slice(0, limit);

// Add `category` and `publishedAt` shim since data uses older fields 
const normalizeArticles = (arts: any[]): Article[] => arts.map(a => ({
  ...a,
  publishedAt: a.publishDate ?? a.publishedAt ?? new Date().toISOString(),
  viewCount: a.views ?? a.viewCount ?? 0,
  excerpt: a.summary ?? a.excerpt ?? "",
  category: a.category ?? {
    id: a.categoryId,
    name: categorySlugsById[a.categoryId] ?? "সংবাদ",
    slug: slugsById[a.categoryId] ?? "news"
  },
}));

const categorySlugsById: Record<string, string> = {
  "1": "রাজনীতি", "2": "অর্থনীতি", "3": "আন্তর্জাতিক",
  "4": "খেলা", "5": "বিনোদন", "6": "জাতীয়",
};

const slugsById: Record<string, string> = {
  "1": "rajniti", "2": "banijya", "3": "bishwo",
  "4": "khela", "5": "binodon", "6": "bangladesh",
};

export default function Home() {
  // Normalized article sets
  const featuredArticle = normalizeArticles(allArticles.filter(a => a.isFeatured))[0] || normalizeArticles(allArticles)[0];
  const breakingArticles = normalizeArticles(allArticles.filter(a => a.isBreaking)).slice(0, 6);
  const trendingArticles = normalizeArticles([...allArticles].sort((a, b) => (b.views ?? 0) - (a.views ?? 0))).slice(0, 6);

  const politics    = normalizeArticles(byCategoryId("1", 6));
  const economy     = normalizeArticles(byCategoryId("2", 6));
  const intl        = normalizeArticles(byCategoryId("3", 6));
  const sports      = normalizeArticles(byCategoryId("4", 6));
  const ent         = normalizeArticles(byCategoryId("5", 6));
  const national    = normalizeArticles(byCategoryId("6", 6));

  return (
    <div className="bg-white">

      {/* ─── HERO SECTION ─── */}
      <div className="news-container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-start">

          {/* Left: Live / Breaking News (3 cols) */}
          <div className="lg:col-span-3 space-y-4 lg:pr-5 lg:border-r border-gray-100">
            <div className="flex items-center gap-2 text-primary font-black text-sm mb-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              সরাসরি সংবাদ
            </div>
            <div className="space-y-0 divide-y divide-gray-100">
              {breakingArticles.map(a => (
                <Link key={a.id} href={`/news/${a.slug}`}
                  className="group block py-3">
                  <p className="text-sm font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">{a.title}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Center: Main Hero (6 cols) */}
          <div className="lg:col-span-6">
            {featuredArticle && (
              <Link href={`/news/${featuredArticle.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-4">
                  <img src={featuredArticle.coverImage} alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {featuredArticle.isLive && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-primary text-white text-xs font-black px-2.5 py-1 rounded">
                      <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-white" /></span>
                      লাইভ
                    </div>
                  )}
                </div>
                <span className="inline-block text-xs font-black text-primary mb-2">
                  {categorySlugsById[featuredArticle.categoryId] || "সংবাদ"}
                </span>
                <h1 className="text-xl md:text-2xl font-black leading-snug group-hover:text-primary transition-colors text-[#111]">
                  {featuredArticle.title}
                </h1>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">{featuredArticle.summary}</p>
              </Link>
            )}
          </div>

          {/* Right: Trending + Ad (3 cols) */}
          <div className="lg:col-span-3 space-y-3 lg:pl-5 lg:border-l border-gray-100">
            <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">সর্বাধিক পঠিত</div>
            <div className="space-y-0 divide-y divide-gray-100">
              {trendingArticles.map((a, idx) => (
                <Link key={a.id} href={`/news/${a.slug}`}
                  className="flex gap-2.5 py-3 group">
                  <span className="text-xl font-black text-gray-100 leading-none w-6 flex-shrink-0">{idx + 1}</span>
                  <p className="text-sm font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">{a.title}</p>
                </Link>
              ))}
            </div>
            <AdPlaceholder variant="square" className="mt-4 h-[200px]" />
          </div>
        </div>

        {/* ─── BILLBOARD AD 2 ─── */}
        <div className="my-8 border-y border-gray-100">
          <AdPlaceholder variant="billboard" className="border-none" />
        </div>

        {/* ─── CATEGORY SECTIONS GRID 1 ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 mb-10">
          <CategorySection title="রাজনীতি"   slug="rajniti"    articles={politics} accentColor="#c62828" />
          <CategorySection title="বাণিজ্য"   slug="banijya"    articles={economy}  accentColor="#6a1b9a" />
          <CategorySection title="আন্তর্জাতিক" slug="bishwo"  articles={intl}     accentColor="#1565c0" />
        </div>
      </div>

      {/* ─── VIDEO ISLAND (Full-bleed dark section) ─── */}
      <VideoIsland />

      <div className="news-container">

        {/* ─── MOST READ + SPORTS ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 py-8 border-b border-gray-100 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-6 bg-primary rounded-full" />
              <h2 className="text-base font-black">সর্বাধিক পঠিত</h2>
            </div>
            <MostRead />
          </div>
          <div className="lg:pl-8 lg:border-l border-gray-100">
            <CategorySection title="খেলা" slug="khela" articles={sports} accentColor="#e65100" />
          </div>
        </div>

        {/* ─── REGIONAL FILTER ─── */}
        <RegionalFilter />

        {/* ─── BILLBOARD AD 3 ─── */}
        <div className="my-6 border-y border-gray-100">
          <AdPlaceholder variant="billboard" className="border-none" />
        </div>

        {/* ─── CATEGORY SECTIONS GRID 2 ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 mb-10">
          <CategorySection title="বিনোদন"   slug="binodon"    articles={ent}      accentColor="#880e4f" />
          <CategorySection title="জাতীয়"    slug="bangladesh" articles={national} accentColor="#2e7d32" />
          <div>
            <OpinionSection articles={politics.slice(0, 4)} />
          </div>
        </div>

        {/* ─── PHOTO GALLERY ─── */}
        <MediaSection articles={intl.slice(0, 5)} type="photo" title="ছবির সংবাদ" />

        {/* ─── BILLBOARD AD 4 (final) ─── */}
        <div className="my-6 border-y border-gray-100">
          <AdPlaceholder variant="billboard" className="border-none" />
        </div>

      </div>
    </div>
  );
}
