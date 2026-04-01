"use client";

import Link from "next/link";
import { Chrome, Facebook, Mail, Lock, ArrowRight, Home } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50  p-4 transition-colors duration-300 relative">
      <Link 
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100 text-gray-500 hover:text-primary hover:shadow-md transition-all font-bold text-xs"
      >
        <Home size={16} />
        হোমে ফিরুন
      </Link>
      <div className="w-full max-w-md bg-white  rounded-[2rem] shadow-2xl  p-8 lg:p-12 border border-gray-100 ">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-6">
            <h2 className="text-3xl font-serif font-black tracking-tighter uppercase">
              Protidin <span className="text-primary italic">Shokal</span>
            </h2>
          </Link>
          <h1 className="text-2xl font-bold text-black  mb-2">ফিরে আসার জন্য ধন্যবাদ</h1>
          <p className="text-sm text-gray-500 ">আপনার একাউন্টে লগইন করুন</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">ইমেইল ঠিকানা</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="email" 
                placeholder="example@mail.com"
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50  border border-transparent focus:border-primary outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">পাসওয়ার্ড</label>
              <Link href="#" className="text-xs font-bold text-primary hover:underline">ভুলে গেছেন?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50  border border-transparent focus:border-primary outline-none transition-all text-sm"
              />
            </div>
          </div>

          <button className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group">
            লগইন করুন
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100 "></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white  px-4 text-gray-400 font-bold tracking-widest">অথবা</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-100  hover:bg-gray-50  transition-all text-sm font-bold">
            <Chrome size={18} className="text-red-500" />
            Google
          </button>
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-100  hover:bg-gray-50  transition-all text-sm font-bold">
            <Facebook size={18} className="text-blue-600" />
            Facebook
          </button>
        </div>

        <p className="mt-10 text-center text-sm text-gray-500 ">
          একাউন্ট নেই? <Link href="/register" className="text-primary font-bold hover:underline">নতুন একাউন্ট খুলুন</Link>
        </p>
      </div>
    </div>
  );
}
