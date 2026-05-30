import { Outfit, Season, Style, BodyType } from '@/types';

// 1688 search link helper
function link(keyword: string) {
  return `https://s.1688.com/selloffer/offer_search.htm?keywords=${encodeURIComponent(keyword)}`;
}

const OUTFITS: Outfit[] = [
  {
    slug: 'summer-commute-elegant',
    title: '夏季通勤气质搭配：轻熟风的优雅一周',
    description: '炎炎夏日也能保持职场优雅。这套通勤穿搭选用透气面料和柔和色调，让你在办公室和外出会议中都从容自信。',
    coverImage: '/images/outfits/summer-commute-cover.jpg',
    images: ['/images/outfits/summer-commute-1.jpg', '/images/outfits/summer-commute-2.jpg'],
    items: [
      { id: '1', name: '亚麻混纺西装马甲', description: '轻薄透气，夏季办公室空调房必备，修身剪裁不紧绷', image: '/images/items/linen-vest.jpg', costPrice: 68, price: 82, purchaseLink: link('亚麻西装马甲女夏季'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '高腰直筒西裤', description: '垂感面料，显瘦显高，米白色百搭所有上衣', image: '/images/items/white-pants.jpg', costPrice: 58, price: 70, purchaseLink: link('高腰直筒西裤女米白'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '真丝吊带内搭', description: '桑蚕丝面料亲肤舒适，V领设计拉长颈部线条', image: '/images/items/silk-top.jpg', costPrice: 45, price: 54, purchaseLink: link('真丝吊带背心女'), brand: '1688源头厂', source: '1688' },
      { id: '4', name: '尖头低跟凉鞋', description: '4cm粗跟好走不累，杏色百搭各种通勤造型', image: '/images/items/heels.jpg', costPrice: 72, price: 86, purchaseLink: link('尖头粗跟凉鞋女杏色'), brand: '1688源头厂', source: '1688' },
      { id: '5', name: '链条斜挎包', description: '简约设计，容量刚好装下手机和补妆用品', image: '/images/items/chain-bag.jpg', costPrice: 42, price: 50, purchaseLink: link('链条斜挎包女简约'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'summer', style: 'commute', bodyType: 'all',
    occasion: ['办公室', '客户会议', '商务午餐'],
    tags: ['通勤', '夏季', '轻熟风', '气质', '职场'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-25', featured: true,
  },
  {
    slug: 'spring-vintage-garden',
    title: '春日复古文艺风：碎花与牛仔的浪漫邂逅',
    description: '春天就要穿得浪漫。碎花裙搭配牛仔外套，再加一双玛丽珍鞋，漫步公园或咖啡馆都充满文艺气息。',
    coverImage: '/images/outfits/spring-vintage-cover.jpg',
    images: ['/images/outfits/spring-vintage-1.jpg'],
    items: [
      { id: '1', name: '法式碎花连衣裙', description: 'V领收腰设计，轻盈雪纺面料，小碎花图案清新不张扬', image: '/images/items/floral-dress.jpg', costPrice: 55, price: 66, purchaseLink: link('法式碎花连衣裙V领收腰'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '浅色牛仔外套', description: '做旧水洗蓝，宽松版型，春天早晚微凉时披上刚好', image: '/images/items/denim-jacket.jpg', costPrice: 78, price: 94, purchaseLink: link('水洗牛仔外套女宽松'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '玛丽珍单鞋', description: '复古方头设计，搭扣细节精致，酒红色显脚白', image: '/images/items/mary-janes.jpg', costPrice: 63, price: 76, purchaseLink: link('玛丽珍单鞋女复古方头'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'spring', style: 'vintage', bodyType: 'all',
    occasion: ['约会', '逛街', '咖啡馆', '公园散步'],
    tags: ['春季', '复古', '碎花', '文艺', '约会穿搭'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-22', featured: true,
  },
  {
    slug: 'sweet-cool-street-style',
    title: '甜酷女孩街头风：皮衣+纱裙的混搭哲学',
    description: '又甜又酷的冲突感穿搭正流行！硬朗皮衣搭配柔美纱裙，再踩一双马丁靴，回头率满分。',
    coverImage: '/images/outfits/sweet-cool-cover.jpg',
    images: ['/images/outfits/sweet-cool-1.jpg', '/images/outfits/sweet-cool-2.jpg'],
    items: [
      { id: '1', name: '短款黑色皮衣', description: '哑光PU材质，短款设计优化比例，春秋必备单品', image: '/images/items/leather-jacket.jpg', costPrice: 115, price: 138, purchaseLink: link('短款皮衣女黑色PU'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '黑色网纱半身裙', description: '多层网纱蓬松有型，内衬防走光，长度到小腿最细处', image: '/images/items/tulle-skirt.jpg', costPrice: 42, price: 50, purchaseLink: link('网纱半身裙女黑色多层'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '厚底马丁靴', description: '8孔经典款，4cm厚底增高不累脚，橡胶底防滑耐磨', image: '/images/items/martin-boots.jpg', costPrice: 98, price: 118, purchaseLink: link('马丁靴女厚底八孔'), brand: '1688源头厂', source: '1688' },
      { id: '4', name: '银色锁骨链', description: '极简设计，点缀整体造型，给黑色增加亮点', image: '/images/items/necklace.jpg', costPrice: 12, price: 15, purchaseLink: link('锁骨链女银色简约'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'spring', style: 'sweet-cool', bodyType: 'petite',
    occasion: ['逛街', '音乐节', '朋友聚会', '街拍'],
    tags: ['甜酷', '混搭', '皮衣', '纱裙', '街拍'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-20', featured: true,
  },
  {
    slug: 'casual-weekend-brunch',
    title: '周末早午餐穿搭：慵懒而不邋遢的休闲感',
    description: '周末睡到自然醒，约姐妹吃个Brunch。这套搭配舒适又不随便，拍照也很上镜。',
    coverImage: '/images/outfits/casual-brunch-cover.jpg',
    images: ['/images/outfits/casual-brunch-1.jpg'],
    items: [
      { id: '1', name: '宽松针织开衫', description: '棉麻混纺透气不闷汗，落肩设计慵懒随性', image: '/images/items/knit-cardigan.jpg', costPrice: 48, price: 58, purchaseLink: link('针织开衫女宽松棉麻'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '白色纯棉T恤', description: '200g重磅棉，不透不皱，圆领弧度刚好露锁骨', image: '/images/items/white-tee.jpg', costPrice: 18, price: 22, purchaseLink: link('重磅纯棉短袖T恤女白色'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '高腰直筒牛仔裤', description: '复古蓝水洗，修饰腿型，九分长度露脚踝显高', image: '/images/items/straight-jeans.jpg', costPrice: 65, price: 78, purchaseLink: link('高腰直筒牛仔裤女复古蓝'), brand: '1688源头厂', source: '1688' },
      { id: '4', name: '帆布托特包', description: '大容量能装下遮阳伞和水杯，米白色百搭实用', image: '/images/items/canvas-tote.jpg', costPrice: 22, price: 26, purchaseLink: link('帆布托特包女大容量'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'summer', style: 'casual', bodyType: 'all',
    occasion: ['周末', '早午餐', '逛街', '咖啡'],
    tags: ['周末', '休闲', '慵懒', '日常', '百搭'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-18', featured: true,
  },
  {
    slug: 'autumn-commute-layering',
    title: '秋季通勤叠穿：衬衫+马甲+风衣的三层法则',
    description: '秋季温差大，叠穿是职场穿搭的王道。衬衫打底、针织马甲过渡、风衣外搭，脱穿都好看。',
    coverImage: '/images/outfits/autumn-layering-cover.jpg',
    images: ['/images/outfits/autumn-layering-1.jpg'],
    items: [
      { id: '1', name: '卡其色经典风衣', description: '双排扣收腰设计，中长款适合大部分身材，面料挺括有型', image: '/images/items/trench-coat.jpg', costPrice: 145, price: 174, purchaseLink: link('卡其色风衣女中长款双排扣'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: 'V领针织马甲', description: '羊毛混纺温暖不臃肿，V领设计露出衬衫领子层次感', image: '/images/items/knit-vest.jpg', costPrice: 52, price: 62, purchaseLink: link('V领针织马甲女羊毛'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '条纹衬衫', description: '蓝白细条纹清爽干练，纯棉面料亲肤透气', image: '/images/items/stripe-shirt.jpg', costPrice: 38, price: 46, purchaseLink: link('条纹衬衫女蓝白纯棉'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'autumn', style: 'commute', bodyType: 'all',
    occasion: ['办公室', '通勤', '出差', '正式场合'],
    tags: ['秋季', '通勤', '叠穿', '风衣', '职场'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-15', featured: false,
  },
  {
    slug: 'winter-curvy-warm',
    title: '微胖女生冬季显瘦穿搭：A字大衣的魔法',
    description: '谁说微胖不能穿得美？A字版型大衣+H型内搭，视觉上立刻瘦10斤。暖和不臃肿的秘诀全在这。',
    coverImage: '/images/outfits/winter-curvy-cover.jpg',
    images: ['/images/outfits/winter-curvy-1.jpg', '/images/outfits/winter-curvy-2.jpg'],
    items: [
      { id: '1', name: 'A字羊毛大衣', description: '下摆微扩遮住胯部，腰带收腰做出曲线，羊毛含量70%', image: '/images/items/wool-coat.jpg', costPrice: 185, price: 222, purchaseLink: link('A字羊毛大衣女收腰'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '黑色高领毛衣', description: '修身不紧身，领子不勒脖子，螺纹织法显瘦', image: '/images/items/black-turtleneck.jpg', costPrice: 42, price: 50, purchaseLink: link('高领毛衣女黑色修身'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '直筒烟管裤', description: '黑色弹力面料，裤脚微收修饰小腿，高腰设计收腹', image: '/images/items/black-pants.jpg', costPrice: 55, price: 66, purchaseLink: link('烟管裤女黑色高腰'), brand: '1688源头厂', source: '1688' },
      { id: '4', name: '方头短靴', description: '5cm粗跟走路稳，侧拉链穿脱方便，皮面防水', image: '/images/items/ankle-boots.jpg', costPrice: 78, price: 94, purchaseLink: link('方头短靴女粗跟侧拉链'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'winter', style: 'commute', bodyType: 'curvy',
    occasion: ['通勤', '约会', '聚会', '日常'],
    tags: ['冬季', '微胖', '显瘦', 'A字大衣', '保暖'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-12', featured: true,
  },
  {
    slug: 'summer-petite-dress',
    title: '小个子女生夏季穿搭：155cm的显高秘籍',
    description: '小个子穿搭核心就两个字——比例。高腰线+露脚踝+同色系，155也能穿出165的气场。',
    coverImage: '/images/outfits/summer-petite-cover.jpg',
    images: ['/images/outfits/summer-petite-1.jpg'],
    items: [
      { id: '1', name: '短款针织短袖', description: '衣长到肚脐位置，优化上半身比例，多种颜色可选', image: '/images/items/cropped-knit.jpg', costPrice: 28, price: 34, purchaseLink: link('短款针织短袖女'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '高腰A字短裙', description: '裙长40cm显腿长，A字版型遮大腿肉，自带安全裤', image: '/images/items/a-line-skirt.jpg', costPrice: 35, price: 42, purchaseLink: link('高腰A字短裙女'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '一字带凉鞋', description: '裸色延长腿部线条，3cm小跟舒适不累', image: '/images/items/nude-sandals.jpg', costPrice: 48, price: 58, purchaseLink: link('一字带凉鞋女裸色粗跟'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'summer', style: 'casual', bodyType: 'petite',
    occasion: ['约会', '逛街', '日常', '度假'],
    tags: ['小个子', '显高', '夏季', '短裙', '比例'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-10', featured: false,
  },
  {
    slug: 'plus-size-elegant-dinner',
    title: '大码女生的优雅晚宴装：穿出自信与气场',
    description: '大码不是限制，是气场。V领收腰连衣裙+垂坠外套，晚宴场合也能成为焦点。',
    coverImage: '/images/outfits/plus-size-dinner-cover.jpg',
    images: ['/images/outfits/plus-size-dinner-1.jpg'],
    items: [
      { id: '1', name: 'V领收腰连衣裙', description: '弹力雪纺面料，腰部褶皱设计修饰小腹，袖口荷叶边遮手臂', image: '/images/items/v-neck-dress.jpg', costPrice: 75, price: 90, purchaseLink: link('V领收腰连衣裙女大码'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '长款针织开衫', description: '垂坠感面料拉长线条，敞开穿露出内搭连衣裙', image: '/images/items/long-cardigan.jpg', costPrice: 58, price: 70, purchaseLink: link('长款针织开衫女大码'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '猫跟尖头鞋', description: '5cm小猫跟优雅不累，尖头设计延伸脚背线条', image: '/images/items/kitten-heels.jpg', costPrice: 65, price: 78, purchaseLink: link('猫跟尖头鞋女'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'summer', style: 'vintage', bodyType: 'plus-size',
    occasion: ['晚宴', '婚礼', '聚会', '正式场合'],
    tags: ['大码', '优雅', '显瘦', '晚宴', '自信'],
    author: { name: '小雅', avatar: '/images/authors/xiaoya.jpg' },
    publishedAt: '2026-05-08', featured: false,
  },
  {
    slug: 'winter-casual-date',
    title: '冬季约会穿搭：温暖与甜美并存',
    description: '冬天约会不想穿成粽子？羊羔毛外套+针织裙的搭配，既保暖又甜美，他一定想帮你拍照。',
    coverImage: '/images/outfits/winter-date-cover.jpg',
    images: ['/images/outfits/winter-date-1.jpg'],
    items: [
      { id: '1', name: '米白羊羔毛外套', description: '软糯手感，落肩宽松版型，扣起来或敞开都好看', image: '/images/items/shearling-coat.jpg', costPrice: 128, price: 154, purchaseLink: link('羊羔毛外套女米白'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '针织连衣裙', description: '竖条纹织法显瘦，长度到小腿中部，侧开叉方便走路', image: '/images/items/knit-dress.jpg', costPrice: 55, price: 66, purchaseLink: link('针织连衣裙女竖条纹'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '贝雷帽', description: '羊毛材质，米白色呼应外套，增加法式少女感', image: '/images/items/beret.jpg', costPrice: 16, price: 19, purchaseLink: link('贝雷帽女羊毛米白'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'winter', style: 'casual', bodyType: 'all',
    occasion: ['约会', '逛街', '节日'],
    tags: ['冬季', '约会', '甜美', '保暖', '羊毛'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-05', featured: false,
  },
  {
    slug: 'spring-commute-blazer',
    title: '春季通勤西装搭配：不沉闷的职业感',
    description: '告别黑西装白衬衫的刻板印象。彩色西装+同色系内搭，让你在办公室也能穿出春天的气息。',
    coverImage: '/images/outfits/spring-blazer-cover.jpg',
    images: ['/images/outfits/spring-blazer-1.jpg'],
    items: [
      { id: '1', name: '浅蓝直筒西装', description: '天蓝色提亮肤色，直筒版型不挑身材，可成套穿也可拆开搭配', image: '/images/items/blue-blazer.jpg', costPrice: 118, price: 142, purchaseLink: link('直筒西装女浅蓝'), brand: '1688源头厂', source: '1688' },
      { id: '2', name: '白色缎面衬衫', description: '光泽感面料提升质感，小立领设计干练有型', image: '/images/items/satin-shirt.jpg', costPrice: 45, price: 54, purchaseLink: link('缎面衬衫女白色立领'), brand: '1688源头厂', source: '1688' },
      { id: '3', name: '九分烟管裤', description: '同色系搭配延伸视觉，九分长度利落不拖沓', image: '/images/items/cropped-pants.jpg', costPrice: 52, price: 62, purchaseLink: link('九分烟管裤女'), brand: '1688源头厂', source: '1688' },
    ],
    season: 'spring', style: 'commute', bodyType: 'all',
    occasion: ['办公室', '面试', '正式会议'],
    tags: ['春季', '通勤', '西装', '彩色', '职业'],
    author: { name: 'Lina', avatar: '/images/authors/lina.jpg' },
    publishedAt: '2026-05-01', featured: false,
  },
];

export function getAllOutfits(): Outfit[] {
  return OUTFITS.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getFeaturedOutfits(): Outfit[] {
  return OUTFITS.filter((o) => o.featured);
}

export function getOutfitBySlug(slug: string): Outfit | undefined {
  return OUTFITS.find((o) => o.slug === slug);
}

export function getOutfitsByFilters(filters: {
  season?: Season; style?: Style; bodyType?: BodyType;
}): Outfit[] {
  let result = getAllOutfits();
  if (filters.season) result = result.filter((o) => o.season === filters.season);
  if (filters.style) result = result.filter((o) => o.style === filters.style);
  if (filters.bodyType) result = result.filter((o) => o.bodyType === 'all' || o.bodyType === filters.bodyType);
  return result;
}

export function getOutfitsByStyle(style: Style): Outfit[] {
  return getAllOutfits().filter((o) => o.style === style);
}

export function getRelatedOutfits(currentSlug: string, style: Style, limit = 4): Outfit[] {
  return OUTFITS
    .filter((o) => o.slug !== currentSlug && o.style === style)
    .slice(0, limit);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
}
