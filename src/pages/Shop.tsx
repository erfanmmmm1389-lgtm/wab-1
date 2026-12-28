import React, { useState, useMemo, useEffect } from 'react';
import { Product, FilterState, SortOption, CategoryId, CollectionId, Size } from '../types';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { collections } from '../data/collections';
import { ProductGrid } from '../components/ProductGrid';
import { FilterSidebar } from '../components/FilterSidebar';
import { FilterDrawer } from '../components/FilterDrawer';
import { toPersianDigits } from '../utils/formatPrice';
import { SlidersHorizontal, ArrowUpDown, X, Search } from 'lucide-react';

interface ShopProps {
  initialFilter?: {
    category?: string;
    collection?: string;
    tag?: string;
  };
  onSelectProduct: (product: Product) => void;
}

const defaultFilters: FilterState = {
  category: 'all',
  collection: 'all',
  sizes: [],
  colors: [],
  minPrice: 0,
  maxPrice: 5000000,
  inStockOnly: false,
  discountOnly: false,
  searchQuery: '',
  sortBy: 'newest',
};

export const Shop: React.FC<ShopProps> = ({ initialFilter, onSelectProduct }) => {
  const [filters, setFilters] = useState<FilterState>(() => {
    const base = { ...defaultFilters };
    if (initialFilter?.category && initialFilter.category !== 'all') {
      if (initialFilter.category === 'new-arrival') {
        base.sortBy = 'newest';
      } else if (initialFilter.category === 'bestseller') {
        base.sortBy = 'bestseller';
      } else if (categories.some((c) => c.id === initialFilter.category)) {
        base.category = initialFilter.category as CategoryId;
      } else if (collections.some((col) => col.id === initialFilter.category)) {
        base.collection = initialFilter.category as CollectionId;
      }
    }
    return base;
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync if initialFilter prop changes
  useEffect(() => {
    if (initialFilter?.category) {
      if (initialFilter.category === 'new-arrival') {
        setFilters((prev) => ({ ...prev, sortBy: 'newest' }));
      } else if (initialFilter.category === 'bestseller') {
        setFilters((prev) => ({ ...prev, sortBy: 'bestseller' }));
      } else if (categories.some((c) => c.id === initialFilter.category)) {
        setFilters((prev) => ({ ...prev, category: initialFilter.category as CategoryId }));
      } else if (collections.some((col) => col.id === initialFilter.category)) {
        setFilters((prev) => ({ ...prev, collection: initialFilter.category as CollectionId }));
      }
    }
  }, [initialFilter]);

  const handleResetFilters = () => {
    setFilters(defaultFilters);
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (filters.category !== 'all' && p.category !== filters.category) {
          return false;
        }

        // Collection filter
        if (filters.collection !== 'all' && p.collection !== filters.collection) {
          return false;
        }

        // Sizes filter
        if (filters.sizes.length > 0) {
          const hasSelectedSize = filters.sizes.some((s) => p.availableSizes.includes(s));
          if (!hasSelectedSize) return false;
        }

        // Colors filter
        if (filters.colors.length > 0) {
          const hasSelectedColor = filters.colors.some((colorName) =>
            p.availableColors.some((c) => c.name.includes(colorName) || colorName.includes(c.name))
          );
          if (!hasSelectedColor) return false;
        }

        // In-stock filter
        if (filters.inStockOnly && p.stock <= 0) {
          return false;
        }

        // Discount filter
        if (filters.discountOnly && (!p.discount || p.discount <= 0)) {
          return false;
        }

        // Price range
        if (p.price > filters.maxPrice || p.price < filters.minPrice) {
          return false;
        }

        // Search query
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase().trim();
          const match =
            p.persianName.toLowerCase().includes(q) ||
            p.englishName.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q));
          if (!match) return false;
        }

        return true;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'newest':
            return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
          case 'bestseller':
            return (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
          case 'popular':
            return b.rating - a.rating;
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'discount-desc':
            return (b.discount || 0) - (a.discount || 0);
          default:
            return 0;
        }
      });
  }, [filters]);

  const activeFiltersCount =
    (filters.category !== 'all' ? 1 : 0) +
    (filters.collection !== 'all' ? 1 : 0) +
    filters.sizes.length +
    filters.colors.length +
    (filters.inStockOnly ? 1 : 0) +
    (filters.discountOnly ? 1 : 0) +
    (filters.maxPrice < 5000000 ? 1 : 0) +
    (filters.searchQuery ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10">
      {/* Page Title & Breadcrumb Header */}
      <div className="mb-8 pb-6 border-b border-neutral-200">
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
          فروشگاه ریون
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 max-w-lg">
          «قطعاتی برای ساختن استایل شخصی شما.» فرم‌های تمیز، برش‌های مدرن و دوخت سفارشی با متریال باکیفیت.
        </p>
      </div>

      {/* Control Bar: Product count, Search input, Sort, Mobile filter trigger */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Count & Search */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              placeholder="جستجو در این بخش..."
              className="w-full bg-white border border-neutral-300 pr-9 pl-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:border-black"
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilters({ ...filters, searchQuery: '' })}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <span className="text-xs text-neutral-500 whitespace-nowrap hidden sm:inline tabular-nums">
            {toPersianDigits(filteredProducts.length)} محصول
          </span>
        </div>

        {/* Sort & Mobile Filter Button */}
        <div className="flex items-center gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-neutral-300 bg-white text-xs font-semibold text-neutral-800 hover:border-black"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>فیلترها</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-black text-white text-[10px] flex items-center justify-center tabular-nums">
                {toPersianDigits(activeFiltersCount)}
              </span>
            )}
          </button>

          {/* Sort Menu */}
          <div className="flex items-center gap-2 border border-neutral-300 bg-white px-3 py-1.5 flex-1 sm:flex-none">
            <ArrowUpDown className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
            <span className="text-xs text-neutral-500 hidden sm:inline">مرتب‌سازی:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as SortOption })}
              aria-label="مرتب‌سازی محصولات"
              className="bg-transparent text-xs font-semibold text-neutral-900 focus:outline-hidden cursor-pointer"
            >
              <option value="newest">جدیدترین‌ها</option>
              <option value="bestseller">پرفروش‌ترین‌ها</option>
              <option value="popular">محبوب‌ترین‌ها</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
              <option value="discount-desc">بیشترین تخفیف</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips (Interactive button controls) */}
      {activeFiltersCount > 0 && (
        <div className="mb-6 flex items-center gap-2 flex-wrap text-xs">
          <span className="text-neutral-500 text-[11px]">فیلترهای فعال:</span>

          {filters.category !== 'all' && (
            <button
              onClick={() => setFilters({ ...filters, category: 'all' })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-200/80 hover:bg-neutral-300 text-neutral-900 transition-colors"
            >
              <span>دسته: {categories.find((c) => c.id === filters.category)?.persianName}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {filters.collection !== 'all' && (
            <button
              onClick={() => setFilters({ ...filters, collection: 'all' })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-200/80 hover:bg-neutral-300 text-neutral-900 transition-colors"
            >
              <span>کالکشن: {collections.find((col) => col.id === filters.collection)?.persianName}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {filters.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setFilters({ ...filters, sizes: filters.sizes.filter((sz) => sz !== s) })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-200/80 hover:bg-neutral-300 text-neutral-900 transition-colors"
            >
              <span>سایز {s}</span>
              <X className="w-3 h-3" />
            </button>
          ))}

          {filters.colors.map((c) => (
            <button
              key={c}
              onClick={() => setFilters({ ...filters, colors: filters.colors.filter((cl) => cl !== c) })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-200/80 hover:bg-neutral-300 text-neutral-900 transition-colors"
            >
              <span>رنگ: {c}</span>
              <X className="w-3 h-3" />
            </button>
          ))}

          {filters.inStockOnly && (
            <button
              onClick={() => setFilters({ ...filters, inStockOnly: false })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-200/80 hover:bg-neutral-300 text-neutral-900 transition-colors"
            >
              <span>فقط موجودها</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {filters.discountOnly && (
            <button
              onClick={() => setFilters({ ...filters, discountOnly: false })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-200/80 hover:bg-neutral-300 text-neutral-900 transition-colors"
            >
              <span>تنها تخفیف‌دارها</span>
              <X className="w-3 h-3" />
            </button>
          )}

          <button
            onClick={handleResetFilters}
            className="text-[11px] text-neutral-600 underline underline-offset-4 hover:text-black mr-2"
          >
            پاکسازی همه
          </button>
        </div>
      )}

      {/* Layout: Sidebar + Product Grid */}
      <div className="flex gap-8 items-start">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
          />
        </div>

        {/* Products Grid */}
        <main className="flex-1 min-w-0">
          <ProductGrid
            products={filteredProducts}
            onSelectProduct={onSelectProduct}
            columns={3}
          />
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      <FilterDrawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
        resultsCount={filteredProducts.length}
      />
    </div>
  );
};
