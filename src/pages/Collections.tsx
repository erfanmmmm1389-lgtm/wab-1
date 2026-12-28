import React from 'react';
import { collections } from '../data/collections';
import { CurrentPage, CollectionId } from '../types';
import { toPersianDigits } from '../utils/formatPrice';
import { ArrowLeft } from 'lucide-react';

interface CollectionsProps {
  onNavigate: (page: CurrentPage, param?: string) => void;
}

export const Collections: React.FC<CollectionsProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12">
      {/* Header */}
      <div className="mb-12 border-b border-neutral-200 pb-6 max-w-2xl">
        <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
          RAVEN CURATED LOOKS
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-900 tracking-tight mt-2">
          کالکشن‌های موضوعی
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-neutral-500 leading-relaxed">
          روایت‌های پوشاک متناسب با فصول، حالات روحی و فضاهای شهری. هر مجموعه به گونه‌ای گردآوری شده که هماهنگی بی‌نقص بصری را به نمایش بگذارد.
        </p>
      </div>

      {/* Collections list */}
      <div className="space-y-12 md:space-y-16">
        {collections.map((col, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={col.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-neutral-300 bg-[#F5F5F3] p-5 sm:p-8 lg:p-12 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Image */}
              <div
                onClick={() => onNavigate('shop', col.id)}
                className={`lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-neutral-200 cursor-pointer group ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <img
                  src={col.image}
                  alt={col.persianName}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Text info */}
              <div
                className={`lg:col-span-5 space-y-4 text-right ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
                  <span>{col.season}</span>
                  <span aria-hidden="true">/</span>
                  <span>{toPersianDigits(col.itemCount)} قطعه اختصاصی</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                  {col.persianName}
                </h2>

                <p className="text-xs text-neutral-400 font-sans tracking-wide">
                  {col.englishName}
                </p>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {col.description}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('shop', col.id)}
                    className="px-6 py-3 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider inline-flex items-center gap-2 transition-colors shadow-sm"
                  >
                    <span>مشاهده محصولات کالکشن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
