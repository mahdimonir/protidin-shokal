'use client';

import React from 'react';
import Link from 'next/link';

interface AdPlaceholderProps {
  variant: 'billboard' | 'square' | 'sticky-bottom' | 'sticky-top';
  className?: string;
}

export const AdPlaceholder = ({ variant, className = "" }: AdPlaceholderProps) => {
  const [isAdVisible, setIsAdVisible] = React.useState(true);

  const styles = {
    billboard: "w-full min-h-[90px] md:h-[100px] bg-white flex items-center justify-center text-slate-300 text-xs border-y border-gray-100 overflow-hidden relative group",
    square: "w-full aspect-square bg-gray-50 flex items-center justify-center text-gray-400 text-xs border border-gray-100 rounded-lg overflow-hidden relative group",
    'sticky-bottom': "fixed bottom-0 left-0 w-full z-[100] flex flex-col justify-end pointer-events-none",
    'sticky-top': "sticky top-0 w-full h-[50px] bg-gray-100 flex items-center justify-center text-gray-400 text-[10px] z-50",
  };

  if (variant === 'sticky-bottom') {
    if (!isAdVisible) return null;

    return (
      <div className={`${styles[variant]} ${className}`}>
        <div className="w-full bg-white border-t border-gray-200 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] relative animate-in slide-in-from-bottom duration-500 pointer-events-auto">
          <button 
            onClick={() => setIsAdVisible(false)}
            className="absolute -top-10 right-4 bg-black/50 text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-black transition-colors z-[110]"
            aria-label="বিজ্ঞাপন বন্ধ করুন"
          >
            <span className="text-xl leading-none">×</span>
          </button>
          <div className="news-container h-24 flex items-center justify-center">
             <div className="text-center">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">বিজ্ঞাপন স্লট - ৫</span>
                <p className="font-bold text-gray-300 text-xl font-serif">Premium Advertisement Here</p>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles[variant]} ${className}`}>
       {/* Background Decoration to look like a real ad slot */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-between px-20">
        <div className="w-20 h-20 bg-primary rounded-full blur-3xl" />
        <div className="w-20 h-20 bg-blue-500 rounded-full blur-3xl" />
      </div>
      
      <div className="flex flex-col items-center gap-1 z-10">
        <span className="uppercase tracking-[0.3em] opacity-30 text-[9px] font-black">Advertisement</span>
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-slate-200" />
          <span className="font-serif italic text-slate-400 text-lg">Billboard Ad Slot 970 x 90</span>
          <div className="h-px w-8 bg-slate-200" />
        </div>
      </div>

      {/* Hover effect to show it's interactive */}
      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors cursor-pointer" />
    </div>
  );
};
