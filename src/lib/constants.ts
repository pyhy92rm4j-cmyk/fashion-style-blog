export const SITE = {
  name: '潮流穿搭志',
  url: 'https://fashion-style-blog.vercel.app',
  description: '每日更新实用穿搭方案与时尚灵感。按季节、风格、身材精准推荐，找到属于你的穿搭风格。',
  defaultImage: '/images/og-default.jpg',
  locale: 'zh_CN',
} as const;

export const NAV_LINKS = [
  { label: '首页', href: '/' },
  { label: '穿搭方案', href: '/outfits' },
  { label: '穿搭博客', href: '/blog' },
  { label: '关于我', href: '/about' },
] as const;

export const HOME_CATEGORIES = [
  { label: '通勤穿搭', href: '/category/commute', image: '/images/categories/commute.jpg', desc: '职场时髦精' },
  { label: '休闲日常', href: '/category/casual', image: '/images/categories/casual.jpg', desc: '舒适也好看' },
  { label: '复古文艺', href: '/category/vintage', image: '/images/categories/vintage.jpg', desc: '时光里的美' },
  { label: '甜酷风', href: '/category/sweet-cool', image: '/images/categories/sweet-cool.jpg', desc: '又甜又飒' },
] as const;

export const SEASON_FILTERS = [
  { value: 'spring', label: '🌿 春季' },
  { value: 'summer', label: '☀️ 夏季' },
  { value: 'autumn', label: '🍂 秋季' },
  { value: 'winter', label: '❄️ 冬季' },
] as const;

export const STYLE_FILTERS = [
  { value: 'commute', label: '通勤' },
  { value: 'casual', label: '休闲' },
  { value: 'vintage', label: '复古' },
  { value: 'sweet-cool', label: '甜酷' },
] as const;

export const BODY_TYPE_FILTERS = [
  { value: 'petite', label: '小个子' },
  { value: 'curvy', label: '微胖' },
  { value: 'plus-size', label: '大码' },
] as const;
