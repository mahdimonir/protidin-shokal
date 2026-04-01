"use client";

import { useState } from "react";
import Link from "next/link";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { formatStandardDate } from "@/utils/date";
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";

export default function AdminArticlesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-black text-black ">সংবাদ ব্যবস্থাপনা</h1>
          <p className="text-sm text-gray-500 mt-1">আপনার পোর্টালের সকল খবর এখান থেকে পরিচালনা করুন।</p>
        </div>
        <Link 
          href="/dashboard/articles/new"
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={18} />
          নতুন সংবাদ
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="bg-white  p-6 rounded-3xl border border-gray-100  shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4 transition-colors">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-4 top-3 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="টাইটেল বা ট্যাগ দিয়ে খুঁজুন..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-2.5 bg-gray-50  border-none rounded-xl text-xs focus:ring-1 focus:ring-primary outline-none transition-all" 
          />
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
          <select className="flex-1 lg:flex-none bg-gray-50  border-none rounded-xl px-4 py-2.5 text-xs font-bold outline-none focus:ring-1 focus:ring-primary">
            <option>সকল বিভাগ</option>
            {categories.map(c => <option key={c.id}>{c.name}</option>)}
          </select>
          <select className="flex-1 lg:flex-none bg-gray-50  border-none rounded-xl px-4 py-2.5 text-xs font-bold outline-none focus:ring-1 focus:ring-primary">
            <option>অবস্থা (Status)</option>
            <option>Published</option>
            <option>Draft</option>
            <option>Scheduled</option>
          </select>
          <button className="p-2.5 bg-gray-50  rounded-xl text-gray-400 hover:text-primary transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-white  rounded-3xl border border-gray-100  shadow-sm overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 border-b border-gray-50 ">
                <th className="px-8 py-6">খবর</th>
                <th className="px-8 py-6">বিভাগ</th>
                <th className="px-8 py-6 text-center">ভিউ</th>
                <th className="px-8 py-6">অবস্থা</th>
                <th className="px-8 py-6">তারিখ</th>
                <th className="px-8 py-6 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 ">
              {articles.map((article) => {
                const category = categories.find(c => c.id === article.categoryId);
                return (
                  <tr key={article.id} className="group hover:bg-gray-50/50  transition-colors">
                    <td className="px-8 py-6 min-w-[300px]">
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-gray-100  relative overflow-hidden shrink-0 border border-gray-100  shadow-sm group-hover:scale-105 transition-transform duration-500">
                          <img src={article.coverImage} className="object-cover h-full w-full" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-black  line-clamp-1 mb-1">{article.title}</p>
                          <div className="flex items-center gap-2">
                             {article.isBreaking && <span className="px-2 py-0.5 bg-red-50  text-red-600 text-[10px] font-black rounded-md uppercase">Breaking</span>}
                             {article.isFeatured && <span className="px-2 py-0.5 bg-blue-50  text-blue-600 text-[10px] font-black rounded-md uppercase">Featured</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-bold text-gray-500  bg-gray-50  px-3 py-1.5 rounded-lg border border-gray-100 ">
                        {category?.name}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className="text-sm font-black text-black ">{article.views.toLocaleString('bn-BD')}</p>
                      <p className="text-[10px] text-gray-400 font-bold tracking-tighter uppercase">Total Views</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle2 size={14} />
                        <span className="text-xs font-bold uppercase tracking-widest">Published</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-xs font-bold text-black ">{formatStandardDate(article.publishDate)}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Published At</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2.5 rounded-xl hover:bg-gray-100  text-gray-400 hover:text-primary transition-all">
                          <Edit size={16} />
                        </button>
                        <button className="p-2.5 rounded-xl hover:bg-gray-100  text-gray-400 hover:text-red-500 transition-all">
                          <Trash2 size={16} />
                        </button>
                        <button className="p-2.5 rounded-xl hover:bg-gray-100  text-gray-400 hover:text-blue-500 transition-all">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Placeholder */}
        <div className="p-8 border-t border-gray-50  flex items-center justify-between">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">পৃষ্ঠা ১ এর ১০</p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 border border-gray-100  rounded-xl text-xs font-bold text-gray-400 disabled:opacity-50" disabled>পূর্ববর্তী</button>
            <button className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-primary/20">পরবর্তী</button>
          </div>
        </div>
      </div>
    </div>
  );
}
