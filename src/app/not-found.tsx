import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '页面未找到',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
      <p className="text-7xl md:text-9xl font-bold text-neutral-100">404</p>
      <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 mt-4 mb-3">
        页面未找到
      </h1>
      <p className="text-neutral-500 max-w-md mx-auto mb-8">
        你访问的页面可能已被移除或不存在。返回首页继续浏览最新穿搭灵感。
      </p>
      <Link
        href="/"
        className="inline-block px-6 py-3 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
      >
        返回首页
      </Link>
    </div>
  );
}
