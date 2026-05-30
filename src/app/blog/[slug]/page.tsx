import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import OptimizedImage from '@/components/post/OptimizedImage';
import BlogGrid from '@/components/blog/BlogGrid';
import { getBlogBySlug, getRelatedBlogs, getAllBlogs } from '@/lib/blogs';
import { formatDate } from '@/lib/outfits';
import { SITE } from '@/lib/constants';

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return getAllBlogs().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogBySlug(params.slug);
  if (!post) return { title: '未找到' };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE.url}/blog/${post.slug}` },
    keywords: post.seoKeywords,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE.url}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      tags: post.tags,
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
      siteName: SITE.name,
      locale: 'zh_CN',
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images: [post.coverImage] },
  };
}

export default function BlogDetailPage({ params }: Props) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = getRelatedBlogs(post.slug);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Breadcrumb
        items={[
          { label: '穿搭博客', href: '/blog' },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <article className="mt-6 space-y-8">
        <header className="space-y-4 md:space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
              {post.category === 'tips' ? '穿搭技巧' : post.category === 'trends' ? '时尚趋势' : post.category === 'basics' ? '基础穿搭' : '季节专题'}
            </span>
            <span className="text-neutral-400">·</span>
            <time dateTime={post.publishedAt} className="text-neutral-500">
              {formatDate(post.publishedAt)}
            </time>
            <span className="text-neutral-400">·</span>
            <span className="text-neutral-500">{post.readingTime} 分钟阅读</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 leading-tight text-balance">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-500 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3 pt-2 border-t border-neutral-100">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-300 to-primary-500" />
            <div>
              <p className="text-sm font-medium text-neutral-900">{post.author.name}</p>
              <p className="text-xs text-neutral-400">时尚博主</p>
            </div>
          </div>
        </header>

        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-100">
          <OptimizedImage
            src={post.coverImage}
            alt={post.title}
            width={1200}
            height={675}
            priority
            className="rounded-2xl"
            sizes="(max-width: 768px) 100vw, 900px"
            fill
          />
        </div>

        <div className="prose prose-neutral max-w-none prose-headings:font-semibold prose-a:text-primary-600 prose-img:rounded-xl text-neutral-700 leading-relaxed text-base sm:text-lg space-y-6">
          <p>
            这里是「{post.title}」的完整文章内容。在实际项目中，这部分内容会来自 CMS
            或 Markdown 文件。你可以在这里详细展开穿搭技巧、搭配要点、单品推荐等。
          </p>

          <h2>核心要点</h2>
          <p>在实际使用时，这里会列出穿搭的核心技巧和注意事项，例如色彩搭配法则、面料选择建议、身材修饰方法等。配合图片和实例，让读者更容易理解和应用。</p>

          <h2>穿搭示范</h2>
          <p>展示具体的穿搭案例，包括各种场合和风格的搭配方案。每套搭配都可以详细说明单品选择的原因和搭配技巧。</p>

          <h2>常见误区</h2>
          <p>指出大家在类似穿搭中容易犯的错误，帮助读者避免踩雷。比如颜色搭配太跳、面料选择不当、比例失调等。</p>

          <h2>总结</h2>
          <p>总结文章的核心穿搭法则，给读者一个清晰的行动指南。可以加上互动引导，鼓励读者在评论区分享自己的穿搭心得。</p>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-100">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
              #{tag}
            </span>
          ))}
        </div>

        {/* SEO keywords hidden but crawlable */}
        <div className="hidden" aria-hidden="true">
          关键词：{post.seoKeywords.join('、')}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mt-16 pt-10 border-t border-neutral-200">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6 md:mb-8">
            相关文章
          </h2>
          <BlogGrid posts={relatedPosts} />
        </section>
      )}
    </div>
  );
}
