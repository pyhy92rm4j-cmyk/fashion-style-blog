import { MetadataRoute } from 'next';
import { getAllOutfits } from '@/lib/outfits';
import { getAllBlogs } from '@/lib/blogs';
import { SITE } from '@/lib/constants';
import { STYLE_LABELS, SEASON_LABELS } from '@/types';

export default function sitemap(): MetadataRoute.Sitemap {
  const outfits = getAllOutfits();
  const blogs = getAllBlogs();

  // Static pages
  const statics: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${SITE.url}/outfits`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE.url}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE.url}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  ];

  // Outfit detail pages
  const outfitPages: MetadataRoute.Sitemap = outfits.map((o) => ({
    url: `${SITE.url}/outfits/${o.slug}`,
    lastModified: new Date(o.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Blog post pages
  const blogPages: MetadataRoute.Sitemap = blogs.map((b) => ({
    url: `${SITE.url}/blog/${b.slug}`,
    lastModified: new Date(b.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Category pages (style + season combinations)
  const categoryPages: MetadataRoute.Sitemap = [];
  for (const style of Object.keys(STYLE_LABELS)) {
    categoryPages.push({
      url: `${SITE.url}/category/${style}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    });
    for (const season of Object.keys(SEASON_LABELS)) {
      categoryPages.push({
        url: `${SITE.url}/category/${style}/${season}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.5,
      });
    }
  }

  return [...statics, ...outfitPages, ...blogPages, ...categoryPages];
}
