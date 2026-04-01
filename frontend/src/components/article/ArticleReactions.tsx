"use client";

import { useState, useEffect } from "react";
import { toBengaliNumerals } from "@/lib/bengali-numbers";

type ReactionType = 'love' | 'haha' | 'wow' | 'sad';

interface ReactionData {
  love: { count: number; emoji: string; label: string };
  haha: { count: number; emoji: string; label: string };
  wow: { count: number; emoji: string; label: string };
  sad: { count: number; emoji: string; label: string };
}

export const ArticleReactions = ({ articleId }: { articleId: string }) => {
  const [reactions, setReactions] = useState<ReactionData>({
    love: { count: 142, emoji: "❤️", label: "ভালোবাসা" },
    haha: { count: 35, emoji: "😂", label: "হাসি" },
    wow: { count: 89, emoji: "😮", label: "অবাক" },
    sad: { count: 12, emoji: "😢", label: "কষ্ট" }
  });
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem(`reaction_${articleId}`);
    if (stored && ['love', 'haha', 'wow', 'sad'].includes(stored)) {
      setUserReaction(stored as ReactionType);
    }
  }, [articleId]);

  const totalReactions = Object.values(reactions).reduce((acc, curr) => acc + curr.count, 0);

  const handleReact = (type: ReactionType) => {
    if (userReaction === type) return; // Already reacted this way

    setReactions(prev => {
      const newReactions = { ...prev };
      
      // Remove old reaction if exists
      if (userReaction) {
        newReactions[userReaction].count = Math.max(0, newReactions[userReaction].count - 1);
      }
      
      // Add new reaction
      newReactions[type].count += 1;
      return newReactions;
    });

    setUserReaction(type);
    localStorage.setItem(`reaction_${articleId}`, type);
    
    // TODO: POST to API /api/articles/{articleId}/react
  };

  return (
    <div className="py-8 border-y border-gray-100 my-10">
      <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">সংবাদটি সম্পর্কে আপনার অভিমত কী?</h3>
      
      <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto">
        {(Object.entries(reactions) as [ReactionType, ReactionData[ReactionType]][]).map(([type, data]) => {
          const percentage = totalReactions > 0 ? Math.round((data.count / totalReactions) * 100) : 0;
          const isSelected = userReaction === type;

          return (
            <button
              key={type}
              onClick={() => handleReact(type)}
              className="group flex flex-col items-center gap-2 relative outline-none"
            >
              <div className={`
                w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-sm transition-transform duration-300
                ${isSelected ? 'bg-primary/10 ring-2 ring-primary scale-110' : 'bg-gray-50 hover:bg-gray-100 hover:scale-110'}
              `}>
                <span className={`transform transition-transform ${isSelected ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {data.emoji}
                </span>
              </div>
              
              <div className="text-center w-full">
                <p className={`text-xs font-bold mb-1 ${isSelected ? 'text-primary' : 'text-gray-600'}`}>
                  {data.label}
                </p>
                <p className="text-[10px] text-gray-400 font-medium font-sans">
                  {toBengaliNumerals(data.count)}
                </p>
              </div>

              {/* Progress Bar under emoji */}
               <div className="w-full h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${isSelected ? 'bg-primary' : 'bg-gray-300'}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <p className="text-[9px] text-gray-400 mt-0.5">{toBengaliNumerals(percentage)}%</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
