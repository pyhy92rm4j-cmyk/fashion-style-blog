import OutfitCard from './OutfitCard';
import type { Outfit } from '@/types';

export default function OutfitGrid({ outfits }: { outfits: Outfit[] }) {
  if (outfits.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4">🔍</p>
        <p className="text-neutral-400 text-lg">暂无符合条件的穿搭方案</p>
        <p className="text-neutral-300 text-sm mt-2">试试切换筛选条件</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {outfits.map((o, i) => (
        <OutfitCard key={o.slug} outfit={o} priority={i < 6} />
      ))}
    </div>
  );
}
