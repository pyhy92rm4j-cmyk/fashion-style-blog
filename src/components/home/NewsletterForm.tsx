'use client';

export default function NewsletterForm() {
  return (
    <section className="bg-neutral-50 rounded-2xl p-8 md:p-12 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-3">
        订阅我们的穿搭周报
      </h2>
      <p className="text-neutral-500 max-w-md mx-auto mb-6">
        每周精选穿搭灵感、新品推荐和独家搭配技巧，直接发送到你的邮箱。
      </p>
      <form
        className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement;
          if (input?.value) {
            alert(`感谢订阅！我们已将确认邮件发送至 ${input.value}`);
            input.value = '';
          }
        }}
      >
        <label htmlFor="newsletter-email" className="sr-only">
          输入邮箱地址
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          placeholder="输入你的邮箱"
          className="flex-1 px-4 py-3 rounded-lg border border-neutral-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          required
        />
        <button
          type="submit"
          className="px-6 py-3 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors active:bg-neutral-950"
        >
          订阅
        </button>
      </form>
    </section>
  );
}
