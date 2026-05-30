import Link from 'next/link';
import type { BreadcrumbItem } from '@/types';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="面包屑导航" className="flex items-center text-sm text-neutral-400 overflow-x-auto whitespace-nowrap">
      <Link href="/" className="hover:text-primary-600 transition-colors">
        首页
      </Link>
      {items.map((item, i) => (
        <span key={item.href} className="flex items-center">
          <svg className="mx-2 shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
          {i === items.length - 1 ? (
            <span className="text-neutral-700 font-medium truncate">{item.label}</span>
          ) : (
            <Link href={item.href} className="hover:text-primary-600 transition-colors truncate">
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
