import OptimizedImage from '@/components/post/OptimizedImage';
import AffiliateButton from '@/components/ui/AffiliateButton';
import type { OutfitItem } from '@/types';

export default function OutfitItemCard({ item, index }: { item: OutfitItem; index: number }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-5 bg-white rounded-xl border border-neutral-100 hover:border-neutral-200 hover:shadow-sm transition-all">
      <div className="relative w-full sm:w-40 h-48 sm:h-40 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
        <OptimizedImage
          src={item.image}
          alt={item.name}
          width={200}
          height={200}
          className="rounded-lg"
          fill
          sizes="(max-width: 640px) 100vw, 160px"
        />
        <span className="absolute top-2 left-2 w-6 h-6 rounded-full bg-primary-500 text-white text-xs font-bold flex items-center justify-center">
          {index + 1}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-neutral-900 text-base">{item.name}</h4>
            {item.brand && (
              <span className="text-xs text-neutral-400 bg-neutral-50 px-2 py-0.5 rounded-full shrink-0">{item.brand}</span>
            )}
          </div>
          <p className="text-sm text-neutral-500 leading-relaxed">{item.description}</p>
        </div>
        <AffiliateButton href={item.purchaseLink} price={item.price} costPrice={item.costPrice} brand={item.brand} source={item.source} />
      </div>
    </div>
  );
}
