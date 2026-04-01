"use client";

import { articles } from "@/data/articles";
import { TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export const BreakingNews = () => {
  const breakingItems = articles.filter((a) => a.isBreaking);

  if (breakingItems.length === 0) return null;

  return (
    <div className="bg-gray-50  border-b border-gray-100  py-2 transition-colors duration-300">
      <div className="news-container flex items-center overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-2 text-primary font-bold text-sm bg-white  px-4 py-1 rounded-full shadow-sm z-10 mr-4 transition-colors">
          <TrendingUp size={14} />
          <span>ব্রেকিং নিউজ</span>
        </div>
        
        <div className="flex-1 overflow-hidden relative">
          <motion.div
            animate={{ x: ["100%", "-100%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
            className="flex gap-12 font-medium text-sm text-gray-700 "
          >
            {breakingItems.map((item) => (
              <span key={item.id} className="hover:text-primary cursor-pointer transition-colors">
                • {item.title}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
