import React from 'react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { useFavorites } from '../context/FavoritesContext';
import { Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(product.id);

  return (
    <article
      onClick={() => onSelect(product)}
      className="group cursor-pointer flex flex-col h-full bg-transparent transition-all duration-300"
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F0F0EE] border border-neutral-200/60">
        <img
          src={product.images[0]}
          alt={product.persianName}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Subtle Tag (No pill, clean editorial tag) */}
        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1 items-start">
          {product.discount ? (
            <span className="bg-[#111111] text-white text-[10px] md:text-xs font-semibold px-2 py-0.5 tracking-wider tabular-nums">
              ٪{toPersianDigits(product.discount)} تخفیف
            </span>
          ) : product.newArrival ? (
            <span className="bg-white/95 text-neutral-900 border border-neutral-300 text-[10px] md:text-xs font-semibold px-2 py-0.5 tracking-wider">
              جدید
            </span>
          ) : product.bestSeller ? (
            <span className="bg-neutral-900/90 text-white text-[10px] md:text-xs font-medium px-2 py-0.5">
              پرفروش
            </span>
          ) : null}
        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          aria-label={isFav ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          className={`absolute top-2.5 left-2.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            isFav
              ? 'bg-neutral-900 text-white shadow-md'
              : 'bg-white/80 backdrop-blur-xs text-neutral-700 hover:bg-white hover:text-black shadow-xs'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-white stroke-white' : ''}`} />
        </button>

        {/* Stock status overlay if low stock */}
        {product.stock <= 4 && product.stock > 0 && (
          <div className="absolute bottom-0 inset-x-0 bg-neutral-950/75 backdrop-blur-xs text-neutral-200 text-[11px] py-1 text-center font-medium">
            تنها {toPersianDigits(product.stock)} عدد در انبار باقی مانده
          </div>
        )}
      </div>

      {/* Product metadata */}
      <div className="pt-3 pb-1 flex flex-col flex-grow justify-between">
        <div>
          {/* Unboxed clean metadata kicker */}
          <div className="flex items-center gap-2 text-[11px] text-neutral-500 font-medium mb-1">
            <span>{product.gender}</span>
            <span aria-hidden="true">·</span>
            <span>{product.fit}</span>
          </div>

          <h3 className="text-sm md:text-base font-semibold text-neutral-900 line-clamp-1 group-hover:text-black transition-colors">
            {product.persianName}
          </h3>

          <p className="text-[11px] text-neutral-500 font-sans tracking-wide mt-0.5 line-clamp-1">
            {product.englishName}
          </p>
        </div>

        {/* Price & Color swatches */}
        <div className="mt-2.5 pt-2 border-t border-neutral-200/50 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="text-sm md:text-base font-bold text-neutral-900 tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-neutral-400 line-through tabular-nums">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Color swatches preview */}
          <div className="flex items-center -space-x-1 space-x-reverse" title="رنگ‌های موجود">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                className="w-3.5 h-3.5 rounded-full ring-1 ring-neutral-300"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[10px] text-neutral-500 font-mono pr-1">
                +{toPersianDigits(product.colors.length - 3)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
