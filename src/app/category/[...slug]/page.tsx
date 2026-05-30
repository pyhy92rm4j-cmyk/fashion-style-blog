import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import OutfitGrid from '@/components/outfit/OutfitGrid';
import { getOutfitsByStyle, getAllOutfits } from '@/lib/outfits';
import { SITE } from '@/lib/constants';
import { STYLE_LABELS, SEASON_LABELS, BODY_TYPE_LABELS, type Style, type Season, type BodyType } from '@/types';

interface Props { params: { slug: string[] } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const parts = params.slug;
  const labels = parts.map((slug) => {
    if (slug in STYLE_LABELS) return STYLE_LABELS[slug as Style];
    if (slug in SEASON_LABELS) return SEASON_LABELS[slug as Season];
    if (slug in BODY_TYPE_LABELS) return BODY_TYPE_LABELS[slug as BodyType];
    return slug;
  });

  const title = labels.join(' · ');
  return {
    title,
    description: `浏览${title}相关穿搭方案，获取完整单品搭配灵感。`,
    alternates: { canonical: `${SITE.url}/category/${parts.join('/')}` },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description: `浏览${title}相关穿搭方案。`,
      siteName: SITE.name,
      locale: 'zh_CN',
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const parts = params.slug;
  const style = parts[0] as Style | undefined;

  // Build breadcrumb: Women > Style > Season/BodyType
  const breadcrumbItems = [{ label: '穿搭方案', href: '/outfits' }];
  const labels: string[] = [];

  parts.forEach((slug, i) => {
    let label = '';
    if (slug in STYLE_LABELS) label = STYLE_LABELS[slug as Style];
    else if (slug in SEASON_LABELS) label = SEASON_LABELS[slug as Season];
    else if (slug in BODY_TYPE_LABELS) label = BODY_TYPE_LABELS[slug as BodyType];
    else label = slug;

    labels.push(label);
    breadcrumbItems.push({
      label,
      href: `/category/${parts.slice(0, i + 1).join('/')}`,
    });
  });

  // Filter outfits by style if specified
  let outfits = getAllOutfits();
  if (style && style in STYLE_LABELS) {
    outfits = getOutfitsByStyle(style);
  }

  // Further filter by season or body type if in URL
  const seasonSlug = parts.find((s) => s in SEASON_LABELS) as Season | undefined;
  const bodySlug = parts.find((s) => s in BODY_TYPE_LABELS) as BodyType | undefined;

  if (seasonSlug) {
    outfits = outfits.filter((o) => o.season === seasonSlug);
  }
  if (bodySlug) {
    outfits = outfits.filter((o) => o.bodyType === 'all' || o.bodyType === bodySlug);
  }

  if (outfits.length === 0 && !style) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8 md:mb-12">
        <Breadcrumb items={breadcrumbItems} />
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mt-4 mb-2">
          {labels.join(' · ')}
        </h1>
        <p className="text-neutral-500">
          共 {outfits.length} 套穿搭方案
          {seasonSlug && ` · ${SEASON_LABELS[seasonSlug]}`}
          {bodySlug && ` · ${BODY_TYPE_LABELS[bodySlug]}`}
        </p>
      </header>

      <OutfitGrid outfits={outfits} />

      {/* Sub-navigation chips for deeper filtering */}
      {!seasonSlug && !bodySlug && (
        <div className="mt-12 pt-8 border-t border-neutral-100">
          <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-4">继续筛选</h3>
          <div className="flex flex-wrap gap-3">
            {(['spring', 'summer', 'autumn', 'winter'] as Season[]).map((s) => (
              <a
                key={s}
                href={`/category/${parts.join('/')}/${s}`}
                className="px-4 py-2 bg-neutral-50 text-neutral-600 text-sm rounded-full hover:bg-primary-50 hover:text-primary-700 transition-colors"
              >
                {SEASON_LABELS[s]}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
