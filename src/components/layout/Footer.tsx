import Link from 'next/link';
import { SITE } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-xl font-bold text-white">
              {SITE.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              {SITE.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">快速导航</h3>
            <ul className="space-y-2.5">
              <li><Link href="/outfits" className="text-sm hover:text-white transition-colors">穿搭方案</Link></li>
              <li><Link href="/blog" className="text-sm hover:text-white transition-colors">穿搭博客</Link></li>
              <li><Link href="/about" className="text-sm hover:text-white transition-colors">关于我</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">风格分类</h3>
            <ul className="space-y-2.5">
              <li><Link href="/category/commute" className="text-sm hover:text-white transition-colors">通勤穿搭</Link></li>
              <li><Link href="/category/casual" className="text-sm hover:text-white transition-colors">休闲日常</Link></li>
              <li><Link href="/category/vintage" className="text-sm hover:text-white transition-colors">复古文艺</Link></li>
              <li><Link href="/category/sweet-cool" className="text-sm hover:text-white transition-colors">甜酷风</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">关注我</h3>
            <p className="text-sm leading-relaxed text-neutral-400 mb-3">
              每日分享实用穿搭方案和时尚灵感，找到属于你的风格。
            </p>
            <div className="flex gap-4">
              <span className="text-xs text-neutral-400">📕 小红书</span>
              <span className="text-xs text-neutral-400">📱 微博</span>
              <span className="text-xs text-neutral-400">💬 公众号</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-neutral-500">
            穿搭图片仅供展示，购买链接可替换为你的分销链接
          </p>
        </div>
      </div>
    </footer>
  );
}
