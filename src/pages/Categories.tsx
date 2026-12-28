import React from 'react';
import { categories } from '../data/categories';
import { CurrentPage } from '../types';
import { toPersianDigits } from '../utils/formatPrice';
import { ArrowLeft } from 'lucide-react';

interface CategoriesProps {
  onNavigate: (page: CurrentPage, param?: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12">
      {/* Header */}
      <div className="mb-10 border-b border-neutral-200 pb-6 max-w-2xl">
        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
          PRODUCT TAXONOMY
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-900 tracking-tight mt-2">
          دسته‌بندی‌های پوشاک
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-neutral-500 leading-relaxed">
          کاوش دقیق در سبد محصولات استودیو ریون. دسته‌بندی مورد نظر خود را انتخاب کنید تا تمامی مدل‌ها و رنگ‌بندی‌های موجود نمایش داده شود.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onNavigate('shop', cat.id)}
            className="group relative aspect-[4/5] overflow-hidden bg-neutral-200 cursor-pointer border border-neutral-300"
          >
            <img
              src={cat.image}
              alt={cat.persianName}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

            {/* Bottom info */}
            <div className="absolute bottom-0 inset-x-0 p-6 text-white text-right space-y-2">
              <span className="text-xs text-neutral-300 font-sans tracking-wide block">
                {cat.englishName}
              </span>
              <h2 className="text-2xl font-bold tracking-tight">
                {cat.persianName}
              </h2>
              <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                {cat.description}
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold">
                <span className="text-neutral-400 tabular-nums">
                  {toPersianDigits(cat.itemCount)} محصول موجود
                </span>
                <span className="inline-flex items-center gap-1 group-hover:underline text-white">
                  <span>مشاهده محصولات</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
