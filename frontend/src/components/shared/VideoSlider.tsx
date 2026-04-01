'use client';

import React, { useState } from 'react';
import { Play } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  youtubeId: string;
  thumbnail: string;
}

const videos: Video[] = [
  { id: '1', title: 'গাজায় মানবিক সহায়তা পৌছে দিচ্ছে জাতিসংঘ', youtubeId: 'dQw4w9WgXcQ', thumbnail: 'https://picsum.photos/seed/393/800/450' },
  { id: '2', title: 'নতুন বাজেটে যা থাকছে সাধারণ মানুষের জন্য', youtubeId: 'dQw4w9WgXcQ', thumbnail: 'https://picsum.photos/seed/509/800/450' },
  { id: '3', title: 'সাকিব আল হাসান-এর নতুন রেকর্ড', youtubeId: 'dQw4w9WgXcQ', thumbnail: 'https://picsum.photos/seed/429/800/450' },
  { id: '4', title: 'মহাকাশ গবেষণায় নতুন মাত্রা', youtubeId: 'dQw4w9WgXcQ', thumbnail: 'https://picsum.photos/seed/52/800/450' },
];

export const VideoSlider = () => {
  const [activeVideo, setActiveVideo] = useState(videos[0]);

  return (
    <section className="bg-black py-16 text-white rounded-3xl my-12 overflow-hidden shadow-2xl">
      <div className="news-container">
        <div className="flex items-center gap-3 mb-10 border-b border-gray-800 pb-4">
          <Play className="fill-primary text-primary" size={24} />
          <h2 className="text-3xl font-black font-serif italic">ভিডিও গ্যালারি</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Video Player */}
          <div className="lg:col-span-3 aspect-video bg-gray-900 rounded-2xl overflow-hidden relative group">
             <iframe
               width="100%"
               height="100%"
               src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=0`}
               title={activeVideo.title}
               frameBorder="0"
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
               allowFullScreen
             ></iframe>
             <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black to-transparent pointer-events-none">
                <h3 className="text-2xl font-bold font-serif">{activeVideo.title}</h3>
             </div>
          </div>

          {/* Video List */}
          <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto max-h-[460px] pr-2 custom-scrollbar">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => setActiveVideo(video)}
                className={`flex gap-3 text-left p-2 rounded-xl transition-all ${activeVideo.id === video.id ? 'bg-primary/20 ring-1 ring-primary' : 'hover:bg-gray-800/50'}`}
              >
                <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={16} fill="white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold leading-tight line-clamp-2">{video.title}</h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
