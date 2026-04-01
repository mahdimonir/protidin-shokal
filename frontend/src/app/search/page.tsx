"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Search as SearchIcon, SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import { Suspense, useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";

function SearchResults() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "all";
  const initialSort = searchParams.get("sort") || "newest";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOrder, setSortOrder] = useState(initialSort);

  const debouncedQuery = useDebounce(searchQuery, 300);

  // Sync state to URL without causing loops
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let changed = false;

    if (debouncedQuery && params.get("q") !== debouncedQuery) {
      params.set("q", debouncedQuery);
      changed = true;
    } else if (!debouncedQuery && params.has("q")) {
      params.delete("q");
      changed = true;
    }

    if (selectedCategory !== "all" && params.get("category") !== selectedCategory) {
      params.set("category", selectedCategory);
      changed = true;
    } else if (selectedCategory === "all" && params.has("category")) {
      params.delete("category");
      changed = true;
    }

    if (sortOrder !== "newest" && params.get("sort") !== sortOrder) {
      params.set("sort", sortOrder);
      changed = true;
    } else if (sortOrder === "newest" && params.has("sort")) {
      params.delete("sort");
      changed = true;
    }

    if (changed) {
      const newUrl = `${pathname}?${params.toString()}`;
      router.replace(newUrl, { scroll: false });
    }
  }, [debouncedQuery, selectedCategory, sortOrder, pathname, router]);

  // Derived state: Filtered Articles
  let filteredArticles = articles.filter((a) => {
    const matchesQuery = !debouncedQuery || 
      a.title.toLowerCase().includes(debouncedQuery.toLowerCase()) || 
      a.summary.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      (a.tags || []).some(t => t.toLowerCase().includes(debouncedQuery.toLowerCase()));
      
    let matchesCategory = true;
    if (selectedCategory !== "all") {
       const catObj = categories.find(c => c.slug === selectedCategory);
       matchesCategory = catObj ? a.categoryId === catObj.id : true;
    }

    return matchesQuery && matchesCategory;
  });

  // Derived state: Sorted Articles
  if (sortOrder === "newest") {
    filteredArticles = filteredArticles.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
  } else if (sortOrder === "oldest") {
    filteredArticles = filteredArticles.sort((a, b) => new Date(a.publishDate).getTime() - new Date(b.publishDate).getTime());
  } else if (sortOrder === "popular") {
    filteredArticles = filteredArticles.sort((a, b) => (b.views || 0) - (a.views || 0));
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="news-container py-6 lg:py-8">
        <Breadcrumbs items={[{ label: "অনুসন্ধান" }]} />

        {/* Big Search Input Area */}
        <div className="mb-10 mt-6 lg:mt-8">
          <div className="relative max-w-4xl">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="কী খুঁজতে চান?..."
              className="w-full text-2xl md:text-4xl font-black font-serif text-gray-900 border-b-4 border-gray-100 pb-4 focus:outline-none focus:border-primary placeholder-gray-300 transition-colors pr-12 bg-transparent"
            />
            {searchQuery ? (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-0 top-1 md:top-2 text-gray-300 hover:text-primary transition-colors"
                aria-label="মুছে দিন"
              >
                <X size={32} />
              </button>
            ) : (
              <SearchIcon size={32} className="absolute right-0 top-1 md:top-2 text-gray-200" />
            )}
          </div>
        </div>

        {/* Filters and Meta Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 mb-8 border-y border-gray-100">
          <p className="text-sm font-bold text-gray-500">
            মোট <span className="text-black">{filteredArticles.length}টি</span> ফলাফল পাওয়া গেছে
          </p>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <div className="relative group">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none pl-11 pr-10 py-2.5 bg-gray-50 rounded-lg text-sm font-bold border border-transparent hover:border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer text-gray-700"
              >
                <option value="all">সব বিভাগ</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
              <SlidersHorizontal size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-primary transition-colors" />
            </div>

            {/* Sort Order */}
            <div className="relative group">
              <select 
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="appearance-none pl-11 pr-10 py-2.5 bg-gray-50 rounded-lg text-sm font-bold border border-transparent hover:border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer text-gray-700"
              >
                <option value="newest">সবচেয়ে নতুন</option>
                <option value="oldest">সবচেয়ে পুরনো</option>
                <option value="popular">সর্বাধিক পঠিত</option>
              </select>
              <ArrowUpDown size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-primary transition-colors" />
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} variant="standard" />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200 mb-12">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <SearchIcon size={32} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-black font-serif text-gray-900 mb-3">কোনো ফলাফল পাওয়া যায়নি</h2>
            <p className="text-gray-500 max-w-sm mx-auto mb-8 leading-relaxed">
              "{debouncedQuery}" এর জন্য কোনো খবর পাওয়া যায়নি। বানানটি সঠিক কিনা তা যাচাই করুন অথবা অন্য কোনো শব্দ দিয়ে চেষ্টা করুন।
            </p>
            <button 
               onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-red-700 transition-colors shadow-sm"
            >
              সব খবর দেখুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white">
        <div className="news-container py-12 animate-pulse flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full mb-4"></div>
            <div className="h-4 w-48 bg-gray-100 rounded"></div>
        </div>
      </div>
    }>
      <SearchResults />
    </Suspense>
  );
}
