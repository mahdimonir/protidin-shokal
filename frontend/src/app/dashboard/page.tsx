"use client";

import { 
  TrendingUp, 
  Users, 
  FileText, 
  Eye, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Plus
} from "lucide-react";
import Link from "next/link";
import { articles } from "@/data/articles";
import { formatStandardDate } from "@/utils/date";

export default function AdminDashboard() {
  const stats = [
    { label: "মোট সংবাদ", value: "১,২৪২", change: "+১২.৫%", isPositive: true, icon: FileText, color: "text-blue-500", bg: "bg-blue-50 " },
    { label: "মোট পঠিত", value: "৪৫০.৫কে", change: "+৮.২%", isPositive: true, icon: Eye, color: "text-primary", bg: "bg-primary/5 " },
    { label: "ইউজার", value: "১২,৮০০", change: "-২.১%", isPositive: false, icon: Users, color: "text-purple-500", bg: "bg-purple-50 " },
    { label: "ট্রেন্ডিং", value: "২৪", change: "+১৫.০%", isPositive: true, icon: TrendingUp, color: "text-green-500", bg: "bg-green-50 " },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-black ">ড্যাশবোর্ড ওভারভিউ</h1>
          <p className="text-sm text-gray-500 mt-1">শুভকামনা। আজ আপনার পোর্টালের অবস্থা দেখুন।</p>
        </div>
        <Link 
          href="/dashboard/articles/new"
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={18} />
          নতুন সংবাদ যোগ করুন
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white  p-6 rounded-3xl border border-gray-100  shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  <Icon size={20} />
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${
                  stat.isPositive ? "text-green-600 bg-green-50 " : "text-red-600 bg-red-50 "
                }`}>
                  {stat.isPositive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                  {stat.change}
                </div>
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black mt-1 text-black ">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Articles Table */}
        <div className="lg:col-span-8 bg-white  rounded-3xl border border-gray-100  shadow-sm p-8 overflow-hidden transition-colors">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-black">সাম্প্রতিক সংবাদ</h2>
            <Link href="/dashboard/articles" className="text-xs font-bold text-primary hover:underline">সবগুলো দেখুন</Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs font-bold uppercase tracking-widest text-gray-400 border-b border-gray-50 ">
                  <th className="pb-4">টাইটেল</th>
                  <th className="pb-4">অবস্থা</th>
                  <th className="pb-4">তারিখ</th>
                  <th className="pb-4">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 ">
                {articles.map((article) => (
                  <tr key={article.id} className="group">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-100  relative overflow-hidden shrink-0 border border-gray-100 ">
                          <img src={article.coverImage} className="object-cover h-full w-full" />
                        </div>
                        <p className="text-sm font-bold text-black  line-clamp-1 group-hover:text-primary transition-colors">{article.title}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-green-50  text-green-600 text-[10px] font-bold rounded-full uppercase">Published</span>
                    </td>
                    <td className="py-4 text-xs text-gray-500">
                      {formatStandardDate(article.publishDate)}
                    </td>
                    <td className="py-4">
                      <button className="p-2 hover:bg-gray-50  rounded-lg transition-colors text-gray-400">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white  rounded-3xl border border-gray-100  shadow-sm p-8 transition-colors">
            <h2 className="text-lg font-black mb-6">জনপ্রিয় ট্যাগ</h2>
            <div className="flex flex-wrap gap-2">
              {["রাজনীতি", "অর্থনীতি", "খেলা", "বিনোদন", "প্রযুক্তি", "শেয়ার বাজার"].map((tag, i) => (
                <span key={i} className="px-4 py-2 bg-gray-50  text-[10px] font-black rounded-xl text-gray-500  hover:bg-primary/5 hover:text-primary transition-all cursor-pointer border border-transparent hover:border-primary/10">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-primary  p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-xl shadow-primary/20">
            <div className="relative z-10">
              <h3 className="text-xl font-black mb-2">প্রো সংস্করণ</h3>
              <p className="text-xs opacity-70 mb-6">AI সামারি এবং অ্যাডভান্সড অ্যানালিটিক্স ফিচার ব্যবহার করতে আপগ্রেড করুন।</p>
              <button className="px-6 py-2 bg-white text-primary rounded-xl text-xs font-black shadow-lg hover:scale-105 transition-transform">
                আপগ্রেড করুন
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-20 rotate-12">
              <TrendingUp size={140} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
