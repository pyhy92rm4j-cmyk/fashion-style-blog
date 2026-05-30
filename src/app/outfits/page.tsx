import { Metadata } from 'next';
import { Suspense } from 'react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FilterBar from '@/components/ui/FilterBar';
import OutfitGrid from '@/components/outfit/OutfitGrid';
import { getOutfitsByFilters } from '@/lib/outfits';
import { SITE } from '@/lib/constants';
import type { Season, Style, BodyType } from '@/types';

export const metadata: Metadata = {
  title: '穿搭方案',
  description: '按季节、风格、身材精准筛选穿搭方案。每套搭配包含完整单品信息和购买链接，一键复刻整套造型。',
  alternates: { canonical: `${SITE.url}/outfits` },
  openGraph: {
    title: `穿搭方案 | ${SITE.name}`,
    description: '按季节、风格、身材精准筛选穿搭方案。每套搭配包含完整单品信息和购买链接。',
    url: `${SITE.url}/outfits`,
    images: [{ url: SITE.defaultImage, width: 1200, height: 630 }],
    siteName: SITE.name,
    locale: 'zh_CN',
  },
};

interface Props {
  searchParams: { season?: string; style?: string; bodyType?: string };
}

export default function OutfitsPage({ searchParams }: Props) {
  const outfits = getOutfitsByFilters({
    season: searchParams.season as Season | undefined,
    style: searchParams.style as Style | undefined,
    bodyType: searchParams.bodyType as BodyType | undefined,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <Breadcrumb items={[{ label: '穿搭方案', href: '/outfits' }]} />
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mt-4 mb-2">
          穿搭方案
        </h1>
        <p className="text-neutral-500">
          按季节、风格、身材筛选，找到适合你的完整穿搭方案
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[240px_1fr] gap-10">
        <aside className="mb-8 lg:mb-0">
          <div className="lg:sticky lg:top-24 bg-neutral-50 rounded-xl p-5">
            <Suspense fallback={<div className="h-48" />}>
              <FilterBar />
            </Suspense>
          </div>
        </aside>

        <main>
          {searchParams.season || searchParams.style || searchParams.bodyType ? (
            <p className="text-sm text-neutral-400 mb-6">
              找到 {outfits.length} 套相关穿搭
              {(searchParams.season || searchParams.style || searchParams.bodyType) && (
                <span> · 筛选条件：
                  {[searchParams.season, searchParams.style, searchParams.bodyType]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              )}
            </p>
          ) : null}
          <OutfitGrid outfits={outfits} />
        </main>
      </div>
    </div>
  );
}
