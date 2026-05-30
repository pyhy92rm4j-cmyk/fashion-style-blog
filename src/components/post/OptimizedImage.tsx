'use client';

import Image from 'next/image';
import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fill?: boolean;
  quality?: number;
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  fill = false,
  quality = 85,
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(!priority);

  // Separate transform/animation classes (for wrapper) from visual classes (for image)
  const transformClasses = className.match(/\S*(?:scale|transform|transition|duration|group-hover)\S*/g)?.join(' ') || '';
  const imageClasses = className.replace(/\S*(?:scale|transform|transition|duration|group-hover)\S*/g, '').trim();

  const imgEl = (
    <Image
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      priority={priority}
      quality={quality}
      sizes={sizes}
      style={fill ? { objectFit: 'cover' } : undefined}
      className={`${fill ? 'absolute inset-0' : ''} ${
        isLoading ? 'opacity-0' : 'opacity-100'
      } ${fill ? imageClasses : `${transformClasses} ${imageClasses}`}`}
      onLoad={() => setIsLoading(false)}
    />
  );

  if (fill) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${transformClasses}`}
      >
        <div
          className={`absolute inset-0 bg-neutral-200 animate-pulse transition-opacity duration-500 ${
            isLoading ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {imgEl}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`} style={{ width: 'auto', height: 'auto' }}>
      <div
        className={`bg-neutral-200 animate-pulse rounded-lg transition-opacity duration-500 ${
          isLoading ? 'opacity-100 absolute inset-0' : 'opacity-0 hidden'
        }`}
        style={{ width, height }}
      />
      {imgEl}
    </div>
  );
}
