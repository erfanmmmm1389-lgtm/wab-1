import React from 'react';
import { FilterState, Size, CategoryId, CollectionId } from '../types';
import { categories } from '../data/categories';
import { collections } from '../data/collections';
import { formatPrice } from '../utils/formatPrice';
import { RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
}) => {
  const sizesList: Size[] = ['S', 'M', 'L', 'XL', '2XL'];
  const colorsList = [
    { name: 'مشکی', hex: '#111111' },
    { name: 'زغالی', hex: '#262626' },
    { name: 'طوسی', hex: '#71717A' },
    { name: 'سفید / استخوانی', hex: '#EBEAE5' },
    { name: 'شنی / خاکی', hex: '#DCD4C4' },
    { name: 'نیلی / آبی', hex: '#1A2238' },
  ];

  const handleCategoryChange = (catId: CategoryId | 'all') => {
    onChange({ ...filters, category: catId });
  };

  const handleCollectionChange = (colId: CollectionId | 'all') => {
    onChange({ ...filters, collection: colId });
  };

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
    <aside className="w-64 shrink-0 space-y-7 pr-2">
      {/* Top title and reset */}
      <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
        <h3 className="text-sm font-bold text-neutral-900 tracking-wide">فیلترها</h3>
        <button
          onClick={onReset}
          className="text-xs text-neutral-500 hover:text-black flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          پاکسازی همه
        </button>
      </div>

      {/* Categories */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">دسته‌بندی</h4>
        <div className="space-y-1">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`w-full text-right text-xs py-1.5 px-2 transition-colors ${
              filters.category === 'all'
                ? 'font-bold text-neutral-900 bg-neutral-200/70'
                : 'text-neutral-600 hover:text-black'
            }`}
          >
            همه دسته‌بندی‌ها
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => handleCategoryChange(c.id)}
              className={`w-full text-right text-xs py-1.5 px-2 flex justify-between items-center transition-colors ${
                filters.category === c.id
                  ? 'font-bold text-neutral-900 bg-neutral-200/70'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <span>{c.persianName}</span>
              <span className="text-[11px] text-neutral-400 tabular-nums">({c.itemCount})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Collections */}
      <div className="space-y-2.5 pt-4 border-t border-neutral-200">
        <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">کالکشن</h4>
        <div className="space-y-1">
          <button
            onClick={() => handleCollectionChange('all')}
            className={`w-full text-right text-xs py-1.5 px-2 transition-colors ${
              filters.collection === 'all'
                ? 'font-bold text-neutral-900 bg-neutral-200/70'
                : 'text-neutral-600 hover:text-black'
            }`}
          >
            همه کالکشن‌ها
          </button>
          {collections.map((col) => (
            <button
              key={col.id}
              onClick={() => handleCollectionChange(col.id)}
              className={`w-full text-right text-xs py-1.5 px-2 transition-colors ${
                filters.collection === col.id
                  ? 'font-bold text-neutral-900 bg-neutral-200/70'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              {col.persianName}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-2.5 pt-4 border-t border-neutral-200">
        <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">سایز</h4>
        <div className="flex flex-wrap gap-1.5">
          {sizesList.map((s) => {
            const isSelected = filters.sizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleSize(s)}
                className={`min-w-10 h-8 px-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isSelected
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white border border-neutral-300 text-neutral-800 hover:border-black'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-2.5 pt-4 border-t border-neutral-200">
        <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">رنگ</h4>
        <div className="space-y-2">
          {colorsList.map((c) => {
            const isSelected = filters.colors.includes(c.name);
            return (
              <label
                key={c.name}
                onClick={() => toggleColor(c.name)}
                className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer hover:text-black select-none"
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full ring-1 ring-neutral-300 ${
                    isSelected ? 'ring-2 ring-neutral-900 ring-offset-1' : ''
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
                <span className={isSelected ? 'font-bold text-neutral-900' : ''}>{c.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3 pt-4 border-t border-neutral-200 text-xs">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-4 h-4 accent-neutral-900"
          />
          <span className="text-neutral-800">فقط کالاهای موجود در انبار</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={filters.discountOnly}
            onChange={(e) => onChange({ ...filters, discountOnly: e.target.checked })}
            className="w-4 h-4 accent-neutral-900"
          />
          <span className="text-neutral-800">تنها کالاهای دارای تخفیف</span>
        </label>
      </div>

      {/* Price max slider */}
      <div className="space-y-2 pt-4 border-t border-neutral-200 text-xs">
        <div className="flex justify-between items-center">
          <span className="font-bold text-neutral-900">حداکثر قیمت:</span>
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
          className="w-full accent-neutral-900 cursor-pointer"
        />
      </div>
    </aside>
  );
};
