"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, User, X, Newspaper, ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { useState, useEffect, useRef } from "react";
import { MegaMenu } from "./MegaMenu";
import { useGoogleTranslate } from "@/hooks/useGoogleTranslate";
import { Logo } from "@/components/shared/Logo";

// Top teasers — pick 3 latest featured articles

const topTeasers = articles
  .filter(a => a.isFeatured || a.isTrending)
  .slice(0, 3);

export const Navbar = () => {
  const pathname = usePathname();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { translated, toggleLanguage } = useGoogleTranslate();
  // Scroll behavior: hide when scrolling down, show when scrolling up
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // Show navbar if scrolling up or near top
      if (currentScrollY < 80 || currentScrollY < lastScrollY.current) {
        setIsNavVisible(true);
      } else {
        setIsNavVisible(false);
        // Close any open panels when hiding
        setIsSearchOpen(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Primary nav links (first 9 categories, excluding সর্বশেষ which is always first)
  const navLinks = [
    { name: "সর্বশেষ", href: "/latest" },
    { name: "বাংলাদেশ", href: "/category/bangladesh" },
    { name: "রাজনীতি", href: "/category/rajniti" },
    { name: "বিশ্ব", href: "/category/bishwo" },
    { name: "বাণিজ্য", href: "/category/banijya" },
    { name: "মতামত", href: "/category/motomat" },
    { name: "খেলা", href: "/category/khela" },
    { name: "বিনোদন", href: "/category/binodon" },
    { name: "ভিডিও", href: "/video" },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className="w-full bg-white border-b border-gray-100 sticky top-0 z-[2147483647] shadow-sm transition-transform duration-300 ease-in-out"
        style={{ transform: isNavVisible ? "translateY(0)" : "translateY(-100%)" }}
      >

        {/* ─── TOP BAR: Logo + 3 Teasers ─── */}
        <div className="news-container hidden lg:flex items-center justify-between h-[88px] border-b border-gray-100">
          <Logo />

          <div className="flex items-center gap-0 divide-x divide-gray-100 h-full">
            {topTeasers.map((article, i) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="flex items-center gap-3 px-6 h-full hover:bg-gray-50 transition-colors group max-w-[240px]"
              >
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-16 h-12 object-cover flex-shrink-0 rounded"
                />
                <p className="text-[11.5px] leading-snug font-bold text-gray-800 group-hover:text-primary transition-colors line-clamp-3">
                  {article.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* ─── MAIN NAV BAR ─── */}
        <div className="news-container flex items-center justify-between h-12">

          {/* Mobile: Logo */}
          <div className="lg:hidden w-36 overflow-hidden">
            <Logo className="flex items-center gap-1 group" imageClassName="h-10 max-w-[200px] object-contain" />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center h-full">
            <ul className="flex items-center h-full">
              {navLinks.map(link => (
                <li key={link.href} className="h-full">
                  <Link
                    href={link.href}
                    className={`flex items-center h-full px-3.5 text-[13.5px] font-bold transition-colors border-b-2 ${isActive(link.href)
                        ? "text-primary border-primary"
                        : "text-gray-700 border-transparent hover:text-primary hover:border-primary/50"
                      }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Utility Buttons */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hidden sm:flex items-center gap-1 text-[13px] font-bold text-gray-600 hover:text-primary transition-colors"
            >
              <Search size={18} />
              <span className="hidden md:inline">খুঁজুন</span>
            </button>

            {/* E-Paper */}
            <Link
              href="/epaper"
              className="hidden md:flex items-center gap-1 text-[13px] font-bold text-gray-600 hover:text-primary transition-colors border-l border-gray-200 pl-3"
            >
              <Newspaper size={16} />
              <span>ই-পেপার</span>
            </Link>

            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className={`hidden md:flex items-center gap-1 px-3 py-1.5 rounded text-sm font-bold border transition-all duration-200 ${translated
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-primary hover:text-primary'
                }`}
              title={translated ? 'বাংলায় ফিরুন' : 'Read in English'}
            >
              <span className="text-xs">🌐</span>
              <span>{translated ? 'বাংলা' : 'EN'}</span>
            </button>

            {/* Login Dropdown */}
            <div className="relative group border-l border-gray-200 pl-3">
              <button
                className="flex items-center gap-1.5 text-[13px] font-bold text-gray-600 hover:text-primary transition-colors py-2"
              >
                <User size={18} />
                <span className="hidden sm:inline">লগইন</span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 before:absolute before:-top-4 before:left-0 before:w-full before:h-4">
                <div className="p-2 flex flex-col gap-1">
                  <Link href="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                    <User size={16} /> প্রোফাইল
                  </Link>
                  <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                     <span className="w-4 h-4 rounded-sm border-2 border-current flex items-center justify-center text-[10px]">⚙</span>
                     ড্যাশবোর্ড
                  </Link>
                </div>
              </div>
            </div>

            {/* Hamburger (Desktop Mega Menu) */}
            <button
              onClick={() => setIsMegaMenuOpen(true)}
              className="hidden lg:flex items-center justify-center w-9 h-9 rounded hover:bg-gray-100 transition-colors text-gray-700 border-l border-gray-200 ml-1 pl-3"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            {/* Hamburger (Mobile Full-Screen) */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded hover:bg-gray-100 transition-colors text-gray-700"
              aria-label="Open mobile menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* ─── INLINE SEARCH BAR ─── */}
        {isSearchOpen && (
          <div className="news-container py-2 border-t border-gray-100 animate-in slide-in-from-top duration-200">
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-2">
              <Search size={16} className="text-gray-400" />
              <input
                autoFocus
                type="text"
                placeholder="সংবাদ খুঁজুন..."
                className="flex-1 bg-transparent text-sm outline-none placeholder-gray-400"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    window.location.href = `/search?q=${(e.target as HTMLInputElement).value}`;
                  }
                }}
              />
              <button onClick={() => setIsSearchOpen(false)}>
                <X size={16} className="text-gray-400 hover:text-gray-600" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ─── MEGA MENU (Desktop) ─── */}
      <MegaMenu isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />

      {/* ─── MOBILE RIGHT-SIDE SLIDING MENU ─── */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[2147483647] lg:hidden">
          {/* Dark Overlay Wrapper */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sliding Menu Panel (Takes 70% width on mobile) */}
          <div className="absolute right-0 top-0 bottom-0 w-[75%] sm:w-[50%] flex flex-col h-full bg-white shadow-2xl animate-in slide-in-from-right duration-300 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50 shrink-0">
              <div className="w-24">
                 <Logo imageClassName="h-8 object-contain" />
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors bg-white shadow-sm border border-gray-100"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 overflow-y-auto custom-scrollbar p-3">
              <ul className="space-y-0.5">
                {navLinks.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between w-full py-3.5 px-3 rounded text-[15px] font-bold transition-colors ${isActive(link.href)
                          ? "bg-primary/5 text-primary border-l-4 border-primary"
                          : "text-gray-800 hover:bg-gray-50 hover:text-primary border-l-4 border-transparent"
                        }`}
                    >
                      {link.name}
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Extra Links */}
              <div className="mt-4 pt-3 border-t border-gray-100 space-y-0.5">
                {[{ name: "ই-পেপার", href: "/epaper" }, { name: "ফটো", href: "/photo" }, { name: "চাকরি", href: "/category/chakri" }].map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between w-full py-3 px-3 rounded text-[14px] font-bold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors border-l-4 border-transparent"
                  >
                    {link.name}
                    <ChevronRight size={16} className="text-gray-400" />
                  </Link>
                ))}
              </div>
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 bg-gray-50 shrink-0 flex flex-col gap-2 border-t border-gray-100">
              <Link
                href="/profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3 rounded-lg bg-white border border-gray-200 text-gray-700 font-bold text-[14px] hover:border-primary hover:text-primary transition-colors shadow-sm"
              >
                <User size={18} />
                লগইন
              </Link>
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center justify-center gap-2 py-3 rounded-lg border font-bold text-[14px] shadow-sm transition-colors ${translated
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-700 border-gray-200 hover:text-primary hover:border-primary'
                  }`}
              >
                <span>🌐</span>
                {translated ? 'বাংলায় ফিরুন' : 'English'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
