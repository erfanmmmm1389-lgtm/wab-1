import React from 'react';
import { Product, CurrentPage } from '../types';
import { useFavorites } from '../context/FavoritesContext';
import { ProductCard } from '../components/ProductCard';
import { Heart, Trash2 } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface FavoritesProps {
  onNavigate: (page: CurrentPage) => void;
  onSelectProduct: (product: Product) => void;
}

export const Favorites: React.FC<FavoritesProps> = ({ onNavigate, onSelectProduct }) => {
  const { favoriteProducts, clearFavorites } = useFavorites();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12">
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-neutral-900 tracking-tight">
            علاقه‌مندی‌های من
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-500">
            قطعاتی که برای بررسی بعدی یا خرید نشان کرده‌اید.
          </p>
        </div>

        {favoriteProducts.length > 0 && (
          <div className="flex items-center gap-4">
            <span className="text-xs text-neutral-500 tabular-nums">
              {toPersianDigits(favoriteProducts.length)} محصول ذخیره‌شده
            </span>
            <button
              onClick={clearFavorites}
              className="text-xs text-neutral-500 hover:text-red-600 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>پاکسازی همه</span>
            </button>
          </div>
        )}
      </div>

      {/* Grid or Empty State */}
      {favoriteProducts.length === 0 ? (
        <div className="py-24 text-center flex flex-col items-center justify-center border border-dashed border-neutral-300 p-8 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-neutral-200/80 flex items-center justify-center text-neutral-400 mb-4">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold text-neutral-900 mb-2">
            هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.
          </h2>
          <p className="text-xs text-neutral-500 max-w-xs mb-6">
            با کلیک روی آیکون قلب روی هر محصول، می‌توانید آن را در این صفحه نگهداری کنید.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="px-8 py-3 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider transition-colors shadow-sm"
          >
            مشاهده فروشگاه
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
