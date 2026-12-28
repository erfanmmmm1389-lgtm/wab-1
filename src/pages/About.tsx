import React from 'react';
import { CurrentPage } from '../types';
import { ArrowLeft, Check, Sparkles, Scissors, Layers, ShieldCheck } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: CurrentPage) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-16 space-y-16 md:space-y-24">
      {/* 1. Hero Statement & Editorial Imagery */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6 text-right">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
            THE ARCHITECTURE OF SILHOUETTE
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-neutral-900 tracking-tight leading-tight">
            ما لباس‌هایی می‌سازیم که صدای آرامی دارند، اما به یاد می‌مانند.
          </h1>
          <p className="text-sm md:text-base text-neutral-600 leading-relaxed font-light">
            برند ریون (RAVEN) در پاسخ به آشفتگی فست‌فشن و ترندهای تاریخ‌مصرف‌دار شکل گرفت. فلسفه ما ساده است: حذف عناصر تزیینی بی‌معنی و تمرکز بی‌رحمانه بر کیفیت الگو، هندسه برش، و بافت خالص پارچه.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('shop')}
              className="px-8 py-3.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <span>مشاهده دستاوردهای ریون</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-neutral-200 border border-neutral-300">
          <img
            src={`${import.meta.env.BASE_URL}images/hero_campaign_raven_1791044513173.jpg`}
            alt="استودیو طراحی ریون"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Brand Pillars */}
      <section className="border-y border-neutral-200 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900">
            سه اصل بنیادین ریون
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            چارچوب فکری که در تمامی جلسات الگوسازی و نمونه‌دوزی ما جاری است.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-right">
          <div className="p-6 bg-white border border-neutral-200 space-y-3">
            <Scissors className="w-6 h-6 text-neutral-900" />
            <h3 className="text-base font-bold text-neutral-900">۱. الگوی مدرن باکسی و آزاد</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              طراحی لباس مردانه نباید محدودکننده باشد. دراپ‌شولدرهای دقیق و برش‌های مستطیلی ما طوری محاسبه شده‌اند که فرم شانه‌ها را کشیده‌تر و اندام را مقتدرتر نشان دهند.
            </p>
          </div>

          <div className="p-6 bg-white border border-neutral-200 space-y-3">
            <Layers className="w-6 h-6 text-neutral-900" />
            <h3 className="text-base font-bold text-neutral-900">۲. پارچه‌های سنگین با گراماژ بالا</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              ما از پنبه‌های ۲۶۰ تا ۴۲۰ گرم استفاده می‌کنیم. سنگینی پارچه باعث می‌شود لباس روی تن دفرمه نشود و موج‌های منظمی در هنگام حرکت ایجاد کند.
            </p>
          </div>

          <div className="p-6 bg-white border border-neutral-200 space-y-3">
            <ShieldCheck className="w-6 h-6 text-neutral-900" />
            <h3 className="text-base font-bold text-neutral-900">۳. پالت رنگی خنثی و ماندگار</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              مشکی عمیق، خاکستری زغالی، سفید استخوانی و شنی. رنگ‌هایی که در هر موقعیتی از روز وقار دارند و به راحتی با هر قطعه دیگری هماهنگ می‌شوند.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Studio & Craftsmanship Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F3F3F1] border border-neutral-300 p-6 sm:p-10 lg:p-14">
        <div className="lg:col-span-5 relative aspect-[3/4] overflow-hidden bg-neutral-200 border border-neutral-300">
          <img
            src={`${import.meta.env.BASE_URL}images/product_minimal_jacket_1791044544172.jpg`}
            alt="هنر دوخت ریون"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 space-y-5 text-right">
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
            THE ATELIER
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-900">
            کارگاه ریون؛ متولد تهران، الهام‌گرفته از معماری
          </h2>
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
            استودیو ریون در تهران مستقر است و تمام مراحل طراحی، انتخاب پارچه، تست‌های گراماژ، دوخت نمونه و کنترل کیفیت نهایی در کارگاه اختصاصی ما انجام می‌شود. ما به جای تولید انبوه بی‌رویه، کالکشن‌های کپسولی با تعداد محدود ارائه می‌دهیم تا اطمینان یابیم هیچ نقصی در ساختار درزها وجود ندارد.
          </p>
          <div className="space-y-2 pt-2 text-xs text-neutral-800">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-neutral-900" />
              <span>تمام زیپ‌ها و دکمه‌ها از آلیاژهای مات سفارشی ضدخش تهیه می‌شوند.</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-neutral-900" />
              <span>فرآیند سنگشور و شست‌وشوی آنزیمی هر لباس به صورت کنترل‌شده و دستی انجام می‌پذیرد.</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-neutral-900" />
              <span>پک بسته‌بندی زیست‌تخریب‌پذیر و طراحی‌شده با هویت مونوکروم ریون.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
