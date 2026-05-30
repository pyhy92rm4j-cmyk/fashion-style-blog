'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import OptimizedImage from '@/components/post/OptimizedImage';
import type { Outfit } from '@/types';
import { formatDate } from '@/lib/outfits';

interface TrendingCarouselProps {
  outfits: Outfit[];
}

export default function TrendingCarousel({ outfits }: TrendingCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % outfits.length);
  }, [outfits.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + outfits.length) % outfits.length);
  }, [outfits.length]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  if (outfits.length === 0) return null;

  const outfit = outfits[current];

  return (
    <section
      className="relative overflow-hidden rounded-2xl bg-neutral-900"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="relative aspect-[16/9] md:aspect-[21/9]">
        <OptimizedImage
          src={outfit.coverImage}
          alt={outfit.title}
          width={1400}
          height={600}
          priority
          className="transition-opacity duration-700"
          sizes="100vw"
          fill
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-14">
          <div className="max-w-xl space-y-3 sm:space-y-4">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full uppercase tracking-wider">
              本周热门
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              <Link href={`/outfits/${outfit.slug}`} className="hover:text-primary-200 transition-colors">
                {outfit.title}
              </Link>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 line-clamp-2 leading-relaxed">
              {outfit.description}
            </p>
            <div className="flex items-center gap-3 text-sm text-neutral-400">
              <span>{outfit.author.name}</span>
              <span>·</span>
              <time dateTime={outfit.publishedAt}>{formatDate(outfit.publishedAt)}</time>
              <Link
                href={`/outfits/${outfit.slug}`}
                className="ml-2 inline-flex items-center gap-1 px-4 py-1.5 bg-white/90 text-neutral-900 text-xs font-medium rounded-full hover:bg-white transition-colors"
              >
                查看详情 →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-colors"
        aria-label="上一张"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-colors"
        aria-label="下一张"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 right-6 sm:right-10 flex gap-2">
        {outfits.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`第 ${i + 1} 张`}
          />
        ))}
      </div>
    </section>
  );
}
