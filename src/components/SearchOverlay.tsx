import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { products } from '../data/products';
import { formatPrice } from '../utils/formatPrice';
import { Search, X, ArrowLeft } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSearchSubmit: (query: string) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onSearchSubmit,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const quickTerms = ['تیشرت اورسایز', 'هودی بروتالیست', 'کارگو', 'جین دنیم', 'بامبر ژاکت', 'کلاه کپ', 'مشکی'];

  const filteredProducts = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase().trim();
        return (
          p.persianName.toLowerCase().includes(q) ||
          p.englishName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
        );
      })
    : [];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'Enter' && query.trim()) {
      onSearchSubmit(query.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex flex-col animate-in fade-in duration-200">
      <div className="bg-[#FBFBF9] border-b border-neutral-300 w-full p-4 sm:p-6 shadow-xl">
        <div className="max-w-4xl mx-auto">
          {/* Top bar with search input and close */}
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-neutral-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="جستجوی محصول، کالا، رنگ یا جنس پارچه..."
              className="flex-1 bg-transparent text-base sm:text-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden py-2"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs text-neutral-400 hover:text-black px-2 py-1"
              >
                پاک کردن
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-500 hover:text-black transition-colors"
              aria-label="بستن پنجره جستجو"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick search tags */}
          <div className="mt-4 pt-3 border-t border-neutral-200/70 flex items-center gap-2 flex-wrap text-xs">
            <span className="text-neutral-500 text-[11px]">جستجوهای پرتکرار:</span>
            {quickTerms.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 bg-neutral-200/60 hover:bg-neutral-200 text-neutral-800 transition-colors text-xs"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-4xl mx-auto w-full">
        {query.trim() === '' ? (
          <div className="text-center py-16 text-neutral-300">
            <p className="text-sm">عبارت مورد نظر خود را تایپ کنید تا نتایج به صورت زنده نمایش داده شوند.</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-base font-semibold text-white mb-2">نتیجه‌ای برای «{query}» یافت نشد.</p>
            <p className="text-xs text-neutral-400">کلمات کلیدی کوتاه‌تر یا عمومی‌تری را جستجو کنید.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-neutral-300 pb-2">
              <span>{filteredProducts.length} محصول یافت شد</span>
              <button
                onClick={() => {
                  onSearchSubmit(query.trim());
                  onClose();
                }}
                className="underline underline-offset-4 hover:text-white flex items-center gap-1"
              >
                مشاهده همه نتایج در فروشگاه
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="bg-[#FBFBF9] p-3 flex gap-3 cursor-pointer hover:bg-white transition-colors border border-neutral-200"
                >
                  <img
                    src={product.images[0]}
                    alt={product.persianName}
                    className="w-16 h-20 object-cover bg-neutral-100 shrink-0"
                  />
                  <div className="flex flex-col justify-between overflow-hidden">
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 truncate">
                        {product.persianName}
                      </h4>
                      <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                        {product.englishName}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-neutral-900 tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
