import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoryType?: 'tops' | 'bottoms';
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  categoryType = 'tops',
}) => {
  const [activeTab, setActiveTab] = useState<'tops' | 'bottoms'>(categoryType);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FBFBF9] border border-neutral-300 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-neutral-800" />
            <h2 className="text-xl font-bold text-neutral-900">راهنمای جامع سایزبندی ریون</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-500 hover:text-black transition-colors"
            aria-label="بستن پنجره"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 mt-5 p-1 bg-neutral-200/70 w-fit">
          <button
            onClick={() => setActiveTab('tops')}
            className={`px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'tops'
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'text-neutral-700 hover:text-neutral-900'
            }`}
          >
            بالاتنه (تیشرت، هودی، پیراهن، کت)
          </button>
          <button
            onClick={() => setActiveTab('bottoms')}
            className={`px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'bottoms'
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'text-neutral-700 hover:text-neutral-900'
            }`}
          >
            پایین‌تنه (شلوار، کارگو، جین)
          </button>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">
          {activeTab === 'tops' ? (
            <table className="w-full text-right text-xs md:text-sm border-collapse">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 text-neutral-800">
                  <th className="py-3 px-3 font-bold">سایز</th>
                  <th className="py-3 px-3 font-bold">عرض شانه (سانتی‌متر)</th>
                  <th className="py-3 px-3 font-bold">دور سینه (سانتی‌متر)</th>
                  <th className="py-3 px-3 font-bold">قد لباس (سانتی‌متر)</th>
                  <th className="py-3 px-3 font-bold">طول آستین</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-700">
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">S (اسمال)</td>
                  <td className="py-3 px-3 tabular-nums">۵۱ - ۵۳</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۸ - ۱۱۲</td>
                  <td className="py-3 px-3 tabular-nums">۷۱</td>
                  <td className="py-3 px-3 tabular-nums">۲۳ / ۶۰</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">M (مدیوم)</td>
                  <td className="py-3 px-3 tabular-nums">۵۳ - ۵۵</td>
                  <td className="py-3 px-3 tabular-nums">۱۱۲ - ۱۱۶</td>
                  <td className="py-3 px-3 tabular-nums">۷۳</td>
                  <td className="py-3 px-3 tabular-nums">۲۴ / ۶۱</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">L (لارج)</td>
                  <td className="py-3 px-3 tabular-nums">۵۵ - ۵۸</td>
                  <td className="py-3 px-3 tabular-nums">۱۱۶ - ۱۲۲</td>
                  <td className="py-3 px-3 tabular-nums">۷۵</td>
                  <td className="py-3 px-3 tabular-nums">۲۵ / ۶۳</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">XL (ایکس‌لارج)</td>
                  <td className="py-3 px-3 tabular-nums">۵۸ - ۶۱</td>
                  <td className="py-3 px-3 tabular-nums">۱۲۲ - ۱۲۸</td>
                  <td className="py-3 px-3 tabular-nums">۷۸</td>
                  <td className="py-3 px-3 tabular-nums">۲۶ / ۶۵</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">2XL (دو ایکس‌لارج)</td>
                  <td className="py-3 px-3 tabular-nums">۶۱ - ۶۴</td>
                  <td className="py-3 px-3 tabular-nums">۱۲۸ - ۱۳۴</td>
                  <td className="py-3 px-3 tabular-nums">۸۰</td>
                  <td className="py-3 px-3 tabular-nums">۲۷ / ۶۶</td>
                </tr>
              </tbody>
            </table>
          ) : (
            <table className="w-full text-right text-xs md:text-sm border-collapse">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 text-neutral-800">
                  <th className="py-3 px-3 font-bold">سایز</th>
                  <th className="py-3 px-3 font-bold">دور کمر (سانتی‌متر)</th>
                  <th className="py-3 px-3 font-bold">دور باسن (سانتی‌متر)</th>
                  <th className="py-3 px-3 font-bold">قد شلوار (سانتی‌متر)</th>
                  <th className="py-3 px-3 font-bold">دمپا (سانتی‌متر)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-700">
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">S (سایز ۳۰-۳۱)</td>
                  <td className="py-3 px-3 tabular-nums">۷۸ - ۸۲</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۲</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۲</td>
                  <td className="py-3 px-3 tabular-nums">۲۲</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">M (سایز ۳۲-۳۳)</td>
                  <td className="py-3 px-3 tabular-nums">۸۳ - ۸۷</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۶</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۴</td>
                  <td className="py-3 px-3 tabular-nums">۲۳</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">L (سایز ۳۴-۳۵)</td>
                  <td className="py-3 px-3 tabular-nums">۸۸ - ۹۳</td>
                  <td className="py-3 px-3 tabular-nums">۱۱۲</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۶</td>
                  <td className="py-3 px-3 tabular-nums">۲۴</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">XL (سایز ۳۶-۳۷)</td>
                  <td className="py-3 px-3 tabular-nums">۹۴ - ۹۹</td>
                  <td className="py-3 px-3 tabular-nums">۱۱۸</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۷</td>
                  <td className="py-3 px-3 tabular-nums">۲۵</td>
                </tr>
                <tr>
                  <td className="py-3 px-3 font-bold text-neutral-900">2XL (سایز ۳۸-۴۰)</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۰ - ۱۰۶</td>
                  <td className="py-3 px-3 tabular-nums">۱۲۴</td>
                  <td className="py-3 px-3 tabular-nums">۱۰۸</td>
                  <td className="py-3 px-3 tabular-nums">۲۶</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Note */}
        <div className="mt-6 p-4 bg-neutral-100 border-r-2 border-neutral-900 text-xs md:text-sm text-neutral-600 leading-relaxed">
          <p className="font-semibold text-neutral-900 mb-1">نکته درباره تن‌خور محصولات ریون:</p>
          <p>
            این جدول برای راهنمایی اولیه است و ممکن است با توجه به مدل لباس (اورسایز، کژوال یا راسته) کمی متفاوت باشد. اکثر تیشرت‌ها و هودی‌های ریون با الگوی آزاد و دراپ‌شولدر طراحی شده‌اند؛ اگر ترجیح می‌دهید لباس چسبان‌تر باشد، پیشنهاد می‌کنیم یک سایز کوچک‌تر انتخاب کنید.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wide transition-colors"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
};
