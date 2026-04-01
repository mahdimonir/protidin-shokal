'use client';

import Link from "next/link";
import Image from "next/image";
import { Article } from "@/types";
import { motion } from "framer-motion";

interface OpinionSectionProps {
  articles: Article[];
}

const authors = [
  { id: '1', name: 'কামাল আহমেদ', role: 'সাংবাদিক ও বিশ্লেষক', avatar: 'https://picsum.photos/seed/478/800/450' },
  { id: '2', name: 'আসিফ নজরুল', role: 'আইন ও রাজনীতি বিশ্লেষক', avatar: 'https://picsum.photos/seed/643/800/450' },
  { id: '3', name: 'ফারুক ওয়াসিফ', role: 'লেখক ও সাংবাদিক', avatar: 'https://picsum.photos/seed/913/800/450' }
];

export const OpinionSection = ({ articles }: OpinionSectionProps) => {
  if (!articles || articles.length === 0) return null;

  return (
    <div className="flex flex-col">
      {/* Header, matching CategorySection style but with opinion color */}
      <div className="flex items-center justify-between pb-2 mb-5" style={{ borderBottom: `3px solid #37474f` }}>
        <h2 className="text-xl font-black font-serif text-[#111]">মতামত</h2>
        <Link href="/category/opinion" className="text-gray-400 hover:text-[#37474f] transition-colors" aria-label="মতামত দেখুন">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>
      
      <div className="flex flex-col divide-y divide-gray-100">
        {articles.slice(0, 4).map((article, idx) => (
          <Link 
            key={article.id}
            href={`/news/${article.slug}`}
            className="flex flex-col gap-2 py-4 group first:pt-0"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-100 flex-shrink-0">
                <Image 
                  src={authors[idx % authors.length].avatar}
                  alt={authors[idx % authors.length].name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-xs text-[#37474f]">{authors[idx % authors.length].name}</h4>
                <p className="text-[10px] text-gray-400">{authors[idx % authors.length].role}</p>
              </div>
            </div>
            <h3 className="text-sm font-bold font-serif leading-snug group-hover:text-[#37474f] transition-colors">
              {article.title}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
};
