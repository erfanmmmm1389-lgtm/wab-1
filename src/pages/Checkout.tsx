import React, { useState } from 'react';
import { CurrentPage } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { CheckCircle2, ShieldCheck, Truck, ArrowLeft, ShoppingBag, MapPin, Phone, User, Check } from 'lucide-react';

interface CheckoutProps {
  onNavigate: (page: CurrentPage, param?: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onNavigate }) => {
  const { cart, subtotal, totalDiscount, shippingFee, finalTotal, clearCart } = useCart();

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    province: 'تهران',
    city: 'تهران',
    address: '',
    postalCode: '',
    notes: '',
  });

  const [shippingMethod, setShippingMethod] = useState<'pishtaz' | 'tipax' | 'express'>('pishtaz');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderTrackingCode, setOrderTrackingCode] = useState('');

  const shippingPrices = {
    pishtaz: shippingFee,
    tipax: shippingFee === 0 ? 35000 : shippingFee + 35000,
    express: shippingFee === 0 ? 60000 : shippingFee + 60000,
  };

  const calculatedShipping = shippingPrices[shippingMethod];
  const finalCalculatedTotal = subtotal + calculatedShipping;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'لطفاً نام و نام خانوادگی را وارد کنید.';
    if (!formData.mobile.trim()) {
      errs.mobile = 'شماره موبایل الزامی است.';
    } else if (!/^09\d{9}$/.test(formData.mobile.trim())) {
      errs.mobile = 'شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد.';
    }
    if (!formData.address.trim()) errs.address = 'لطفاً نشانی کامل پستی را وارد نمایید.';
    if (!formData.postalCode.trim()) {
      errs.postalCode = 'کد پستی ۱۰ رقمی الزامی است.';
    } else if (formData.postalCode.trim().length !== 10) {
      errs.postalCode = 'کد پستی باید دقیقاً ۱۰ رقم باشد.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate random realistic tracking code
    const randomCode = `RVN-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderTrackingCode(randomCode);
    setIsSubmitted(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="w-20 h-20 bg-neutral-900 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-in zoom-in-75 duration-300">
          <Check className="w-10 h-10 stroke-[2.5]" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-2">
          سفارش شما با موفقیت ثبت شد
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 mb-8 max-w-md mx-auto leading-relaxed">
          از حسن انتخاب و اعتماد شما به برند ریون متشکریم. پیامک تایید سفارش به همراه جزئیات رهگیری برای شماره <span className="font-mono font-bold text-neutral-900">{formData.mobile}</span> ارسال شد.
        </p>

        {/* Tracking Card */}
        <div className="bg-[#FBFBF9] border border-neutral-300 p-6 text-right space-y-4 mb-8">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
            <span className="text-xs text-neutral-500 font-medium">شناسه رهگیری سفارش:</span>
            <span className="text-base font-mono font-black text-neutral-900 tracking-wider">
              {orderTrackingCode}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-neutral-500 block">گیرنده:</span>
              <span className="font-semibold text-neutral-900">{formData.fullName}</span>
            </div>
            <div>
              <span className="text-neutral-500 block">روش ارسال:</span>
              <span className="font-semibold text-neutral-900">
                {shippingMethod === 'pishtaz'
                  ? 'پست پیشتاز سراسری'
                  : shippingMethod === 'tipax'
                  ? 'تیپاکس اکسپرس'
                  : 'پیک فوری تهران'}
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-neutral-500 block">آدرس ارسال:</span>
              <span className="font-semibold text-neutral-900">
                {formData.province}، {formData.city}، {formData.address} (کد پستی: {formData.postalCode})
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block">مبلغ نهایی سفارش:</span>
              <span className="font-bold text-neutral-950 text-sm tabular-nums">
                {formatPrice(finalCalculatedTotal)}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block">وضعیت پرداخت:</span>
              <span className="font-bold text-emerald-700">تایید شده (دمو پورتقولیو)</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-8 py-3.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider transition-colors shadow-sm"
          >
            بازگشت به صفحه اصلی
          </button>
          <button
            onClick={() => onNavigate('shop')}
            className="w-full sm:w-auto px-8 py-3.5 border border-neutral-400 hover:border-black text-neutral-900 text-xs font-semibold tracking-wider transition-colors"
          >
            مشاهده سایر محصولات
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-neutral-900 mb-2">سبد خرید شما خالی است</h2>
        <p className="text-xs text-neutral-500 mb-6">
          پیش از ثبت سفارش، لطفاً کالاهای مورد نظر خود را به سبد خرید اضافه کنید.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-2.5 bg-neutral-900 text-white text-xs font-semibold"
        >
          ورود به فروشگاه
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12">
      <div className="mb-8 pb-6 border-b border-neutral-200">
        <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
          تسویه حساب و تکمیل سفارش
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-neutral-500">
          اطلاعات دقیق گیرنده را جهت ارسال سریع و ایمن بسته وارد نمایید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Main form (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Recipient Information */}
          <div className="bg-white border border-neutral-300 p-6 space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-neutral-200 text-neutral-900">
              <User className="w-4 h-4 text-neutral-900" />
              <h2 className="text-sm font-bold uppercase tracking-wider">اطلاعات تحویل‌گیرنده</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  نام و نام خانوادگی <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="مثال: پارسا صادقی"
                  className={`w-full bg-[#FBFBF9] border px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden ${
                    errors.fullName ? 'border-red-500' : 'border-neutral-300 focus:border-black'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  شماره موبایل <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  placeholder="09123456789"
                  className={`w-full bg-[#FBFBF9] border px-3 py-2.5 text-xs text-neutral-900 text-right focus:outline-hidden font-mono ${
                    errors.mobile ? 'border-red-500' : 'border-neutral-300 focus:border-black'
                  }`}
                />
                {errors.mobile && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  استان <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden focus:border-black cursor-pointer"
                >
                  <option value="تهران">تهران</option>
                  <option value="اصفهان">اصفهان</option>
                  <option value="فارس">فارس</option>
                  <option value="خراسان رضوی">خراسان رضوی</option>
                  <option value="آذربایجان شرقی">آذربایجان شرقی</option>
                  <option value="البرز">البرز</option>
                  <option value="مازندران">مازندران</option>
                  <option value="گیلان">گیلان</option>
                  <option value="خوزستان">خوزستان</option>
                  <option value="یزد">یزد</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  شهر <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="مثال: تهران"
                  className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden focus:border-black"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  نشانی کامل پستی <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="خیابان اصلی، کوچه، پلاک، زنگ، واحد..."
                  className={`w-full bg-[#FBFBF9] border px-3 py-2 text-xs text-neutral-900 focus:outline-hidden ${
                    errors.address ? 'border-red-500' : 'border-neutral-300 focus:border-black'
                  }`}
                />
                {errors.address && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  کد پستی (۱۰ رقمی) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  maxLength={10}
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  placeholder="1234567890"
                  className={`w-full bg-[#FBFBF9] border px-3 py-2.5 text-xs text-neutral-900 text-right focus:outline-hidden font-mono ${
                    errors.postalCode ? 'border-red-500' : 'border-neutral-300 focus:border-black'
                  }`}
                />
                {errors.postalCode && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.postalCode}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  یادداشت سفارش (اختیاری)
                </label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="توضیحات تکمیلی یا هماهنگی با مامور ارسال"
                  className="w-full bg-[#FBFBF9] border border-neutral-300 px-3 py-2.5 text-xs text-neutral-900 focus:outline-hidden focus:border-black"
                />
              </div>
            </div>
          </div>

          {/* Shipping Methods */}
          <div className="bg-white border border-neutral-300 p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-neutral-200 text-neutral-900">
              <Truck className="w-4 h-4 text-neutral-900" />
              <h2 className="text-sm font-bold uppercase tracking-wider">انتخاب شیوه ارسال</h2>
            </div>

            <div className="space-y-3 text-xs">
              <label
                onClick={() => setShippingMethod('pishtaz')}
                className={`flex items-center justify-between p-3.5 border cursor-pointer transition-all ${
                  shippingMethod === 'pishtaz'
                    ? 'border-neutral-900 bg-neutral-100 font-semibold'
                    : 'border-neutral-200 bg-[#FBFBF9] text-neutral-700 hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'pishtaz'}
                    onChange={() => setShippingMethod('pishtaz')}
                    className="accent-neutral-900"
                  />
                  <div>
                    <span className="font-bold text-neutral-900 block">پست پیشتاز سراسری</span>
                    <span className="text-[11px] text-neutral-500 font-normal">تحویل ۲ الی ۳ روز کاری در سراسر کشور</span>
                  </div>
                </div>
                <span className="tabular-nums font-bold text-neutral-900">
                  {shippingPrices.pishtaz === 0 ? 'رایگان' : formatPrice(shippingPrices.pishtaz)}
                </span>
              </label>

              <label
                onClick={() => setShippingMethod('tipax')}
                className={`flex items-center justify-between p-3.5 border cursor-pointer transition-all ${
                  shippingMethod === 'tipax'
                    ? 'border-neutral-900 bg-neutral-100 font-semibold'
                    : 'border-neutral-200 bg-[#FBFBF9] text-neutral-700 hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'tipax'}
                    onChange={() => setShippingMethod('tipax')}
                    className="accent-neutral-900"
                  />
                  <div>
                    <span className="font-bold text-neutral-900 block">تیپاکس اکسپرس درب منزل</span>
                    <span className="text-[11px] text-neutral-500 font-normal">تحویل ۲۴ الی ۴۸ ساعته با بسته‌بندی ویژه</span>
                  </div>
                </div>
                <span className="tabular-nums font-bold text-neutral-900">
                  {formatPrice(shippingPrices.tipax)}
                </span>
              </label>

              <label
                onClick={() => setShippingMethod('express')}
                className={`flex items-center justify-between p-3.5 border cursor-pointer transition-all ${
                  shippingMethod === 'express'
                    ? 'border-neutral-900 bg-neutral-100 font-semibold'
                    : 'border-neutral-200 bg-[#FBFBF9] text-neutral-700 hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'express'}
                    onChange={() => setShippingMethod('express')}
                    className="accent-neutral-900"
                  />
                  <div>
                    <span className="font-bold text-neutral-900 block">پیک اختصاصی تهران (تحویل فوری)</span>
                    <span className="text-[11px] text-neutral-500 font-normal">تحویل ۳ ساعته در تمامی مناطق ۲۲‌گانه تهران</span>
                  </div>
                </div>
                <span className="tabular-nums font-bold text-neutral-900">
                  {formatPrice(shippingPrices.express)}
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Order review / Summary sidebar (5 cols) */}
        <div className="lg:col-span-5 bg-[#FBFBF9] border border-neutral-300 p-6 space-y-6 lg:sticky lg:top-28">
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-wider pb-3 border-b border-neutral-200">
            خلاصه و مرور سفارش
          </h2>

          {/* Mini item list */}
          <div className="space-y-3 max-h-64 overflow-y-auto divide-y divide-neutral-200/80 pr-1">
            {cart.map((item) => (
              <div key={item.id} className="pt-2 flex items-center gap-3">
                <img
                  src={item.product.images[0]}
                  alt=""
                  className="w-12 aspect-[3/4] object-cover bg-neutral-200 shrink-0 border border-neutral-200"
                />
                <div className="flex-1 min-w-0 text-xs">
                  <h4 className="font-semibold text-neutral-900 truncate">{item.product.persianName}</h4>
                  <div className="text-[11px] text-neutral-500 flex items-center gap-2 mt-0.5">
                    <span>سایز: {item.size}</span>
                    <span>·</span>
                    <span>تعداد: {toPersianDigits(item.quantity)}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-neutral-900 tabular-nums">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Calculation */}
          <div className="space-y-2 pt-4 border-t border-neutral-200 text-xs text-neutral-600">
            <div className="flex justify-between">
              <span>مجموع کالاها:</span>
              <span className="tabular-nums font-semibold text-neutral-900">{formatPrice(subtotal)}</span>
            </div>

            {totalDiscount > 0 && (
              <div className="flex justify-between text-neutral-800">
                <span>تخفیف کل:</span>
                <span className="tabular-nums font-bold text-neutral-900">-{formatPrice(totalDiscount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>هزینه روش ارسال انتخابی:</span>
              <span className="tabular-nums font-semibold text-neutral-900">
                {calculatedShipping === 0 ? 'رایگان' : formatPrice(calculatedShipping)}
              </span>
            </div>

            <div className="pt-3 border-t border-neutral-200 flex justify-between items-baseline text-sm font-bold text-neutral-950">
              <span>مبلغ نهایی قابل پرداخت:</span>
              <span className="text-lg tabular-nums">{formatPrice(finalCalculatedTotal)}</span>
            </div>
          </div>

          {/* Submit Order Button */}
          <button
            type="submit"
            className="w-full py-4 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>ثبت نهایی سفارش</span>
          </button>

          <p className="text-[11px] text-neutral-400 text-center leading-relaxed">
            این یک نسخه آزمایشی پورتفولیو است. با کلیک روی ثبت سفارش، کد رهگیری شبیه‌سازی‌شده تولید خواهد شد.
          </p>
        </div>
      </form>
    </div>
  );
};
