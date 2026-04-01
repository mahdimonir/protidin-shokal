import Link from "next/link";
import { Facebook, Youtube, Mail, Phone } from "lucide-react";
import XIcon from "@/components/icons/XIcon";
import { Logo } from "@/components/shared/Logo";

export const Footer = () => {
  return (
    <footer className="bg-[#fafafa] text-gray-600 pt-12 pb-6 border-t border-gray-200">
      <div className="news-container">
        {/* Main columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-gray-200">

          {/* Col 1: Brand */}
          <div className="lg:col-span-2">
            <Logo className="flex items-center gap-1.5 group mb-4" />
            <p className="text-sm leading-relaxed text-gray-500 mb-5 max-w-xs">
              প্রতিদিন সকাল একটি আধুনিক ডিজিটাল নিউজ প্ল্যাটফর্ম। আমরা বস্তুনিষ্ঠ, দ্রুত এবং নির্ভরযোগ্য সংবাদ পরিবেশনে প্রতিশ্রুতিবদ্ধ।
            </p>
            {/* Social */}
            <div className="flex items-center gap-4">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Youtube, href: "#", label: "YouTube" },
                { icon: XIcon, href: "#", label: "X" },
              ].map(({ icon: Icon, href, label }) => (
                <Link key={label} href={href} aria-label={label} className="w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Col 2: Important Links */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">গুরুত্বপূর্ণ লিংক</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "সর্বশেষ", href: "/latest" },
                { name: "চাকরি", href: "/chakri" },
                { name: "জীবনযাপন", href: "/jibonjapon" },
                { name: "ভিডিও", href: "/video" },
                { name: "ফটো", href: "/photo" },
              ].map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-primary transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legals */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">প্রতিষ্ঠান</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "আমাদের সম্পর্কে", href: "/about" },
                { name: "গোপনীয়তা নীতি", href: "/privacy" },
                { name: "ব্যবহারের শর্ত", href: "/terms" },
                { name: "বিজ্ঞাপন দিন", href: "/advertise" },
              ].map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-primary transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">যোগাযোগ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-500">info@protidinshokal.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-gray-500">+৮৮০ ১৭১২-৩৪৫৬৭৮</span>
              </li>
              <li className="text-xs text-gray-400 leading-relaxed pt-1">
                কাওরান বাজার, ঢাকা-১২১৫, বাংলাদেশ
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col md:flex-row justify-center items-center text-xs text-gray-400 py-4 border-t border-gray-100 gap-1.5 md:gap-3">
          <p>© {new Date().getFullYear()} প্রতিদিন সকাল। সর্বস্বত্ব সংরক্ষিত।</p>
          <span className="hidden md:inline">·</span>
          <p className="flex items-center gap-1">
            Developed by
            <a
              href="https://moniruzzaman-mahdi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-gray-500 hover:text-primary transition-colors"
              title="Web Developer"
            >
              MAHDI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
