"use client";

import { use } from "react";
import Link from "next/link";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { InfiniteScrollArticles } from "@/components/shared/InfiniteScrollArticles";
import { Filter, SortAsc, LayoutGrid, List } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = categories.find((c) => c.slug === slug);
  const categoryArticles = articles.filter((a) => a.categoryId === category?.id);

  if (!category) {
    return (
      <div className="news-container py-20 text-center">
        <h1 className="text-2xl font-bold">বিভাগটি পাওয়া যায়নি</h1>
        <Link href="/" className="text-primary hover:underline mt-4 inline-block">
          প্রচ্ছদে ফিরে যান
        </Link>
      </div>
    );
  }

  // First article as featured for the category
  const featuredArticle = categoryArticles[0];
  const otherArticles = categoryArticles.slice(1);

  return (
    <div className="bg-white transition-colors duration-300 min-h-screen">
      <div className="news-container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: category.name }]} />

        {/* Category Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-4xl lg:text-6xl font-serif font-black text-black mb-2">
              {category.name}
            </h1>
            <p className="text-sm text-gray-500 max-w-lg">
              {category.name} বিষয়ক সর্বশেষ খবর, প্রতিবেদন ও বিশ্লেষণ। সত্যের সাথে প্রতিদিন সকাল।
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex bg-gray-50 p-1 rounded-lg">
              <button className="p-2 rounded-md bg-white shadow-sm text-primary">
                <LayoutGrid size={18} />
              </button>
              <button className="p-2 rounded-md text-gray-400 hover:text-gray-600">
                <List size={18} />
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-transparent hover:border-gray-200 rounded-lg text-sm font-bold transition-all">
              <Filter size={16} />
              ফিল্টার
            </button>
          </div>
        </div>

        {categoryArticles.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content Area */}
            <div className="lg:col-span-8">
              {/* Featured Category Article */}
              {featuredArticle && (
                <div className="mb-12">
                  <ArticleCard article={featuredArticle} variant="hero" />
                </div>
              )}

              {/* Articles with Infinite Scroll */}
              <InfiniteScrollArticles 
                initialArticles={otherArticles} 
                allArticles={articles} 
              />
            </div>

            {/* Category Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24">
                {/* Trending in Category */}
                <div className="mb-12 bg-gray-50 rounded-3xl p-8 border border-gray-100">
                  <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                    <span className="w-2 h-6 bg-primary rounded-full" />
                    সেরা পঠিত ({category.name})
                  </h3>
                  <div className="space-y-6">
                    {categoryArticles.slice(0, 5).map((art, idx) => (
                      <Link key={art.id} href={`/news/${art.slug}`} className="group block flex gap-4">
                        <span className="text-2xl font-serif font-black text-gray-200 group-hover:text-primary transition-colors">
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm font-bold leading-snug group-hover:underline text-gray-800">
                          {art.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Local Ad Space Prototype */}
                <div className="relative aspect-[4/5] w-full bg-gray-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200 group overflow-hidden">
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-xs z-10">বিজ্ঞাপন</span>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent transition-opacity group-hover:opacity-100 opacity-0" />
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="py-20 text-center bg-gray-50 rounded-3xl">
            <p className="text-gray-500">এই বিভাগে বর্তমানে কোনো সংবাদ নেই।</p>
          </div>
        )}
      </div>
    </div>
  );
}
