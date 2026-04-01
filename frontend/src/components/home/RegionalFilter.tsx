"use client";

import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { articles } from "@/data/articles";
import Link from "next/link";
import { toRelativeTimeBn } from "@/lib/bengali-numbers";

const divisions = [
  { name: "ঢাকা", districts: ["ঢাকা", "গাজীপুর", "নারায়ণগঞ্জ", "মুন্সিগঞ্জ", "মানিকগঞ্জ", "কিশোরগঞ্জ"] },
  { name: "চট্টগ্রাম", districts: ["চট্টগ্রাম", "ফেনী", "নোয়াখালী", "লক্ষ্মীপুর", "কক্সবাজার"] },
  { name: "রাজশাহী", districts: ["রাজশাহী", "নাটোর", "পাবনা", "সিরাজগঞ্জ", "বগুড়া"] },
  { name: "খুলনা", districts: ["খুলনা", "সাতক্ষীরা", "যশোর", "কুষ্টিয়া", "বাগেরহাট"] },
  { name: "বরিশাল", districts: ["বরিশাল", "পিরোজপুর", "ঝালকাঠি", "পটুয়াখালী"] },
  { name: "সিলেট", districts: ["সিলেট", "মৌলভীবাজার", "হবিগঞ্জ", "সুনামগঞ্জ"] },
  { name: "ময়মনসিংহ", districts: ["ময়মনসিংহ", "নেত্রকোণা", "শেরপুর", "জামালপুর"] },
  { name: "রংপুর", districts: ["রংপুর", "দিনাজপুর", "কুড়িগ্রাম", "গাইবান্ধা"] },
];

export const RegionalFilter = () => {
  const [selectedDivision, setSelectedDivision] = useState(divisions[0]);
  const [isDivisionOpen, setIsDivisionOpen] = useState(false);

  // Get local articles filtered by region keyword (mock filter by searching title)
  const regionalArticles = articles
    .filter(a => a.title.includes(selectedDivision.name) || a.summary?.includes(selectedDivision.name))
    .concat(articles.filter(a => a.categoryId === "6"))
    .slice(0, 6);

  return (
    <section className="py-8">
      <div className="news-container">
        {/* Header with location filter */}
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-primary rounded-full" />
            <h2 className="text-base font-black text-gray-900">আমার এলাকার খবর</h2>
          </div>

          {/* Division Selector */}
          <div className="relative">
            <button
              onClick={() => setIsDivisionOpen(!isDivisionOpen)}
              className="flex items-center gap-2 text-sm font-bold text-gray-700 border border-gray-200 rounded-full px-4 py-1.5 hover:border-primary hover:text-primary transition-colors"
            >
              <MapPin size={14} className="text-primary" />
              {selectedDivision.name}
              <ChevronDown size={14} className={`transition-transform ${isDivisionOpen ? "rotate-180" : ""}`} />
            </button>

            {isDivisionOpen && (
              <div className="absolute right-0 top-10 z-30 bg-white border border-gray-200 rounded-xl shadow-xl w-64 p-2">
                {divisions.map(div => (
                  <button
                    key={div.name}
                    onClick={() => { setSelectedDivision(div); setIsDivisionOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                      selectedDivision.name === div.name
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {div.name}
                    <span className="text-xs font-normal text-gray-400 ml-2">({div.districts.slice(0,3).join(", ")}...)</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* District quick-select chips */}
        <div className="flex gap-2 flex-wrap mb-5">
          {selectedDivision.districts.map(district => (
            <button
              key={district}
              className="text-xs font-bold px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-primary hover:text-primary transition-colors"
            >
              {district}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {regionalArticles.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {regionalArticles.map(article => (
              <Link key={article.id} href={`/news/${article.slug}`} className="group">
                <div className="aspect-[4/3] overflow-hidden rounded-lg mb-2">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </p>
                <p className="text-[10px] text-gray-400 mt-1">{toRelativeTimeBn(article.publishDate)}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-400 text-sm">{selectedDivision.name} বিভাগের কোনো সংবাদ এখন পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </section>
  );
};
