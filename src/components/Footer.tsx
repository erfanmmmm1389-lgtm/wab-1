import React from 'react';
import { CurrentPage } from '../types';
import { Instagram, Send, ShieldCheck, Truck, RefreshCw, Sparkles } from 'lucide-react';
import { Newsletter } from './Newsletter';

interface FooterProps {
  onNavigate: (page: CurrentPage, param?: string) => void;
  onOpenSizeGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSizeGuide }) => {
  return (
    <footer className="bg-[#121214] text-neutral-300 mt-20 pt-16 pb-24 lg:pb-12 border-t border-neutral-800">
      {/* Brand value pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16 pb-12 border-b border-neutral-800">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-right">
          <div className="flex items-start gap-3">
            <Truck className="w-6 h-6 text-white shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-1">ارسال سریع سراسر کشور</h4>
              <p className="text-[11px] text-neutral-400 leading-relaxed">تحویل ۲۴ ساعته در تهران و ۲ الی ۳ روزه در سراسر کشور با بسته‌بندی محافظ.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-white shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-1">اصالت پارچه و دوخت</h4>
              <p className="text-[11px] text-neutral-400 leading-relaxed">استفاده اختصاصی از پنبه‌های کامپکت و الیاف طبیعی با استاندارد ماندگاری بالا.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <RefreshCw className="w-6 h-6 text-white shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-1">ضمانت تعویض سایز</h4>
              <p className="text-[11px] text-neutral-400 leading-relaxed">امکان تعویض سایز و مدل تا ۷ روز کاری پس از تحویل سفارش بدون قید و شرط.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-white shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white mb-1">طراحی مستقل استودیو</h4>
              <p className="text-[11px] text-neutral-400 leading-relaxed">خلق الگوهای مدرن دراپ‌شولدر و باکسی فیت متناسب با فرم بدنی مردان معاصر.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-neutral-800">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1">
              <span className="font-extrabold text-2xl tracking-tight text-white block">
                RAVEN | ریون
              </span>
              <p className="text-xs text-neutral-400 tracking-wider">
                معماری فرم در پوشاک معاصر آقایان
              </p>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              ریون یک خانه مد مستقل برای مردانی است که ارزش سادگی اصیل، تن‌خورهای مینیمال و جزئیات دقیق دوخت را می‌دانند. ما باور داریم لباس نباید صدای بلندی داشته باشد؛ کیفیت خودش صحبت می‌کند.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors"
                aria-label="اینستاگرام ریون"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#telegram"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors"
                aria-label="کانال تلگرام ریون"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Shop */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">فروشگاه</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button
                  onClick={() => onNavigate('shop', 't-shirts')}
                  className="hover:text-white transition-colors"
                >
                  تیشرت‌های اورسایز
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', 'hoodies')}
                  className="hover:text-white transition-colors"
                >
                  هودی و دورس
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', 'jackets')}
                  className="hover:text-white transition-colors"
                >
                  کت و اورشرت
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', 'pants')}
                  className="hover:text-white transition-colors"
                >
                  شلوار و کارگو
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', 'jeans')}
                  className="hover:text-white transition-colors"
                >
                  جین دنیم اصیل
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop', 'accessories')}
                  className="hover:text-white transition-colors"
                >
                  کفش و اکسسوری
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Customer Guide */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">راهنمای مشتریان</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button
                  onClick={onOpenSizeGuide}
                  className="hover:text-white transition-colors"
                >
                  جدول راهنمای سایز
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  شرایط و هزینه‌های ارسال
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  رویه تعویض و مرجوعی
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  پرسش‌های متداول
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  داستان برند ریون
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div>
            <Newsletter />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© ۲۰۲۶ تمامی حقوق برای برند معاصر ریون (RAVEN) محفوظ است.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>طراحی شده در استودیو ریون - تهران</span>
            <span>·</span>
            <span>قیمت‌ها به تومان</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
