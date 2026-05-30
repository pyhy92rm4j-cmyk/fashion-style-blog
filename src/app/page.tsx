import Link from 'next/link';
import TrendingCarousel from '@/components/home/TrendingCarousel';
import CategoryGrid from '@/components/home/CategoryGrid';
import NewsletterForm from '@/components/home/NewsletterForm';
import OutfitGrid from '@/components/outfit/OutfitGrid';
import BlogGrid from '@/components/blog/BlogGrid';
import { getFeaturedOutfits, getAllOutfits } from '@/lib/outfits';
import { getAllBlogs } from '@/lib/blogs';
import { HOME_CATEGORIES } from '@/lib/constants';

export default function Home() {
  const featured = getFeaturedOutfits();
  const latestOutfits = getAllOutfits().slice(0, 6);
  const latestBlogs = getAllBlogs().slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 md:space-y-20">
      <TrendingCarousel outfits={featured} />

      {/* Quick category entry */}
      <section>
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">按风格浏览</h2>
          <Link href="/outfits" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            全部穿搭 →
          </Link>
        </div>
        <CategoryGrid categories={HOME_CATEGORIES} />
      </section>

      {/* Latest outfits */}
      <section>
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">最新穿搭方案</h2>
          <Link href="/outfits" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            查看更多 →
          </Link>
        </div>
        <OutfitGrid outfits={latestOutfits} />
      </section>

      {/* Blog preview for SEO */}
      <section>
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">穿搭博客</h2>
          <Link href="/blog" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            全部文章 →
          </Link>
        </div>
        <BlogGrid posts={latestBlogs} />
      </section>

      <NewsletterForm />
    </div>
  );
}
