'use client';

import Link from "next/link";
import Image from "next/image";
import { Article } from "@/types";
import { Play, Camera, ArrowRight } from "lucide-react";

interface MediaSectionProps {
  articles: Article[];
  type: 'photo' | 'video';
  title: string;
}

export const MediaSection = ({ articles, type, title }: MediaSectionProps) => {
  return (
    <section className="bg-gray-50 py-16 rounded-3xl my-12 overflow-hidden relative border border-gray-100">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      <div className="news-container relative z-10">
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h2 className="text-3xl font-black font-serif flex items-center gap-3 text-gray-900">
            {type === 'video' ? <Play className="fill-primary text-primary" /> : <Camera className="text-primary" />}
            {title}
          </h2>
          <Link href={`/category/${type}`} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors font-bold">
            সব খবর <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2 lg:col-span-2 row-span-2">
            <Link href={`/news/${articles[0].slug}`} className="group block relative aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl">
              <Image 
                src={articles[0].coverImage}
                alt={articles[0].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                {type === 'video' && <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6 shadow-xl"><Play fill="white" className="text-white ml-2" /></div>}
                <h3 className="text-2xl font-serif font-extrabold leading-tight text-white group-hover:text-primary transition-colors">
                  {articles[0].title}
                </h3>
              </div>
            </Link>
          </div>

          {articles.slice(1, 4).map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`} className="group block relative aspect-video overflow-hidden rounded-xl bg-gray-100 border border-gray-200">
               <Image 
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 transition-all"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                {type === 'video' ? <Play size={40} className="text-primary fill-primary" /> : <Camera size={40} className="text-primary" />}
              </div>
              <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black/80 to-transparent">
                <h4 className="text-sm font-bold font-serif line-clamp-2 text-white leading-snug">{article.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
