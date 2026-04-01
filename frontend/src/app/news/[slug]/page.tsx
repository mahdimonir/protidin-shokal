"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/data/articles";
import { authors } from "@/data/authors";
import { categories } from "@/data/categories";
import { formatRelativeTime } from "@/utils/date";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ArticleCard } from "@/components/shared/ArticleCard";
import {
  Facebook,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  MessageSquare,
  Bookmark,
  Share2,
  Clock,
  Eye,
  Bell,
  MessageCircle
} from "lucide-react";
import { ShareBar } from "@/components/article/ShareBar";
import { ArticleReactions } from "@/components/article/ArticleReactions";
import { ReadingProgressBar } from "@/components/article/ReadingProgressBar";

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="news-container py-20 text-center">
        <h1 className="text-2xl font-bold">সংবাদটি পাওয়া যায়নি</h1>
        <Link href="/" className="text-primary hover:underline mt-4 inline-block">
          প্রচ্ছদে ফিরে যান
        </Link>
      </div>
    );
  }

  const author = authors.find((a) => a.id === article.authorId);
  const category = categories.find((c) => c.id === article.categoryId);
  const relatedArticles = articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <article className="bg-white relative">
      <ReadingProgressBar />
      
      <div className="news-container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: category?.name || "সংবাদ", href: `/category/${category?.slug || ""}` },
            { label: article.title }
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 mt-4">
          {/* Main Content Area */}
          <div>
            <header className="mb-8">
              <Link
                href={`/category/${category?.slug || ""}`}
                className="inline-block mb-4"
              >
                <span className="flex items-center gap-1.5 text-primary text-sm font-bold font-sans uppercase tracking-wider group">
                  {category?.name || "সংবাদ"} 
                  <span className="text-gray-300 group-hover:translate-x-1 transition-transform">›</span>
                </span>
              </Link>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black leading-[1.2] text-[#111] mb-6">
                {article.title}
              </h1>

              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4 border-y border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100 border border-gray-200">
                    <Image
                      src={author?.image || `https://i.pravatar.cc/150?u=${article.authorId || 'default'}`}
                      alt={author?.name || "নিজস্ব প্রতিবেদক"}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <Link href={`/author/${author?.slug || 'unknown'}`} className="text-sm font-bold text-[#111] hover:text-primary transition-colors">
                      {author?.name || "নিজস্ব প্রতিবেদক"}
                    </Link>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 font-medium">
                      <span>{category?.name || "ঢাকা"}</span>
                      <span>·</span>
                      <time className="font-sans">প্রকাশ: {formatRelativeTime(article.publishDate)}</time>
                      {article.views !== undefined && (
                        <>
                          <span>·</span>
                          <span className="font-sans flex items-center gap-1">
                            <Eye size={12} className="text-gray-400" />
                            {article.views} বার পঠিত
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Layout Split for Share Sidebar + Article Body */}
            <div className="flex flex-col md:flex-row gap-8">
              {/* Sticky ShareBar (Hidden on mobile via CSS, appears bottom via sticky later) */}
              <aside className="hidden md:block w-12 shrink-0">
                <div className="sticky top-24">
                  <ShareBar 
                    url={typeof window !== 'undefined' ? window.location.href : ""}
                    title={article.title}
                  />
                </div>
              </aside>

              {/* Main Article Content */}
              <div className="flex-1 min-w-0">
                {/* Hero Image */}
                <figure className="mb-8">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gray-100 border border-gray-100">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      priority
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs text-gray-500 font-medium font-sans">
                    {article.title} — সংগৃহীত ছবি
                  </figcaption>
                </figure>

                {/* Article Body Styled Prose */}
                <div className="article-content text-base leading-relaxed text-gray-800 font-serif">
                  {article.summary && (
                    <p className="text-xl md:text-2xl font-bold mb-8 text-[#111] leading-snug first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-primary">
                      {article.summary}
                    </p>
                  )}

                  <div className="space-y-6">
                    <p dangerouslySetInnerHTML={{ __html: article.content }} />
                    <p>সাম্প্রতিক রাজনৈতিক অস্থিরতার পাশাপাশি অর্থনৈতিক খাতেও এর প্রভাব লক্ষ্য করা যাচ্ছে। আন্তর্জাতিক মুদ্রা তহবিলের (আইএমএফ) প্রতিনিধি দলের সাথে বৈঠকের পর সরকার নতুন কিছু সিদ্ধান্ত নিতে যাচ্ছে বলে জানা গেছে। তবে সাধারণ মানুষের দৈনন্দিন জীবনে এর কতটা ইতিবাচক প্রভাব পড়বে, তা নিয়ে সংশয় রয়েই গেছে।</p>
                    <p>বিশিষ্ট অর্থনীতিবিদ ড. আহসান এইচ মনসুর বলেন, "বর্তমান পরিস্থিতিতে মুদ্রাস্ফীতি নিয়ন্ত্রণই হওয়া উচিত প্রধান লক্ষ্য। রিজার্ভ ধরে রাখার জন্য আমদানিতে যে কড়াকড়ি আরোপ করা হয়েছে, তা দীর্ঘমেয়াদে শিল্প উৎপাদনে বিরূপ প্রভাব ফেলতে পারে।"</p>
                    
                    {/* Inline mock ad */}
                    <div className="my-8 py-6 border-y border-gray-100 flex flex-col items-center justify-center bg-gray-50">
                      <span className="text-[10px] uppercase font-bold text-gray-400 mb-2 tracking-widest">বিজ্ঞাপন</span>
                      <div className="w-full max-w-[300px] h-[250px] bg-gray-200 border border-dashed border-gray-300 flex items-center justify-center text-sm text-gray-400 font-bold">
                        300 x 250 AD PLACEHOLDER
                      </div>
                    </div>

                    <p>এদিকে, গতকাল শেয়ার বাজারে বড় ধরনের দরপতন দেখা গেছে। ঢাকা স্টক এক্সচেঞ্জের (ডিএসই) প্রধান সূচক ডিএসইএক্স প্রায় ৫০ পয়েন্ট কমেছে। বিনিয়োগকারীদের মধ্যে এক ধরনের আতঙ্ক কাজ করছে। তবে বাংলাদেশ সিকিউরিটিজ অ্যান্ড এক্সচেঞ্জ কমিশন (বিএসইসি) আশ্বস্ত করেছে যে, বাজার স্থিতিশীল রাখতে তারা প্রয়োজনীয় পদক্ষেপ নিচ্ছেন।</p>
                    <p>আগামী মাস থেকে নতুন মুদ্রানীতি কার্যকর হতে যাচ্ছে। বাংলাদেশ ব্যাংক আশা করছে, এই নতুন মুদ্রানীতির ফলে বাজারে টাকার তারল্য বাড়বে এবং ব্যাংক ঋণের সুদের হার সহনীয় পর্যায়ে থাকবে। তবে এ বিষয়ে এখনই চূড়ান্ত কিছু বলতে চাইছেন না অনেক বিশ্লেষক।</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-12 mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-bold text-sm text-gray-500">টপিক:</span>
                    <div className="flex flex-wrap gap-2">
                      {article.tags?.map((tag, index) => (
                        <Link
                          key={index}
                          href={`/tag/${tag}`}
                          className="px-3 py-1 bg-gray-50 border border-gray-200 text-gray-600 text-sm font-bold rounded-md hover:bg-primary hover:text-white hover:border-primary transition-colors hover:shadow-md"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Reactions */}
                <ArticleReactions articleId={article.id} />

                {/* Mobile Share Bar (Visible only on small screens) */}
                <div className="md:hidden py-6 mb-8 border-b border-gray-100 flex items-center justify-center gap-4">
                  <span className="text-sm font-bold text-gray-500 mr-2">শেয়ার:</span>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center"><Facebook size={18} /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center"><MessageCircle size={18} /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center"><LinkIcon size={18} /></a>
                </div>

                {/* Comments Section Outline */}
                <section className="mt-12 bg-gray-50 border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-lg font-black font-serif mb-6 flex items-center gap-2">
                    <MessageSquare size={18} className="text-primary" />
                    মন্তব্য (০)
                  </h3>
                  
                  <div className="text-center py-8">
                    <p className="text-sm font-bold text-gray-500 mb-4">মন্তব্য করতে আপনাকে লগ-ইন করতে হবে।</p>
                    <Link href="/login" className="inline-block px-6 py-2 bg-white border-2 border-primary text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-colors shadow-sm">
                      লগ-ইন করুন
                    </Link>
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              
              {/* Sidebar Ad */}
              <div className="mb-8 flex flex-col items-center justify-center bg-gray-50 p-4 border border-gray-100 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-gray-400 mb-2 tracking-widest">বিজ্ঞাপন</span>
                <div className="w-full max-w-[300px] aspect-[1/1.2] bg-gray-200 border border-dashed border-gray-300 flex items-center justify-center text-sm text-gray-400 font-bold">
                  300 x 360 AD PLACEHOLDER
                </div>
              </div>

              {/* Related/Trending */}
              <div className="mb-8">
                <div className="flex items-center gap-2 border-b-2 border-[#111] pb-2 mb-4">
                  <div className="w-2 h-2 bg-primary transform rotate-45" />
                  <h3 className="text-lg font-black font-serif text-[#111]">এই বিভাগের আরও খবর</h3>
                </div>
                <div className="flex flex-col divide-y divide-gray-100">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/news/${rel.slug}`}
                      className="group flex gap-3 py-4 first:pt-2"
                    >
                      <div className="relative w-24 h-16 shrink-0 rounded overflow-hidden">
                        <Image src={rel.coverImage} alt={rel.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-gray-800 leading-snug group-hover:text-primary transition-colors line-clamp-3">
                          {rel.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter Sub */}
              <div className="bg-[#111] text-white rounded-xl p-6 relative overflow-hidden shadow-xl mt-12">
                <div className="relative z-10">
                  <h4 className="text-xl font-black mb-2 font-serif text-white">প্রতিদিনের খবর</h4>
                  <p className="text-xs text-gray-400 mb-5 leading-relaxed">সারাদিনের বাছাই করা সব খবর ইমেইলে পেতে সাবস্ক্রাইব করুন।</p>
                  <input
                    type="email"
                    placeholder="আপনার ইমেইল ঠিকানা"
                    className="w-full p-2.5 rounded-lg bg-white/10 text-white text-sm outline-none border border-white/20 focus:border-primary transition-all mb-3 placeholder:text-gray-500"
                  />
                  <button className="w-full py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30">
                    সাবস্ক্রাইব করুন
                  </button>
                </div>
                {/* Decorative element */}
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Bell size={100} />
                </div>
              </div>
              
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
