'use client';

import { X, Search, User, Facebook, Instagram, Youtube, Globe, ChevronRight } from 'lucide-react';
import XIcon from '@/components/icons/XIcon';
import { Logo } from '@/components/shared/Logo';
import Link from 'next/link';
import { categories } from '@/data/categories';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu = ({ isOpen, onClose }: MegaMenuProps) => {
  if (!isOpen) return null;

  const menuSections = [
    { title: 'বাংলাদেশ', links: ['রাজধানী', 'জেলা', 'করোনাভাইরাস', 'পরিবেশ', 'অপরাধ'], slug: 'bangladesh' },
    { title: 'বিশ্ব', links: ['ভারত', 'পাকিস্তান', 'চীন', 'মধ্যপ্রাচ্য', 'এশিয়া', 'ইউরোপ', 'আফ্রিকা', 'লাতিন আমেরিকা'], slug: 'international' },
    { title: 'মতামত', links: ['সম্পাদকীয়', 'কলাম', 'সাক্ষাৎকার', 'অণ্য়', 'প্রতিক্রিয়া', 'চিঠি'], slug: 'opinion' },
    { title: 'বাণিজ্য', links: ['শেয়ারবাজার', 'ব্যাংক', 'শিল্প', 'অর্থনীতি', 'বিশ্ববাণিজ্য', 'বিশ্লেষণ', 'আপনার টাকা', 'উদ্যোক্তা', 'করপোরেট সংবাদ', 'বাজেট ২০২৪-২৫'], slug: 'economy' },
    { title: 'বিনোদন', links: ['টেলিভিশন', 'ওটিটি', 'ঢালিউড', 'টলিউড', 'বলিউড', 'হলিউড', 'বিশ্ব চলচ্চিত্র', 'গান', 'নাটক', 'আলাপন'], slug: 'entertainment' },
    { title: 'জীবনযাপন', links: ['ভ্রমণ', 'সম্পর্ক', 'সুস্বাস্থ্য', 'রাশি', 'ফ্যাশন', 'স্টাইল', 'রূপচর্চা', 'গৃহসজ্জা', 'রসনা', 'কেনাকাটা'], slug: 'lifestyle' },
    { title: 'চাকরি', links: ['খবর', 'নিয়োগ', 'পরামর্শ', 'সাক্ষাৎকার'], slug: 'jobs' },
    { title: 'খেলা', links: ['ক্রিকেট', 'ফুটবল', 'টেনিস', 'অন্যান্য খেলা', 'সাক্ষাৎকার', 'ফটো ফিচার', 'কুইজ', 'সাতরং', 'ভিডিও', 'আজকের খেলা'], slug: 'sports' },
    { title: 'প্রযুক্তি', links: ['গ্যাজেট', 'টিপস', 'বিজ্ঞান', 'অটোমোবাইল', 'সাইবার-জগৎ', 'ফ্রিল্যান্সিং', 'এআই', 'কুইজ'], slug: 'technology' },
  ];

  return (
    <div className="fixed inset-0 z-[2147483647] bg-white overflow-y-auto animate-in fade-in duration-300">
      <div className="news-container py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 border-b border-gray-100 pb-6">
          <Link href="/" onClick={onClose}>
            <Logo imageClassName="h-10 w-auto object-contain max-w-[200px]" />
          </Link>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={32} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-12 gap-y-8">
          {/* Main Links Area */}
          <div className="lg:col-span-3 pr-0 lg:pr-8 border-none lg:border-r border-gray-200">
            {/* Top Quick Links */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-8 border-b border-gray-100 pb-6 text-base font-bold text-gray-800">
              <Link href="/" onClick={onClose} className="hover:text-primary transition-colors">প্রচ্ছদ</Link>
              <Link href="/latest" onClick={onClose} className="hover:text-primary transition-colors">সর্বশেষ</Link>
              <Link href="/category/rajniti" onClick={onClose} className="hover:text-primary transition-colors">রাজনীতি</Link>
              <Link href="/photo" onClick={onClose} className="hover:text-primary transition-colors">ফটো</Link>
              <Link href="/video" onClick={onClose} className="hover:text-primary transition-colors">ভিডিও</Link>
              <Link href="/epaper" onClick={onClose} className="hover:text-primary transition-colors">ই-পেপার</Link>
            </div>

            {/* List Categories */}
            <div className="flex flex-col">
              {menuSections.map((section) => (
                <div key={section.title} className="flex flex-col md:flex-row md:items-center py-4 border-b border-gray-100 last:border-0 gap-4 md:gap-8">
                  {/* Category Title */}
                  <div className="w-full md:w-32 shrink-0 group cursor-pointer">
                    <Link href={`/category/${section.slug}`} onClick={onClose} className="text-lg font-bold text-gray-800 hover:text-primary transition-colors flex items-center justify-between group-hover:pl-1 duration-200">
                      {section.title} <ChevronRight size={18} className="text-primary transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  {/* Category Sub Links */}
                  <div className="flex flex-wrap flex-1 gap-x-5 gap-y-2">
                    {section.links.map((link) => (
                      <Link
                        key={link}
                        href={`/category/${section.slug}`}
                        onClick={onClose}
                        className="text-[13.5px] text-gray-600 hover:text-primary transition-colors whitespace-nowrap"
                      >
                        {link}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-10">
            {/* User & Search Row */}
            <div className="grid grid-cols-2 gap-3 relative z-50">
              {/* Login Dropdown Overlay */}
              <div className="relative group">
                <button className="w-full flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:border-primary hover:text-primary transition-colors">
                  <User size={18} /> লগইন
                </button>
                {/* Dropdown Panel */}
                <div className="absolute top-full left-0 mt-2 w-full min-w-[160px] bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 before:absolute before:-top-4 before:left-0 before:w-full before:h-4">
                  <div className="p-2 flex flex-col gap-1">
                    <Link href="/profile" onClick={onClose} className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                      <User size={16} /> প্রোফাইল
                    </Link>
                    <Link href="/dashboard" onClick={onClose} className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                      <span className="w-4 h-4 rounded-sm border-2 border-current flex items-center justify-center text-[10px]">⚙</span>
                      ড্যাশবোর্ড
                    </Link>
                  </div>
                </div>
              </div>
              <Link href="/search" onClick={onClose} className="relative flex items-center group">
                <Search size={18} className="absolute left-3 text-gray-400 group-hover:text-primary transition-colors" />
                <div className="w-full p-3 pl-9 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500 group-hover:border-primary transition-colors cursor-pointer">
                  খবর খুঁজুন...
                </div>
              </Link>
            </div>

            {/* Social */}
            <div>
              <p className="text-[13px] font-bold text-gray-800 mb-4">অনুসরণ করুন</p>
              <div className="flex gap-3">
                {[Facebook, XIcon, Instagram, Youtube, Globe].map((Icon, idx) => (
                  <button key={idx} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all">
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>

            {/* Apps */}
            <div>
              <p className="text-[13px] font-bold text-gray-800 mb-4">মোবাইল অ্যাপস ডাউনলোড করুন</p>
              <div className="flex items-center gap-3">
                <button className="flex-1 border border-gray-200 rounded-lg overflow-hidden hover:opacity-80 transition-opacity">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-10 w-full object-cover p-1 bg-black" />
                </button>
                <button className="flex-1 border border-gray-200 rounded-lg overflow-hidden hover:opacity-80 transition-opacity">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10 w-full object-cover p-1 bg-black" />
                </button>
              </div>
            </div>
            
            {/* Quick Footer Links */}
            <div className="border-t border-gray-100 pt-6">
               <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-gray-500">
                  <li><Link href="/about" onClick={onClose} className="hover:text-primary">• আমাদের সম্পর্কে</Link></li>
                  <li><Link href="/advertise" onClick={onClose} className="hover:text-primary">• বিজ্ঞাপন</Link></li>
                  <li><Link href="/terms" onClick={onClose} className="hover:text-primary">• নীতি ও শর্ত</Link></li>
                  <li><Link href="/privacy" onClick={onClose} className="hover:text-primary">• গোপনীয়তা নীতি</Link></li>
                  <li><Link href="/contact" onClick={onClose} className="hover:text-primary">• যোগাযোগ</Link></li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
