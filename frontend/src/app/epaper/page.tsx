"use client";

import { Newspaper } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export default function EpaperPage() {
  return (
    <div className="bg-white min-h-[80vh] py-8 transition-colors duration-300">
      <div className="news-container">
        <Breadcrumbs items={[{ label: "ই-পেপার" }]} />
        
        <div className="flex items-center gap-3 mb-12">
          <Newspaper className="text-primary" size={32} />
          <h1 className="text-4xl font-serif font-black text-black">ই-পেপার</h1>
        </div>

        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
           <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 shadow-sm">
             <Newspaper size={32} />
           </div>
           <h2 className="text-xl font-bold text-gray-800 mb-2">প্রতিদিন সকাল ই-পেপার</h2>
           <p className="text-gray-500 mb-6">ডিজিটাল সংস্করণের উন্নয়ন কাজ চলছে। আগামীতে আমাদের ই-পেপার পাওয়া যাবে এই ঠিকানায়।</p>
           <Link href="/" className="inline-block px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
             মূল খবর পড়ুন
           </Link>
        </div>
      </div>
    </div>
  );
}
