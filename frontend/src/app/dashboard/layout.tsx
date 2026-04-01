"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Layers, 
  Users, 
  Tag, 
  BarChart3, 
  Settings, 
  LogOut,
  Bell,
  Search,
  ExternalLink
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { label: "ড্যাশবোর্ড", href: "/dashboard", icon: LayoutDashboard },
    { label: "সংবাদ ব্যবস্থাপনা", href: "/dashboard/articles", icon: FileText },
    { label: "বিভাগ", href: "/dashboard/categories", icon: Layers },
    { label: "লেখক", href: "/dashboard/authors", icon: Users },
    { label: "ট্যাগ", href: "/dashboard/tags", icon: Tag },
    { label: "অ্যানালিটিক্স", href: "/dashboard/analytics", icon: BarChart3 },
    { label: "সেটিংস", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50  transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-72 bg-white  border-r border-gray-100  flex flex-col transition-colors">
        <div className="p-8 border-b border-gray-50 ">
          <Link href="/" className="flex flex-col">
            <h2 className="text-xl font-serif font-black tracking-tighter uppercase">
              Protidin <span className="text-primary italic">Shokal</span>
            </h2>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-1">কন্ট্রোল প্যানেল</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-gray-500 hover:bg-gray-50  hover:text-gray-900 "
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 mt-auto">
          <Link 
            href="/"
            className="flex items-center justify-center gap-2 w-full py-3 bg-gray-100  rounded-xl text-xs font-bold text-gray-600  hover:bg-gray-200  transition-colors"
          >
            <ExternalLink size={14} />
            মূল ওয়েবসাইট দেখুন
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-20 bg-white  border-b border-gray-100  flex items-center justify-between px-8 shrink-0 transition-colors">
          <div className="relative w-96 max-w-full">
            <Search className="absolute left-4 top-3 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="সার্চ করুন..." 
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50  border-none rounded-xl text-xs focus:ring-1 focus:ring-primary outline-none transition-all" 
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-gray-400 hover:text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <div className="h-6 w-px bg-gray-100 " />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-black ">Admin User</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase">Super Admin</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
