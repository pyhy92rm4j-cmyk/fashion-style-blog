import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import OptimizedImage from '@/components/post/OptimizedImage';
import OutfitItemCard from '@/components/outfit/OutfitItemCard';
import OutfitGrid from '@/components/outfit/OutfitGrid';
import { getOutfitBySlug, getRelatedOutfits, getAllOutfits, formatDate } from '@/lib/outfits';
import { SITE } from '@/lib/constants';
import { SEASON_LABELS, STYLE_LABELS, BODY_TYPE_LABELS } from '@/types';

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return getAllOutfits().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const outfit = getOutfitBySlug(params.slug);
  if (!outfit) return { title: '未找到' };

  return {
    title: outfit.title,
    description: outfit.description,
    alternates: { canonical: `${SITE.url}/outfits/${outfit.slug}` },
    keywords: outfit.tags,
    openGraph: {
      title: outfit.title,
      description: outfit.description,
      url: `${SITE.url}/outfits/${outfit.slug}`,
      type: 'article',
      publishedTime: outfit.publishedAt,
      tags: outfit.tags,
      images: [{ url: outfit.coverImage, width: 1200, height: 630, alt: outfit.title }],
      siteName: SITE.name,
      locale: 'zh_CN',
    },
    twitter: { card: 'summary_large_image', title: outfit.title, description: outfit.description, images: [outfit.coverImage] },
  };
}

export default function OutfitDetailPage({ params }: Props) {
  const outfit = getOutfitBySlug(params.slug);
  if (!outfit) notFound();

  const relatedOutfits = getRelatedOutfits(outfit.slug, outfit.style);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Breadcrumb
        items={[
          { label: '穿搭方案', href: '/outfits' },
          { label: STYLE_LABELS[outfit.style], href: `/category/${outfit.style}` },
          { label: outfit.title, href: `/outfits/${outfit.slug}` },
        ]}
      />

      <article className="mt-6 space-y-8">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
              {SEASON_LABELS[outfit.season]}
            </span>
            <span className="px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full">
              {STYLE_LABELS[outfit.style]}
            </span>
            <span className="px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full">
              {BODY_TYPE_LABELS[outfit.bodyType]}
            </span>
            {outfit.occasion.map((o) => (
              <span key={o} className="px-3 py-1 bg-neutral-50 text-neutral-500 text-xs rounded-full">
                {o}
              </span>
            ))}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 leading-tight text-balance">
            {outfit.title}
          </h1>
          <p className="text-base sm:text-lg text-neutral-500 leading-relaxed">
            {outfit.description}
          </p>

          <div className="flex items-center gap-3 pt-2 border-t border-neutral-100">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-300 to-primary-500" />
            <div>
              <p className="text-sm font-medium text-neutral-900">{outfit.author.name}</p>
              <p className="text-xs text-neutral-400">
                <time dateTime={outfit.publishedAt}>{formatDate(outfit.publishedAt)}</time>
              </p>
            </div>
          </div>
        </header>

        {/* Cover image */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100">
          <OptimizedImage
            src={outfit.coverImage}
            alt={outfit.title}
            width={1200}
            height={750}
            priority
            className="rounded-2xl"
            sizes="(max-width: 768px) 100vw, 1000px"
            fill
          />
        </div>

        {/* Extra images */}
        {outfit.images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {outfit.images.map((img, i) => (
              <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
                <OptimizedImage
                  src={img}
                  alt={`${outfit.title} - 图${i + 2}`}
                  width={600}
                  height={450}
                  className="rounded-xl"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  fill
                />
              </div>
            ))}
          </div>
        )}

        {/* Items list */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6">
            穿搭单品清单
            <span className="text-sm font-normal text-neutral-400 ml-3">
              共 {outfit.items.length} 件单品
            </span>
          </h2>
          <div className="space-y-4">
            {outfit.items.map((item, i) => (
              <OutfitItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-100">
          {outfit.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {/* Related outfits */}
      {relatedOutfits.length > 0 && (
        <section className="mt-16 pt-10 border-t border-neutral-200">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6 md:mb-8">
            相关穿搭推荐
          </h2>
          <OutfitGrid outfits={relatedOutfits} />
        </section>
      )}
    </div>
  );
}
