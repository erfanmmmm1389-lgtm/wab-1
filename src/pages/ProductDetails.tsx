import React, { useState } from 'react';
import { Product, Size, ColorVariant, CurrentPage } from '../types';
import { products } from '../data/products';
import { reviews } from '../data/reviews';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { SizeSelector } from '../components/SizeSelector';
import { ColorSelector } from '../components/ColorSelector';
import { QuantitySelector } from '../components/QuantitySelector';
import { SizeGuideModal } from '../components/SizeGuideModal';
import { ProductCard } from '../components/ProductCard';
import {
  Heart,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  RefreshCw,
  ChevronDown,
  ArrowLeft,
  Check,
} from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
  onNavigate: (page: CurrentPage, param?: string) => void;
  onSelectProduct: (product: Product) => void;
  onBuyNow: (product: Product, size: Size, color: ColorVariant, quantity: number) => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  onNavigate,
  onSelectProduct,
  onBuyNow,
}) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size>(
    product.availableSizes[0] || product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(
    product.availableColors[0] || product.colors[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Accordion active tabs
  const [openAccordions, setOpenAccordions] = useState<string[]>(['specs', 'care']);

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isFav = isFavorite(product.id);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 4);

  const productReviews = reviews.filter((r) => r.productName === product.persianName);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    onBuyNow(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-8">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'خانه', onClick: () => onNavigate('home') },
          { label: 'فروشگاه', onClick: () => onNavigate('shop') },
          { label: product.persianName, active: true },
        ]}
      />

      {/* Main PDP Grid */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery Column (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Image */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F0F0EE] border border-neutral-300">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.persianName}
              className="w-full h-full object-cover object-center"
            />

            {/* Favorite button on image */}
            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              className={`absolute top-4 left-4 z-10 w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                isFav
                  ? 'bg-neutral-900 text-white shadow-lg'
                  : 'bg-white/80 backdrop-blur-xs text-neutral-800 hover:bg-white shadow-xs'
              }`}
              aria-label="افزودن به علاقه‌مندی‌ها"
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-white stroke-white' : ''}`} />
            </button>

            {/* Badges */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 items-start">
              {product.discount && (
                <span className="bg-[#111111] text-white text-xs font-semibold px-2.5 py-1 tracking-wider tabular-nums">
                  ٪{toPersianDigits(product.discount)} تخفیف ویژه
                </span>
              )}
              {product.newArrival && (
                <span className="bg-white text-neutral-900 border border-neutral-300 text-xs font-semibold px-2.5 py-1 tracking-wider">
                  کالکشن جدید
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 aspect-[3/4] shrink-0 overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-neutral-900' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Column (5 cols on desktop - Sticky Purchase Module) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          {/* Header Info */}
          <div className="space-y-2 border-b border-neutral-200 pb-5">
            <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
              <span>{product.gender}</span>
              <span aria-hidden="true">·</span>
              <span>{product.fit}</span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-700 font-semibold">{product.origin || 'استودیو ریون'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight leading-snug">
              {product.persianName}
            </h1>

            <p className="text-xs text-neutral-500 font-sans tracking-wide">
              {product.englishName}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-neutral-900 stroke-neutral-900'
                        : 'stroke-neutral-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-neutral-800 tabular-nums">
                {product.rating}
              </span>
              <span className="text-xs text-neutral-400">
                ({toPersianDigits(product.reviewCount)} نظر تاییدشده)
              </span>
            </div>

            {/* Price */}
            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-black text-neutral-950 tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-sm sm:text-base text-neutral-400 line-through tabular-nums">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Color Selection */}
          <ColorSelector
            colors={product.colors}
            availableColors={product.availableColors}
            selectedColor={selectedColor}
            onChange={setSelectedColor}
          />

          {/* Size Selection & Guide */}
          <SizeSelector
            sizes={product.sizes}
            availableSizes={product.availableSizes}
            selectedSize={selectedSize}
            onChange={setSelectedSize}
            onOpenGuide={() => setIsSizeGuideOpen(true)}
          />

          {/* Quantity & CTA Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-neutral-900">تعداد:</span>
              <QuantitySelector
                quantity={quantity}
                max={product.stock}
                onChange={setQuantity}
                size="md"
              />
              <span className="text-[11px] text-neutral-500 mr-2">
                موجودی: {toPersianDigits(product.stock)} عدد
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-4 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-4 bg-transparent border-2 border-neutral-900 hover:bg-neutral-900 hover:text-white text-neutral-900 text-xs sm:text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <span>خرید سریع</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-200 text-center text-[11px] text-neutral-600">
            <div className="p-2 bg-neutral-100/70 border border-neutral-200">
              <Truck className="w-4 h-4 mx-auto mb-1 text-neutral-800" />
              <span>ارسال سراسری</span>
            </div>
            <div className="p-2 bg-neutral-100/70 border border-neutral-200">
              <RefreshCw className="w-4 h-4 mx-auto mb-1 text-neutral-800" />
              <span>۷ روز ضمانت تعویض</span>
            </div>
            <div className="p-2 bg-neutral-100/70 border border-neutral-200">
              <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-neutral-800" />
              <span>تضمین اصالت پارچه</span>
            </div>
          </div>

          {/* Accordion Specifications */}
          <div className="border-t border-neutral-200 divide-y divide-neutral-200 text-xs">
            {/* 1. Description & Story */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('desc')}
                className="w-full py-3.5 flex items-center justify-between text-right font-bold text-neutral-900 hover:text-black"
              >
                <span>درباره طراحی و تن‌خور این قطعه</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform ${
                    openAccordions.includes('desc') ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordions.includes('desc') && (
                <div className="pb-4 text-neutral-600 leading-relaxed space-y-2">
                  <p>{product.description}</p>
                </div>
              )}
            </div>

            {/* 2. Fabric & Specifications */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('specs')}
                className="w-full py-3.5 flex items-center justify-between text-right font-bold text-neutral-900 hover:text-black"
              >
                <span>مشخصات فنی، پارچه و فرم</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform ${
                    openAccordions.includes('specs') ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordions.includes('specs') && (
                <div className="pb-4 text-neutral-600 space-y-2">
                  <div className="flex justify-between py-1 border-b border-neutral-100">
                    <span className="text-neutral-500">جنس و متریال:</span>
                    <span className="font-semibold text-neutral-900">{product.material}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-neutral-100">
                    <span className="text-neutral-500">الگو و برش:</span>
                    <span className="font-semibold text-neutral-900">{product.fit}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-neutral-100">
                    <span className="text-neutral-500">محل تولید:</span>
                    <span className="font-semibold text-neutral-900">{product.origin || 'استودیو ریون'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Care Instructions */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion('care')}
                className="w-full py-3.5 flex items-center justify-between text-right font-bold text-neutral-900 hover:text-black"
              >
                <span>نحوه شست‌وشو و نگهداری</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform ${
                    openAccordions.includes('care') ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordions.includes('care') && (
                <div className="pb-4 text-neutral-600 leading-relaxed">
                  <p>{product.careInstructions || 'شست‌وشو با دمای حداکثر ۳۰ درجه سانتی‌گراد.'}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section for this product */}
      <section className="mt-20 pt-12 border-t border-neutral-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
              دیدگاه و تجربیات خریداران
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              نظرات ثبت‌شده توسط مشتریان تاییدشده این محصول
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-neutral-900 tabular-nums">
              {product.rating}
            </span>
            <div className="flex flex-col text-[11px] text-neutral-500">
              <span>از ۵ ستاره</span>
              <span>بر اساس {toPersianDigits(product.reviewCount)} بازخورد</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {productReviews.length > 0 ? (
            productReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 bg-white border border-neutral-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-neutral-900">{rev.author}</span>
                    <span className="text-[11px] text-neutral-400">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-neutral-900 stroke-neutral-900" />
                    ))}
                    <span className="text-[11px] text-neutral-500 mr-2">
                      تن‌خور: {rev.fitFeedback}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    «{rev.comment}»
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 bg-neutral-100 text-xs text-neutral-600 col-span-2 text-center">
              هنوز نظری برای این سایز یا مدل ثبت نشده است. اولین نفری باشید که تجربه خود را به اشتراک می‌گذارید!
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-neutral-200">
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
              تکمیل استایل با این قطعات
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              پیشنهاد طراحان ریون برای ست کردن با این کالا
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
            {relatedProducts.map((relProduct) => (
              <ProductCard
                key={relProduct.id}
                product={relProduct}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        categoryType={product.category === 'pants' || product.category === 'jeans' ? 'bottoms' : 'tops'}
      />
    </div>
  );
};
