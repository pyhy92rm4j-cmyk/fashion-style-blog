import Link from 'next/link';
import OptimizedImage from '@/components/post/OptimizedImage';
import { formatDate } from '@/lib/outfits';
import { SEASON_LABELS, STYLE_LABELS } from '@/types';
import type { Outfit } from '@/types';

export default function OutfitCard({ outfit, priority = false }: { outfit: Outfit; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/outfits/${outfit.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-100 mb-4">
          <OptimizedImage
            src={outfit.coverImage}
            alt={outfit.title}
            width={600}
            height={800}
            priority={priority}
            className="group-hover:scale-105 transition-transform duration-500 rounded-xl"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-neutral-700 text-xs font-medium rounded-full">
              {SEASON_LABELS[outfit.season]}
            </span>
            <span className="px-2.5 py-1 bg-primary-500/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
              {STYLE_LABELS[outfit.style]}
            </span>
          </div>
          {outfit.items.length > 0 && (
            <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-neutral-600 text-xs rounded-full">
              {outfit.items.length} 件单品
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-2 leading-snug">
            {outfit.title}
          </h3>
          <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed">
            {outfit.description}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 shrink-0" />
            <span className="text-xs text-neutral-500">{outfit.author.name}</span>
            <span className="text-xs text-neutral-300">·</span>
            <time dateTime={outfit.publishedAt} className="text-xs text-neutral-400">
              {formatDate(outfit.publishedAt)}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}
