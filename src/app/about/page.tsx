import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: '关于我',
  description: '了解潮流穿搭志背后的故事。一个热爱时尚、专注穿搭分享的博主，用实用的搭配方案帮助每个人找到属于自己的风格。',
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    title: `关于我 | ${SITE.name}`,
    description: '了解潮流穿搭志背后的故事。用实用的搭配方案帮助每个人找到属于自己的风格。',
    url: `${SITE.url}/about`,
    siteName: SITE.name,
    locale: 'zh_CN',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Breadcrumb items={[{ label: '关于我', href: '/about' }]} />

      <div className="mt-6 space-y-8 md:space-y-10">
        {/* Profile section */}
        <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 shrink-0 flex items-center justify-center text-white text-4xl">
            👗
          </div>
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">嗨，我是Lina</h1>
            <p className="text-neutral-500 leading-relaxed">
              一个热爱时尚穿搭的内容创作者。做了5年服装搭配师后，我决定把经验分享给更多人，
              于是就有了「{SITE.name}」。
            </p>
            <div className="flex gap-3 text-sm text-neutral-400">
              <span>📍 上海</span>
              <span>·</span>
              <span>👗 5年搭配师经验</span>
              <span>·</span>
              <span>📝 100+ 篇穿搭内容</span>
            </div>
          </div>
        </div>

        {/* Mission */}
        <section className="bg-neutral-50 rounded-2xl p-6 sm:p-10 space-y-4">
          <h2 className="text-xl font-bold text-neutral-900">我的理念</h2>
          <div className="space-y-3 text-neutral-600 leading-relaxed">
            <p>
              我相信每个女孩都能穿得好看——不需要花大钱，不需要完美身材。穿搭的本质是
              <strong>认识自己、放大优点、建立自信</strong>。
            </p>
            <p>
              在这个网站里，你不会看到「女生一定要拥有的XX件单品」这样的绑架式消费建议。
              我会根据不同的身材、风格和场合，给出真正实用的搭配方案。
            </p>
            <p>
              每套穿搭方案都包含完整的单品信息，你可以一键找到同款或替代款。
              部分链接是分销链接（我会注明），如果你通过它们购买，我会获得一点佣金，这不会影响你的价格，但能支持我继续创作内容。
            </p>
          </div>
        </section>

        {/* What I offer */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-neutral-900">你能在这里找到</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: '👗', title: '完整穿搭方案', desc: '每套都有详细单品清单和购买链接' },
              { icon: '🔍', title: '精准筛选', desc: '按季节、风格、身材快速找到适合的搭配' },
              { icon: '📝', title: '穿搭博客', desc: '实用的穿搭技巧和时尚趋势分析' },
              { icon: '💡', title: '单品推荐', desc: '精选高性价比时尚单品，附真实测评' },
            ].map((item) => (
              <div key={item.title} className="p-5 bg-white border border-neutral-100 rounded-xl space-y-2">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="font-semibold text-neutral-900">{item.title}</h3>
                <p className="text-sm text-neutral-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-8 space-y-4">
          <h2 className="text-xl font-bold text-neutral-900">开始探索你的穿搭风格</h2>
          <p className="text-neutral-500">找到适合你的搭配方案，每天穿出自信和美丽。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/outfits"
              className="inline-block px-6 py-3 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors"
            >
              浏览穿搭方案
            </Link>
            <Link
              href="/blog"
              className="inline-block px-6 py-3 bg-white border border-neutral-200 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-50 transition-colors"
            >
              阅读穿搭博客
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
