"use client";

import Link from "next/link";
import { RefreshCcw } from "lucide-react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
      <div className="text-6xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">কিছু একটা ভুল হয়েছে</h2>
      <p className="text-gray-500 mb-6 max-w-md">পাতাটি লোড করতে একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।</p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-bold hover:bg-red-700 transition-colors"
        >
          <RefreshCcw size={16} /> আবার চেষ্টা করুন
        </button>
        <Link href="/" className="inline-flex items-center gap-2 border border-gray-300 px-5 py-2.5 rounded-lg font-bold text-gray-700 hover:bg-gray-50 transition-colors">
          হোমপেজে ফিরুন
        </Link>
      </div>
    </div>
  );
}
