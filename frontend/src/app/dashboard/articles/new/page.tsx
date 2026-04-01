"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  Send, 
  Image as ImageIcon, 
  Bold, 
  Italic, 
  Link as LinkIcon, 
  List, 
  ChevronDown,
  Globe,
  Lock,
  Calendar,
  Settings2
} from "lucide-react";
import { categories } from "@/data/categories";
import { authors } from "@/data/authors";

export default function NewArticlePage() {
  const [formData, setFormData] = useState({
    title: "",
    bnTitle: "",
    categoryId: "",
    authorId: "",
    summary: "",
    bnSummary: ""
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard/articles"
            className="p-3 bg-white  rounded-2xl border border-gray-100  text-gray-500 hover:text-primary transition-all hover:shadow-md"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-black ">নতুন সংবাদ লিখুন</h1>
            <p className="text-sm text-gray-500">আপনার সংবাদের শিরোনাম ও বিস্তারিত এখান থেকে যুক্ত করুন।</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-2 px-6 py-3 bg-white  border border-gray-100  rounded-xl font-bold text-sm text-gray-600  hover:shadow-md transition-all">
            <Eye size={18} />
            প্রিভিউ
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-black  text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all">
            <Save size={18} />
            ড্রাফট হিসেবে সেভ
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <Send size={18} />
            পাবলিশ করুন
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Side */}
        <div className="lg:col-span-8 space-y-8">
          {/* Main Title Block */}
          <div className="bg-white  rounded-[2.5rem] p-10 border border-gray-100  shadow-sm space-y-8 transition-colors">
            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                <Globe size={14} className="text-primary" />
                সংবাদের শিরোনাম (বাংলা)
              </label>
              <textarea 
                placeholder="একটি চমৎকার হেডলাইন দিন যা পাঠকের দৃষ্টি আকর্ষণ করবে..."
                className="w-full text-3xl font-serif font-black bg-transparent border-none outline-none focus:ring-0 resize-none "
                rows={2}
              />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                <Globe size={14} className="text-blue-400" />
                English Headline (Optional)
              </label>
              <input 
                type="text"
                placeholder="Add English text for better SEO..."
                className="w-full text-lg font-sans font-bold bg-transparent border-none outline-none focus:ring-0 "
              />
            </div>
          </div>

          {/* Content Block */}
          <div className="bg-white  rounded-[2.5rem] p-10 border border-gray-100  shadow-sm transition-colors">
            <div className="flex items-center gap-2 mb-8 border-b border-gray-50  pb-4">
              <button className="p-2.5 rounded-lg hover:bg-gray-50  transition-colors text-gray-500"><Bold size={16} /></button>
              <button className="p-2.5 rounded-lg hover:bg-gray-50  transition-colors text-gray-500"><Italic size={16} /></button>
              <button className="p-2.5 rounded-lg hover:bg-gray-50  transition-colors text-gray-500"><LinkIcon size={16} /></button>
              <button className="p-2.5 rounded-lg hover:bg-gray-50  transition-colors text-gray-500"><List size={16} /></button>
              <div className="h-6 w-px bg-gray-100  mx-2" />
              <button className="p-2.5 rounded-lg hover:bg-gray-50  transition-colors text-gray-500 flex items-center gap-2">
                <ImageIcon size={16} />
                <span className="text-xs font-bold">ছবি যোগ করুন</span>
              </button>
            </div>
            
            <textarea 
              placeholder="এখানে সংবাদের বিস্তারিত লিখুন..."
              className="w-full h-[600px] bg-transparent border-none outline-none focus:ring-0 resize-none font-serif text-lg leading-relaxed "
            />
          </div>
        </div>

        {/* Configuration Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Featured Image Zone */}
          <div className="bg-white  rounded-3xl p-8 border border-gray-100  shadow-sm transition-colors group">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 block">ফিচার্ড ইমেজ</label>
            <div className="aspect-[16/10] bg-gray-50  rounded-2xl border-2 border-dashed border-gray-200  flex flex-col items-center justify-center gap-4 transition-all group-hover:bg-gray-100  cursor-pointer">
              <div className="w-12 h-12 bg-white  rounded-xl shadow-sm flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                <ImageIcon size={24} />
              </div>
              <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">ড্র্যাগ করুন বা আপলোড দিন</p>
            </div>
          </div>

          {/* Classification Settings */}
          <div className="bg-white  rounded-3xl p-8 border border-gray-100  shadow-sm transition-colors space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">বিভাগ নির্বাচন করুন</label>
              <div className="relative">
                <select className="w-full bg-gray-50  border-none rounded-xl px-4 py-4 text-sm font-bold appearance-none outline-none focus:ring-1 focus:ring-primary">
                  <option value="">বিভাগ বাছাই করুন</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-4 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">লেখক নির্বাচন করুন</label>
              <div className="relative">
                <select className="w-full bg-gray-50  border-none rounded-xl px-4 py-4 text-sm font-bold appearance-none outline-none focus:ring-1 focus:ring-primary">
                  <option value="">লেখক বাছাই করুন</option>
                  {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-4 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">ট্যাগস</label>
              <input 
                type="text" 
                placeholder="কমা দিয়ে পৃথক করুন..." 
                className="w-full bg-gray-50  border-none rounded-xl px-4 py-4 text-sm font-bold outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Publishing Toggles */}
          <div className="bg-white  rounded-3xl p-8 border border-gray-100  shadow-sm transition-colors space-y-6">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-50  rounded-lg flex items-center justify-center text-red-600">
                    <Settings2 size={16} />
                  </div>
                  <span className="text-xs font-black uppercase text-gray-600 ">ব্রেকিং নিউজ</span>
                </div>
                <div className="w-12 h-6 bg-red-500 rounded-full relative cursor-pointer shadow-lg shadow-red-500/20">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
             </div>

             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50  rounded-lg flex items-center justify-center text-blue-600">
                    <Settings2 size={16} />
                  </div>
                  <span className="text-xs font-black uppercase text-gray-600 ">ফিচার্ড নিউজ</span>
                </div>
                <div className="w-12 h-6 bg-gray-200  rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
