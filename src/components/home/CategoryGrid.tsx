import Link from 'next/link';
import OptimizedImage from '@/components/post/OptimizedImage';

interface CategoryItem {
  label: string;
  href: string;
  image: string;
  desc: string;
}

interface CategoryGridProps {
  categories: readonly CategoryItem[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
      {categories.map((cat) => (
        <Link
          key={cat.href}
          href={cat.href}
          className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-neutral-100"
        >
          <OptimizedImage
            src={cat.image}
            alt={cat.label}
            width={400}
            height={533}
            className="group-hover:scale-105 transition-transform duration-500"
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold text-sm sm:text-base">{cat.label}</h3>
            <p className="text-white/70 text-xs mt-0.5">{cat.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
