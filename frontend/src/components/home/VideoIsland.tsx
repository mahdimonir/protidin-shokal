"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, ChevronRight } from "lucide-react";
import { articles } from "@/data/articles";

const videos = [
  {
    id: "v1",
    title: "বাংলাদেশের আর্থিক সংকট: বিশেষজ্ঞদের মতামত",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/457/800/450",
    duration: "১৫:২৩",
  },
  {
    id: "v2",
    title: "ঢাকার যানজট: সমাধান কোথায়?",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/101/800/450",
    duration: "৯:৪৭",
  },
  {
    id: "v3",
    title: "বন্যার্তদের পাশে সেনাবাহিনী — মাঠ প্রতিবেদন",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/270/800/450",
    duration: "১২:০৫",
  },
  {
    id: "v4",
    title: "জাতীয় বাজেটের প্রতিক্রিয়া: ব্যবসায়ীরা কী ভাবছেন?",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/584/800/450",
    duration: "৭:৩৩",
  },
  {
    id: "v5",
    title: "টাইগারদের নতুন কোচ: বাংলাদেশ ক্রিকেটের ভবিষ্যৎ",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/562/800/450",
    duration: "২০:১১",
  },
];

export const VideoIsland = () => {
  const [activeVideo, setActiveVideo] = useState(videos[0]);

  return (
    <section className="bg-gray-50 text-gray-900 py-16 border-y border-gray-100">
      <div className="news-container">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-2">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-primary rounded-full" />
            <h2 className="text-xl font-black tracking-tight font-serif text-[#111]">ভিডিও</h2>
          </div>
          <Link href="/video" className="flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-primary transition-colors">
            সব ভিডিও <ChevronRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
          {/* Main Player */}
          <div className="relative">
            <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden group cursor-pointer border border-gray-200 shadow-sm">
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                  <Play size={28} fill="white" className="text-white ml-1" />
                </div>
              </div>
              {/* Duration badge */}
              <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                {activeVideo.duration}
              </div>
            </div>
            <h3 className="mt-3 text-base font-bold leading-snug">{activeVideo.title}</h3>
          </div>

          {/* Video List */}
          <div className="space-y-2">
            {videos.filter(v => v.id !== activeVideo.id).slice(0, 4).map(video => (
              <button
                key={video.id}
                onClick={() => setActiveVideo(video)}
                className="flex gap-4 w-full text-left group hover:bg-white p-2.5 rounded-xl transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm"
              >
                <div className="relative flex-shrink-0 w-28 h-16 rounded overflow-hidden shadow-sm">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                    <div className="w-8 h-8 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                      <Play size={14} fill="white" className="text-white ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] px-1 rounded shadow-sm">{video.duration}</div>
                </div>
                <p className="text-sm font-bold leading-snug text-gray-700 group-hover:text-primary transition-colors line-clamp-3">
                  {video.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
