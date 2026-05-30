import { Metadata } from 'next';
import Breadcrumb from '@/components/ui/Breadcrumb';
import BlogGrid from '@/components/blog/BlogGrid';
import { getAllBlogs } from '@/lib/blogs';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: '穿搭博客',
  description: '穿搭技巧、时尚趋势、基础穿搭知识。用优质内容帮你找到最适合自己的穿搭风格，提升衣品和自信。',
  alternates: { canonical: `${SITE.url}/blog` },
  openGraph: {
    title: `穿搭博客 | ${SITE.name}`,
    description: '穿搭技巧、时尚趋势、基础穿搭知识。帮你找到最适合自己的穿搭风格。',
    url: `${SITE.url}/blog`,
    images: [{ url: SITE.defaultImage, width: 1200, height: 630 }],
    siteName: SITE.name,
    locale: 'zh_CN',
  },
};

export default function BlogPage() {
  const blogs = getAllBlogs();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8 md:mb-12">
        <Breadcrumb items={[{ label: '穿搭博客', href: '/blog' }]} />
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mt-4 mb-2">
          穿搭博客
        </h1>
        <p className="text-neutral-500">
          穿搭技巧、趋势解读、单品推荐。学穿搭，看这里就够了。
        </p>
      </header>

      <BlogGrid posts={blogs} />
    </div>
  );
}
