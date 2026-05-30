import { BlogPost } from '@/types';

const BLOGS: BlogPost[] = [
  {
    slug: 'curvy-summer-hide-fat',
    title: '微胖女生夏季遮肉穿搭指南：显瘦10斤的搭配技巧',
    excerpt: '夏天来了，微胖女生最烦恼的就是怎么穿才能显瘦又不热。本文分享6个遮肉核心技巧，让你这个夏天自信出街。',
    content: '',
    coverImage: '/images/blogs/curvy-summer-cover.jpg',
    category: 'tips',
    tags: ['微胖', '夏季', '显瘦', '遮肉', '穿搭技巧'],
    seoKeywords: ['微胖女生穿搭', '夏季遮肉', '显瘦搭配', '微胖显瘦', '夏天怎么穿显瘦'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-28', readingTime: 8,
  },
  {
    slug: 'capsule-wardrobe-2026',
    title: '2026胶囊衣橱清单：30件单品搞定一年四季',
    excerpt: '极简主义不是少买，而是买对。本文学会如何用30件基础单品搭配出一年四季的所有造型，省钱又省心。',
    content: '',
    coverImage: '/images/blogs/capsule-wardrobe-cover.jpg',
    category: 'basics',
    tags: ['胶囊衣橱', '极简', '基础款', '搭配', '省钱'],
    seoKeywords: ['胶囊衣橱', '极简穿搭', '基础款搭配', '一衣多穿', '少买衣服'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-25', readingTime: 12,
  },
  {
    slug: '2026-summer-color-trend',
    title: '2026夏季流行色趋势：这5个颜色将刷爆街头',
    excerpt: '从Pantone流行色到时装周秀场，盘点2026夏季最值得关注的5个流行色，以及它们的日常穿搭方案。',
    content: '',
    coverImage: '/images/blogs/summer-color-cover.jpg',
    category: 'trends',
    tags: ['流行色', '夏季', '趋势', '色彩搭配', '2026'],
    seoKeywords: ['2026流行色', '夏季流行色', '流行色穿搭', '今年流行什么颜色', '色彩搭配'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-22', readingTime: 6,
  },
  {
    slug: 'petite-girl-proportion-tips',
    title: '小个子女生比例穿搭法：155cm穿出170cm的既视感',
    excerpt: '不是身高问题，是比例问题。掌握高腰线、同色系、露脚踝三大核心法则，小个子也能穿出超模比例。',
    content: '',
    coverImage: '/images/blogs/petite-proportion-cover.jpg',
    category: 'tips',
    tags: ['小个子', '比例', '显高', '穿搭技巧', '矮个子穿搭'],
    seoKeywords: ['小个子穿搭', '矮个子怎么穿', '显高搭配', '155cm穿搭', '小个子女生'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-20', readingTime: 7,
  },
  {
    slug: 'commute-wardrobe-essential',
    title: '职场新人通勤衣橱必备：一周五天不重样的搭配方案',
    excerpt: '刚入职不知道怎么穿？从面试到日常通勤，10件单品搞定一周五天的职场造型，得体又时髦。',
    content: '',
    coverImage: '/images/blogs/commute-essential-cover.jpg',
    category: 'basics',
    tags: ['通勤', '职场', '新人', '搭配方案', 'OL穿搭'],
    seoKeywords: ['职场穿搭', '通勤穿搭', '上班怎么穿', '职场新人穿搭', 'OL搭配'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-18', readingTime: 10,
  },
  {
    slug: 'spring-autumn-layering-art',
    title: '春秋叠穿的艺术：温度与风度兼得的万能公式',
    excerpt: '春秋季温差大，叠穿是最聪明的解决方案。学会「内紧外松、内短外长」的叠穿法则，轻松应对一天四季。',
    content: '',
    coverImage: '/images/blogs/layering-art-cover.jpg',
    category: 'seasonal',
    tags: ['叠穿', '春秋', '温差', '层次感', '万能公式'],
    seoKeywords: ['叠穿技巧', '春秋穿搭', '温差穿搭', '叠穿搭配', '层次感穿搭'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-15', readingTime: 6,
  },
  {
    slug: 'accessories-elevate-look',
    title: '配饰的力量：100元的配饰能让1000元的衣服看起来像10000元',
    excerpt: '同一件基础款，加对配饰立刻气质翻倍。教你用项链、耳环、丝巾、腰带4件配饰提升整体穿搭质感。',
    content: '',
    coverImage: '/images/blogs/accessories-power-cover.jpg',
    category: 'tips',
    tags: ['配饰', '提升质感', '项链', '丝巾', '省钱'],
    seoKeywords: ['配饰搭配', '穿搭提升质感', '配饰推荐', '显贵的穿搭', '平价穿搭'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-12', readingTime: 5,
  },
  {
    slug: 'summer-fabric-guide',
    title: '夏季面料选择指南：穿对材质才能凉快又有型',
    excerpt: '夏天穿什么面料最凉快？棉、麻、真丝、天丝……不同面料的优缺点全面解析，帮你选对夏季单品。',
    content: '',
    coverImage: '/images/blogs/fabric-guide-cover.jpg',
    category: 'seasonal',
    tags: ['面料', '夏季', '透气', '凉快', '材质'],
    seoKeywords: ['夏季面料', '夏天穿什么凉快', '透气面料', '棉麻真丝', '夏季衣物材质'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-08', readingTime: 7,
  },
];

export function getAllBlogs(): BlogPost[] {
  return BLOGS.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOGS.find((b) => b.slug === slug);
}

export function getBlogsByCategory(category: BlogPost['category']): BlogPost[] {
  return BLOGS.filter((b) => b.category === category);
}

export function getRelatedBlogs(currentSlug: string, limit = 3): BlogPost[] {
  return BLOGS.filter((b) => b.slug !== currentSlug).slice(0, limit);
}
