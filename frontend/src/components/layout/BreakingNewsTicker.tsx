"use client";

import { articles } from "@/data/articles";
import { useEffect, useRef } from "react";
import Link from "next/link";

export const BreakingNewsTicker = () => {
  const breakingItems = articles.filter((a) => a.isBreaking).slice(0, 8);
  if (breakingItems.length === 0) return null;

  return (
    <div className="w-full bg-[#e5001a] text-white">
      <div className="news-container flex items-center h-9 overflow-hidden">
        {/* Label */}
        <div className="flex-shrink-0 flex items-center gap-2 pr-4 mr-4 border-r border-white/30 h-full">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <span className="text-[12px] font-black uppercase tracking-widest whitespace-nowrap">সর্বশেষ</span>
        </div>

        {/* Scrolling ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="flex animate-marquee gap-16 whitespace-nowrap">
            {[...breakingItems, ...breakingItems].map((item, i) => (
              <Link
                key={`${item.id}-${i}`}
                href={`/news/${item.slug}`}
                className="text-[12.5px] font-medium hover:underline flex-shrink-0"
              >
                ▸ {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
