export interface OutfitItem {
  id: string;
  name: string;
  description: string;
  image: string;
  costPrice: number;
  price: number;
  purchaseLink: string;
  brand?: string;
  source?: '1688' | 'taobao' | 'other';
}

export interface Outfit {
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  images: string[];
  items: OutfitItem[];
  season: Season;
  style: Style;
  bodyType: BodyType;
  occasion: string[];
  tags: string[];
  author: { name: string; avatar: string };
  publishedAt: string;
  featured: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: 'tips' | 'trends' | 'basics' | 'seasonal';
  tags: string[];
  seoKeywords: string[];
  author: { name: string; avatar: string };
  publishedAt: string;
  readingTime: number;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  count: number;
}

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type Style = 'commute' | 'casual' | 'vintage' | 'sweet-cool';
export type BodyType = 'petite' | 'curvy' | 'plus-size' | 'all';

export const SEASON_LABELS: Record<Season, string> = {
  spring: '春季', summer: '夏季', autumn: '秋季', winter: '冬季',
};

export const STYLE_LABELS: Record<Style, string> = {
  commute: '通勤穿搭', casual: '休闲日常', vintage: '复古文艺', 'sweet-cool': '甜酷风',
};

export const BODY_TYPE_LABELS: Record<BodyType, string> = {
  petite: '小个子', curvy: '微胖女生', 'plus-size': '大码女生', all: '所有身材',
};

export interface BreadcrumbItem {
  label: string;
  href: string;
}
