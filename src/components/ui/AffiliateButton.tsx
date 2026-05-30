'use client';

import { useState } from 'react';

interface AffiliateButtonProps {
  href: string;
  price: number;
  costPrice?: number;
  brand?: string;
  source?: '1688' | 'taobao' | 'other';
}

export default function AffiliateButton({ href, price, costPrice, brand, source }: AffiliateButtonProps) {
  const [showDetail, setShowDetail] = useState(false);
  const profit = costPrice ? price - costPrice : 0;
  const margin = costPrice ? Math.round((profit / costPrice) * 100) : 0;

  return (
    <div className="relative inline-flex items-center gap-2">
      <a
        href={href}
        target="_blank"
        rel="nofollow noopener noreferrer"
        onClick={(e) => {
          if (href.includes('1688.com') && href.includes('offer_search')) {
            // 1688 search link — user will find the exact product
            const confirmed = window.confirm(
              '即将跳转到1688搜索页面。\n\n💡 提示：在1688找到同款后，可联系供应商一件代发或批量下单。\n\n点击确定继续跳转。'
            );
            if (!confirmed) e.preventDefault();
          }
        }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-medium rounded-full hover:from-primary-700 hover:to-primary-600 active:scale-95 transition-all hover:shadow-lg hover:shadow-primary-500/25"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
        <span>去购买</span>
        <span className="font-bold">¥{price}</span>
        {brand && (
          <span className="text-white/70 text-xs">· {brand}</span>
        )}
        {source && (
          <span className="text-white/70 text-[10px] bg-white/15 px-1.5 py-0.5 rounded-full ml-auto">
            {source === '1688' ? '1688货源' : source}
          </span>
        )}
      </a>

      {costPrice && (
        <button
          onMouseEnter={() => setShowDetail(true)}
          onMouseLeave={() => setShowDetail(false)}
          onClick={() => setShowDetail(!showDetail)}
          className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-400 text-[10px] flex items-center justify-center hover:bg-neutral-200 hover:text-neutral-600 transition-colors"
          aria-label="查看利润详情"
        >
          ?
        </button>
      )}

      {showDetail && costPrice && (
        <div className="absolute bottom-full left-0 mb-2 p-3 bg-white rounded-xl shadow-xl border border-neutral-100 text-xs z-10 min-w-[180px]">
          <div className="space-y-1.5">
            <div className="flex justify-between text-neutral-500">
              <span>1688进货价</span>
              <span>¥{costPrice}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>利润 ({margin}%)</span>
              <span className="text-green-600">+¥{profit}</span>
            </div>
            <div className="border-t border-neutral-100 pt-1.5 flex justify-between font-semibold text-neutral-900">
              <span>售价</span>
              <span>¥{price}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
