"use client";

import { useEffect, useState } from "react";

export const ReadingProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      const totalScrollableDistance = documentHeight - windowHeight;
      const currentProgress = (scrollPosition / totalScrollableDistance) * 100;
      
      setProgress(Math.min(currentProgress, 100));
    };

    window.addEventListener("scroll", updateProgress);
    updateProgress(); // Initial check

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-gray-100 z-50">
      <div 
        className="h-full bg-primary transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
