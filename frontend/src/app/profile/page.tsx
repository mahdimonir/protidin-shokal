"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { 
  User, 
  Bookmark, 
  Settings, 
  LogOut, 
  Camera, 
  Bell, 
  ShieldCheck,
  CreditCard,
  Home
} from "lucide-react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("bookmarks");

  // Mock user data
  const user = {
    name: "মেহেদী হাসান",
    email: "mehedi@example.com",
    image: "https://picsum.photos/seed/362/800/450",
    joinDate: "মার্চ ২০২৪"
  };

  const bookmarkedArticles = articles.slice(0, 2);

  return (
    <div className="bg-white  transition-colors duration-300 min-h-screen">
      <div className="news-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar Info */}
          <aside className="lg:col-span-4">
            <div className="bg-gray-50  rounded-[2.5rem] p-8 text-center sticky top-24 border border-gray-100  transition-colors">
              <div className="relative w-32 h-32 mx-auto mb-6 group">
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white  shadow-xl">
                  <Image 
                    src={user.image} 
                    alt={user.name} 
                    fill
                    className="object-cover"
                  />
                </div>
                <button className="absolute bottom-1 right-1 p-2 bg-primary text-white rounded-full shadow-lg hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
              
              <h1 className="text-2xl font-bold text-black  mb-1">{user.name}</h1>
              <p className="text-sm text-gray-400 mb-8">{user.email}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white  p-4 rounded-2xl shadow-sm border border-gray-100  transition-colors">
                  <p className="text-lg font-black text-primary">১২</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">পঠিত</p>
                </div>
                <div className="bg-white  p-4 rounded-2xl shadow-sm border border-gray-100  transition-colors">
                  <p className="text-lg font-black text-primary">৫</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">বুকমার্ক</p>
                </div>
              </div>

              <div className="space-y-2">
                <button 
                  onClick={() => setActiveTab("bookmarks")}
                  className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === "bookmarks" ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-gray-100  text-gray-500"
                  }`}
                >
                  <Bookmark size={18} />
                  বুকমার্ক করা সংবাদ
                </button>
                <button 
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === "settings" ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-gray-100  text-gray-500"
                  }`}
                >
                  <Settings size={18} />
                  একাউন্ট সেটিংস
                </button>
                <button className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50  transition-all">
                  <LogOut size={18} />
                  লগআউট
                </button>
                <div className="pt-4 border-t border-gray-100 mt-4">
                  <Link 
                    href="/"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gray-100  rounded-xl text-xs font-bold text-gray-600  hover:bg-gray-200  transition-colors"
                  >
                    <Home size={14} />
                    মূল ওয়েবসাইট দেখুন
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-8">
            {activeTab === "bookmarks" ? (
              <section>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-serif font-black flex items-center gap-3">
                    বুকমার্ক করা সংবাদ
                    <span className="text-sm font-sans text-gray-400 bg-gray-100  px-3 py-1 rounded-full">{bookmarkedArticles.length}</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {bookmarkedArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} variant="standard" />
                  ))}
                </div>
              </section>
            ) : (
              <section className="space-y-8">
                <h2 className="text-2xl font-serif font-black mb-8">একাউন্ট সেটিংস</h2>
                
                <div className="space-y-6">
                  {/* Settings Group */}
                  <div className="bg-gray-50  rounded-3xl p-8 border border-gray-100  transition-colors">
                    <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                       <Bell size={14} className="text-primary" />
                       নোটিফিকেশন
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-sm">ব্রেকিং নিউজ আপডেট</p>
                          <p className="text-xs text-gray-400">গুরুত্বপূর্ণ সংবাদের তাৎক্ষণিক নোটিফিকেশন পান</p>
                        </div>
                        <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50  rounded-3xl p-8 border border-gray-100  transition-colors">
                    <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                       <ShieldCheck size={14} className="text-primary" />
                       নিরাপত্তা
                    </h3>
                    <div className="space-y-4">
                      <button className="text-sm font-bold text-gray-700  hover:text-primary transition-colors">পাসওয়ার্ড পরিবর্তন করুন</button>
                      <div className="h-px bg-gray-200  w-full" />
                      <button className="text-sm font-bold text-gray-700  hover:text-primary transition-colors">টু-ফ্যাক্টর অথেনটিকেশন (2FA)</button>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
