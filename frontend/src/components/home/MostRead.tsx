"use client";

import { useState } from "react";
import Link from "next/link";
import { TrendingUp, MessageCircle, Smile } from "lucide-react";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { toBengaliNumerals, toRelativeTimeBn } from "@/lib/bengali-numbers";

type Tab = "পঠিত" | "আলোচিত" | "সুখবর";

export const MostRead = () => {
  const [activeTab, setActiveTab] = useState<Tab>("পঠিত");

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "পঠিত",   label: "পঠিত",   icon: <TrendingUp size={14} /> },
    { id: "আলোচিত", label: "আলোচিত", icon: <MessageCircle size={14} /> },
    { id: "সুখবর",  label: "সুখবর",  icon: <Smile size={14} /> },
  ];

  const sortedArticles = [...articles]
    .sort((a, b) => {
      if (activeTab === "পঠিত")   return (b.views ?? 0) - (a.views ?? 0);
      if (activeTab === "আলোচিত") return b.title.length - a.title.length; // Mock sort
      return a.title.length - b.title.length; // সুখবর mock
    })
    .slice(0, 8);

  return (
    <section className="py-0">
      {/* Tab Header */}
      <div className="flex items-center gap-0 border-b border-gray-200 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-5 py-2.5 text-sm font-black border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Article list with rank numbers */}
      <div className="space-y-0 divide-y divide-gray-100">
        {sortedArticles.map((article, idx) => (
          <Link
            key={article.id}
            href={`/news/${article.slug}`}
            className="flex items-start gap-3 py-3 group hover:bg-gray-50 -mx-2 px-2 rounded transition-colors"
          >
            <span className="text-2xl font-black text-gray-100 leading-none w-8 flex-shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                {article.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-primary font-bold">{categories.find(c => c.id === article.categoryId)?.name || 'সংবাদ'}</span>
                <span className="text-[10px] text-gray-300">·</span>
                <span className="text-[10px] text-gray-400">{toRelativeTimeBn(article.publishDate)}</span>
              </div>
            </div>
            {article.coverImage && (
              <img
                src={article.coverImage}
                alt=""
                className="w-14 h-10 object-cover rounded flex-shrink-0"
              />
            )}
          </Link>
        ))}
      </div>
    </section>
  );
};
