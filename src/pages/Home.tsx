import React from 'react';
import { Product, CurrentPage, CategoryId, CollectionId } from '../types';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { collections } from '../data/collections';
import { reviews } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { ArrowLeft, ArrowUpRight, Star, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface HomeProps {
  onNavigate: (page: CurrentPage, param?: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onSelectProduct }) => {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div className="space-y-20 md:space-y-28">
      {/* 1. Hero Section - Large Full-Width Fashion Campaign */}
      <section className="relative w-full min-h-[82vh] md:min-h-[88vh] flex items-end overflow-hidden bg-neutral-900">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero_campaign_raven_1791044513173.jpg`}
            alt="کمپین جدید برند ریون"
            className="w-full h-full object-cover object-[center_28%] opacity-85 scale-100"
          />
          {/* Measured contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16 md:pb-24">
          <div className="max-w-2xl text-right">
            {/* Editorial Kicker */}
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-semibold text-neutral-300 tracking-wider">
              <span>کالکشن جدید پاییز و زمستان</span>
              <span aria-hidden="true">/</span>
              <span>تهران ۲۰۲۶</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.15] mb-4">
              «استایل خودت را بساز.»
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed max-w-lg mb-8 font-light">
              «سادگی، وقتی درست انتخاب شود، همیشه دیده می‌شود.» طراحی پوشاک با فرم‌های تمیز، برش‌های مدرن و بدون زوائد تکراری.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('collections', 'new-arrival')}
                className="px-8 py-3.5 bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg text-center flex items-center justify-center gap-2"
              >
                <span>مشاهده کالکشن</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('shop', 'new-arrival')}
                className="px-8 py-3.5 bg-transparent border border-white/80 text-white hover:bg-white/10 text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center"
              >
                خرید جدیدترین‌ها
              </button>
            </div>
          </div>
        </div>

        {/* Bottom subtle bar */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-neutral-500/30 to-transparent" />
      </section>

      {/* 2. New Collection Editorial Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F3F3F1] border border-neutral-300 p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-6 space-y-5 text-right">
            <span className="text-xs font-semibold text-neutral-500 tracking-widest uppercase">
              EDITORIAL CAMPAIGN
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 tracking-tight leading-snug">
              کالکشن پاییز ۱۴۰۵
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed max-w-lg">
              «ترکیبی از فرم‌های ساده، رنگ‌های خنثی و جزئیات دقیق.» ما در این فصل روی گراماژ سنگین پارچه‌های پنبه‌ای، ساختار محکم یقه‌ها و آزادی در حرکت تمرکز کرده‌ایم.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => onNavigate('collections', 'autumn')}
                className="px-6 py-3 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors"
              >
                <span>مشاهده کالکشن کامل</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('shop')}
                className="text-xs font-semibold text-neutral-700 underline underline-offset-4 hover:text-black transition-colors"
              >
                مشاهده همه محصولات
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-neutral-200">
            <img
              src={`${import.meta.env.BASE_URL}images/product_minimal_jacket_1791044544172.jpg`}
              alt="کالکشن پاییز ریون"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title="پرفروش‌ترین‌های ریون"
          subtitle="محبوب‌ترین انتخاب‌های جوانان معاصر؛ تکه‌هایی که هرگز از مد خارج نمی‌شوند."
          actionText="مشاهده تمام پرفروش‌ها"
          onAction={() => onNavigate('shop', 'bestseller')}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* 4. Featured Categories (Visual Category Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title="دسته‌بندی‌های برگزیده"
          subtitle="از تیشرت‌های پنبه سنگین تا کت‌های ساختاریافته شهری؛ دسته‌بندی دلخواه خود را بیابید."
          actionText="مشاهده همه دسته‌ها"
          onAction={() => onNavigate('categories')}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {categories.slice(0, 8).map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('shop', cat.id)}
              className="group relative aspect-[3/4] overflow-hidden bg-neutral-200 cursor-pointer border border-neutral-200"
            >
              <img
                src={cat.image}
                alt={cat.persianName}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-right text-white">
                <span className="text-[10px] sm:text-xs text-neutral-300 font-sans tracking-wide block mb-0.5">
                  {cat.englishName}
                </span>
                <h3 className="text-base sm:text-lg md:text-xl font-bold">
                  {cat.persianName}
                </h3>
                <span className="text-[11px] text-neutral-300 mt-1 block">
                  {toPersianDigits(cat.itemCount)} محصول
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Campaign Banner - Streetwear & Minimal Dual Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Streetwear banner */}
          <div
            onClick={() => onNavigate('shop', 'streetwear')}
            className="group relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-neutral-900 cursor-pointer border border-neutral-300"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/campaign_streetwear_look_1791044524926.jpg`}
              alt="استریت‌ویر ریون"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-right text-white space-y-2">
              <span className="text-xs text-neutral-300 font-mono tracking-wider">STREETWEAR</span>
              <h3 className="text-xl sm:text-2xl font-black">استایل خیابانی معاصر</h3>
              <p className="text-xs text-neutral-300 max-w-sm line-clamp-2">
                کات‌های اورسایز، کلاه‌های متراکم و شلوارهای کارگو چندجیب برای نبض تند شهر.
              </p>
              <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:underline">
                <span>مشاهده محصولات استریت‌ویر</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Minimal banner */}
          <div
            onClick={() => onNavigate('shop', 'minimal')}
            className="group relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-neutral-900 cursor-pointer border border-neutral-300"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/product_oversized_tee_1791044533551.jpg`}
              alt="مینیمال ریون"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-right text-white space-y-2">
              <span className="text-xs text-neutral-300 font-mono tracking-wider">MINIMAL SERIES</span>
              <h3 className="text-xl sm:text-2xl font-black">مجموعه مینیمال و مونوکروم</h3>
              <p className="text-xs text-neutral-300 max-w-sm line-clamp-2">
                سکوت بصری در پوشش؛ ترکیب رنگ‌های خنثی، پارچه‌های مرغوب و برش‌های باوقار.
              </p>
              <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:underline">
                <span>مشاهده محصولات مینیمال</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title="جدیدترین کالاهای این هفته"
          subtitle="تازه‌ترین طراحی‌های استودیو ریون که به تازگی از مرحله دوخت نهایی عبور کرده‌اند."
          actionText="مشاهده تمام جدیدترین‌ها"
          onAction={() => onNavigate('shop', 'new-arrival')}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* 7. Style Inspiration & Craftsmanship Manifesto */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="border border-neutral-300 bg-white p-6 sm:p-10 md:p-14">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
              RAVEN MANIFESTO
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-900 leading-snug">
              لباس، معماری پوشیدنی بدن است.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-light">
              ما در ریون اعتقادی به فست‌فشن و ترندهای زودگذر چند هفته‌ای نداریم. هر الگو در کارگاه ما چندین بار تست تن‌خور می‌شود تا وزن پارچه، ایستایی شانه و دوام درزها به کمال برسد. هدف ما لباسی است که پس از بارها شستن همچنان قطعه اصلی کمد شما بماند.
            </p>
            <div className="pt-4 flex items-center justify-center gap-6 text-xs text-neutral-700 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900" />
                پنبه ارگانیک کامپکت
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900" />
                دوخت تقویت‌شده مغزی
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-neutral-900" />
                تولید کنترل‌شده با تیراژ محدود
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Customer Reviews & Social Proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader
          title="دیدگاه خریداران ریون"
          subtitle="تجربه واقعی افرادی که قطعات ریون را به استایل روزمره خود وارد کرده‌اند."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FBFBF9] p-6 border border-neutral-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars & verified badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-neutral-900 stroke-neutral-900" />
                    ))}
                  </div>
                  {rev.verifiedPurchase && (
                    <span className="text-[11px] text-neutral-500 font-medium flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-neutral-800" />
                      خرید تاییدشده
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-4">
                  «{rev.comment}»
                </p>
              </div>

              <div className="pt-3 border-t border-neutral-200/80 text-xs">
                <div className="font-bold text-neutral-900">{rev.author}</div>
                <div className="text-[11px] text-neutral-500 flex items-center gap-2 mt-0.5">
                  <span>{rev.city}</span>
                  <span>·</span>
                  <span>سایز خریداری‌شده: {rev.sizeBought}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
