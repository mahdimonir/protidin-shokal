"use client";

import { Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export default function PhotoPage() {
  return (
    <div className="bg-white min-h-[80vh] py-8 transition-colors duration-300">
      <div className="news-container">
        <Breadcrumbs items={[{ label: "ফটো গ্যালারি" }]} />
        
        <div className="flex items-center gap-3 mb-12">
          <ImageIcon className="text-primary" size={32} />
          <h1 className="text-4xl font-serif font-black text-black">ফটো গ্যালারি</h1>
        </div>

        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
           <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 shadow-sm">
             <ImageIcon size={32} />
           </div>
           <h2 className="text-xl font-bold text-gray-800 mb-2">শীঘ্রই আসছে</h2>
           <p className="text-gray-500 mb-6">আমাদের এক্সক্লুসিভ ফটো গ্যালারি প্রস্তুত হচ্ছে।</p>
           <Link href="/" className="inline-block px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
             প্রচ্ছদে ফিরে যান
           </Link>
        </div>
      </div>
    </div>
  );
}
