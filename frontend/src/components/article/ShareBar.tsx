"use client";

import { useState, useEffect } from "react";
import { Facebook, Link as LinkIcon, Printer, MessageCircle, AlertCircle } from "lucide-react";
import XIcon from "@/components/icons/XIcon";

interface ShareBarProps {
  url: string;
  title: string;
}

export const ShareBar = ({ url, title }: ShareBarProps) => {
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xlarge">("normal");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Allow toggling font size for article body
  useEffect(() => {
    const articleBody = document.querySelector(".article-content");
    if (!articleBody) return;

    articleBody.classList.remove("text-base", "text-lg", "text-xl", "leading-relaxed", "leading-loose");
    
    if (fontSize === "normal") {
      articleBody.classList.add("text-base", "leading-relaxed");
    } else if (fontSize === "large") {
      articleBody.classList.add("text-lg", "leading-relaxed");
    } else {
      articleBody.classList.add("text-xl", "leading-loose");
    }
  }, [fontSize]);

  const cycleFontSize = () => {
    setFontSize(prev => prev === "normal" ? "large" : prev === "large" ? "xlarge" : "normal");
  };

  return (
    <div className="flex flex-col gap-3 sticky top-24 pt-4">
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center mb-1">শেয়ার করুন</div>
      
      {/* Social Links */}
      <a 
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:bg-[#1864D9] transition-colors shadow-sm mx-auto"
        aria-label="ফেসবুকে শেয়ার করুন"
      >
        <Facebook size={18} fill="currentColor" />
      </a>
      
      {/* WhatsApp (Mocked via API scheme) */}
      <a 
        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(title + " - " + url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#20bd5c] transition-colors shadow-sm mx-auto"
        aria-label="হোয়াটসঅ্যাপে শেয়ার করুন"
      >
        <MessageCircle size={18} fill="currentColor" />
      </a>

      <a 
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full bg-[#000000] text-white flex items-center justify-center hover:bg-gray-800 transition-colors shadow-sm mx-auto"
        aria-label="এক্সে (টুইটার) শেয়ার করুন"
      >
        <XIcon size={16} fill="currentColor" />
      </a>

      <div className="w-8 h-px bg-gray-200 mx-auto my-2" />

      {/* Utilities */}
      <button 
        onClick={handleCopy}
        className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors mx-auto relative group"
        aria-label="লিংক কপি করুন"
      >
        <LinkIcon size={16} />
        {copied && (
          <span className="absolute left-12 whitespace-nowrap bg-gray-800 text-white text-[10px] py-1 px-2 rounded font-bold">
            কপি হয়েছে!
          </span>
        )}
      </button>

      <button 
        onClick={handlePrint}
        className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors mx-auto"
        aria-label="প্রিন্ট করুন"
      >
        <Printer size={16} />
      </button>

      {/* Font Size Adjuster Option A: ক ক+ ক++ feature requested in roadmap */}
      <button 
        onClick={cycleFontSize}
        className="w-10 h-10 rounded-full bg-gray-100 text-gray-800 font-serif font-black flex items-center justify-center hover:bg-gray-200 transition-colors mx-auto"
        title="ফন্ট সাইজ পরিবর্তন করুন"
        aria-label="ফন্ট সাইজ পরিবর্তন করুন"
      >
        ক<span className="text-[10px] align-top">{fontSize === "large" ? "+" : fontSize === "xlarge" ? "++" : ""}</span>
      </button>

      <div className="w-8 h-px bg-gray-200 mx-auto my-2" />

      {/* Report Issue Button */}
      <button 
        className="w-10 h-10 rounded-full text-gray-400 flex items-center justify-center hover:text-primary transition-colors mx-auto"
        aria-label="ভুল রিপোর্ট করুন"
        title="সংবাদে ভুল থাকলে রিপোর্ট করুন"
      >
        <AlertCircle size={18} />
      </button>
    </div>
  );
};
