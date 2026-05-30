'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { SEASON_FILTERS, STYLE_FILTERS, BODY_TYPE_FILTERS } from '@/lib/constants';

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSeason = searchParams.get('season') || '';
  const currentStyle = searchParams.get('style') || '';
  const currentBodyType = searchParams.get('bodyType') || '';

  function updateFilters(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/outfits?${params.toString()}`);
  }

  const filterSection = (
    title: string,
    items: readonly { value: string; label: string }[],
    currentValue: string,
    paramKey: string,
  ) => (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.value}
            onClick={() => updateFilters(paramKey, item.value)}
            className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
              currentValue === item.value
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      {filterSection('季节', SEASON_FILTERS, currentSeason, 'season')}
      {filterSection('风格', STYLE_FILTERS, currentStyle, 'style')}
      {filterSection('身材', BODY_TYPE_FILTERS, currentBodyType, 'bodyType')}
    </div>
  );
}
