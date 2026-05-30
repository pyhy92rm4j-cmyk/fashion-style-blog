import Link from 'next/link';
import OptimizedImage from '@/components/post/OptimizedImage';
import { formatDate } from '@/lib/outfits';
import type { BlogPost } from '@/types';

export default function BlogCard({ post, priority = false }: { post: BlogPost; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-neutral-100 mb-4">
          <OptimizedImage
            src={post.coverImage}
            alt={post.title}
            width={600}
            height={375}
            priority={priority}
            className="group-hover:scale-105 transition-transform duration-500 rounded-xl"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span className="px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full font-medium">
              {post.category === 'tips' ? '穿搭技巧' : post.category === 'trends' ? '时尚趋势' : post.category === 'basics' ? '基础穿搭' : '季节专题'}
            </span>
            <span>·</span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span>·</span>
            <span>{post.readingTime} 分钟阅读</span>
          </div>

          <h3 className="text-base sm:text-lg font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>

          <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs text-neutral-400 bg-neutral-50 px-2 py-0.5 rounded">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
