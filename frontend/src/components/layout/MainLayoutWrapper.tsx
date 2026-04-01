"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AdPlaceholder } from "@/components/shared/AdPlaceholder";
import { BreakingNewsTicker } from "@/components/layout/BreakingNewsTicker";
import { CookieConsent } from "@/components/shared/CookieConsent";

export function MainLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isExcluded =
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/profile") ||
    pathname?.startsWith("/login") ||
    pathname?.startsWith("/register");

  if (isExcluded) {
    return <main className="flex-grow min-h-screen">{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <BreakingNewsTicker />

      {/* Top Billboard Ad (after Ticker) */}
      <div className="w-full border-y border-gray-100 bg-white">
        <div className="news-container">
          <AdPlaceholder variant="billboard" className="border-none" />
        </div>
      </div>

      <main className="flex-grow">{children}</main>

      <Footer />
      <CookieConsent />
      <AdPlaceholder variant="sticky-bottom" />
    </div>
  );
}
