import BlogCard from './BlogCard';
import type { BlogPost } from '@/types';

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-neutral-400 text-lg">暂无相关文章</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {posts.map((p, i) => (
        <BlogCard key={p.slug} post={p} priority={i < 3} />
      ))}
    </div>
  );
}
