import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex mb-6 text-xs lg:text-sm text-gray-500 font-medium overflow-x-auto no-scrollbar whitespace-nowrap py-1">
      <ul className="flex items-center gap-2">
        <li>
          <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
            <Home size={14} />
            <span>প্রচ্ছদ</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <ChevronRight size={12} className="text-gray-300" />
            {item.href ? (
              <Link href={item.href} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-900 font-bold">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
