"use client";

import { useState, useEffect, useRef } from "react";
import { Article } from "@/types";
import { ArticleCard } from "./ArticleCard";
import { Loader2 } from "lucide-react";

interface InfiniteScrollArticlesProps {
  initialArticles: Article[];
  allArticles: Article[];
}

export function InfiniteScrollArticles({ initialArticles, allArticles }: InfiniteScrollArticlesProps) {
  const [displayArticles, setDisplayArticles] = useState<Article[]>(initialArticles);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading, displayArticles]);

  const loadMore = () => {
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const currentLength = displayArticles.length;
      // In a real app, this would be an API call. 
      // Here we just cycle through existing articles to simulate infinite content.
      const nextBatch = allArticles.slice(0, 4); 
      
      if (currentLength >= 20) { // Limit mock infinite scroll to 20 items
        setHasMore(false);
      } else {
        setDisplayArticles((prev) => [...prev, ...nextBatch]);
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {displayArticles.map((article, index) => (
          <ArticleCard 
            key={`${article.id}-${index}`} 
            article={article} 
            variant="standard" 
          />
        ))}
      </div>

      {/* Loader */}
      <div 
        ref={loaderRef} 
        className="py-12 flex flex-col items-center justify-center gap-4 border-t border-gray-100 "
      >
        {hasMore ? (
          <>
            <Loader2 className="animate-spin text-primary" size={32} />
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">আরও খবর লোড হচ্ছে...</p>
          </>
        ) : (
          <p className="text-sm font-bold text-gray-500 italic">আপনি সব খবর পড়ে ফেলেছেন।</p>
        )}
      </div>
    </div>
  );
}
