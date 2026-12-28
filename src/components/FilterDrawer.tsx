import React from 'react';
import { FilterState, Size, CategoryId, CollectionId } from '../types';
import { categories } from '../data/categories';
import { collections } from '../data/collections';
import { formatPrice } from '../utils/formatPrice';
import { X, RotateCcw, Check } from 'lucide-react';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
  resultsCount: number;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onChange,
  onReset,
  resultsCount,
}) => {
  if (!isOpen) return null;

  const sizesList: Size[] = ['S', 'M', 'L', 'XL', '2XL'];
  const colorsList = [
    { name: 'مشکی', hex: '#111111' },
    { name: 'زغالی', hex: '#262626' },
    { name: 'طوسی', hex: '#71717A' },
    { name: 'سفید / استخوانی', hex: '#EBEAE5' },
    { name: 'شنی / خاکی', hex: '#DCD4C4' },
    { name: 'نیلی / آبی', hex: '#1A2238' },
  ];

  const toggleSize = (size: Size) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    onChange({ ...filters, sizes: newSizes });
  };

  const toggleColor = (colorName: string) => {
    const newColors = filters.colors.includes(colorName)
      ? filters.colors.filter((c) => c !== colorName)
      : [...filters.colors, colorName];
    onChange({ ...filters, colors: newColors });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-sm bg-[#FBFBF9] shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-neutral-900">فیلترهای جستجو</h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onReset}
                className="text-xs text-neutral-500 hover:text-black flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                پاکسازی
              </button>
              <button
                onClick={onClose}
                className="p-1 text-neutral-500 hover:text-black"
                aria-label="بستن فیلترها"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* Categories */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-neutral-900">دسته‌بندی</h3>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => onChange({ ...filters, category: 'all' })}
                  className={`py-2 px-2.5 text-xs text-right transition-colors ${
                    filters.category === 'all'
                      ? 'bg-neutral-900 text-white font-medium'
                      : 'bg-white border border-neutral-200 text-neutral-700'
                  }`}
                >
                  همه دسته‌بندی‌ها
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => onChange({ ...filters, category: c.id as CategoryId })}
                    className={`py-2 px-2.5 text-xs text-right transition-colors truncate ${
                      filters.category === c.id
                        ? 'bg-neutral-900 text-white font-medium'
                        : 'bg-white border border-neutral-200 text-neutral-700'
                    }`}
                  >
                    {c.persianName}
                  </button>
                ))}
              </div>
            </div>

            {/* Collections */}
            <div className="space-y-2 pt-4 border-t border-neutral-200">
              <h3 className="text-xs font-bold text-neutral-900">کالکشن</h3>
              <div className="space-y-1">
                <button
                  onClick={() => onChange({ ...filters, collection: 'all' })}
                  className={`w-full text-right py-2 px-3 text-xs transition-colors ${
                    filters.collection === 'all'
                      ? 'bg-neutral-900 text-white font-semibold'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  همه کالکشن‌ها
                </button>
                {collections.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => onChange({ ...filters, collection: col.id as CollectionId })}
                    className={`w-full text-right py-2 px-3 text-xs transition-colors ${
                      filters.collection === col.id
                        ? 'bg-neutral-900 text-white font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {col.persianName}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-2 pt-4 border-t border-neutral-200">
              <h3 className="text-xs font-bold text-neutral-900">سایزبندی</h3>
              <div className="flex flex-wrap gap-2">
                {sizesList.map((s) => {
                  const isSelected = filters.sizes.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => toggleSize(s)}
                      className={`w-12 h-10 text-xs font-semibold uppercase flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-neutral-900 text-white'
                          : 'bg-white border border-neutral-300 text-neutral-800'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colors */}
            <div className="space-y-2 pt-4 border-t border-neutral-200">
              <h3 className="text-xs font-bold text-neutral-900">رنگ‌ها</h3>
              <div className="grid grid-cols-2 gap-2">
                {colorsList.map((c) => {
                  const isSelected = filters.colors.includes(c.name);
                  return (
                    <button
                      key={c.name}
                      onClick={() => toggleColor(c.name)}
                      className={`flex items-center gap-2 p-2 border text-xs transition-colors ${
                        isSelected
                          ? 'border-neutral-900 bg-neutral-100 font-bold'
                          : 'border-neutral-200 bg-white text-neutral-700'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="truncate">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In stock / Discount checkboxes */}
            <div className="space-y-3 pt-4 border-t border-neutral-200 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
                  className="w-4 h-4 accent-neutral-900"
                />
                <span>فقط کالاهای موجود</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.discountOnly}
                  onChange={(e) => onChange({ ...filters, discountOnly: e.target.checked })}
                  className="w-4 h-4 accent-neutral-900"
                />
                <span>تنها کالاهای تخفیف‌دار</span>
              </label>
            </div>

            {/* Price slider */}
            <div className="space-y-2 pt-4 border-t border-neutral-200 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-neutral-900">سقف قیمت:</span>
                <span className="tabular-nums font-semibold text-neutral-900">
                  {formatPrice(filters.maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min="500000"
                max="5000000"
                step="100000"
                value={filters.maxPrice}
                onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
                className="w-full accent-neutral-900"
              />
            </div>
          </div>

          {/* Footer Apply Button */}
          <div className="p-4 border-t border-neutral-200 bg-white">
            <button
              onClick={onClose}
              className="w-full py-3 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>مشاهده نتایج ({resultsCount} محصول)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
