import React, { useState } from 'react';
import { CurrentPage } from '../types';
import { useCart } from '../context/CartContext';
import { CartItem } from '../components/CartItem';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { ShoppingBag, ArrowLeft, ArrowRight, Truck, Tag, Check, AlertCircle } from 'lucide-react';

interface CartProps {
  onNavigate: (page: CurrentPage, param?: string) => void;
  onNavigateToCheckout: () => void;
  onNavigateToProduct: (productId: string) => void;
}

export const Cart: React.FC<CartProps> = ({
  onNavigate,
  onNavigateToCheckout,
  onNavigateToProduct,
}) => {
  const {
    cart,
    subtotal,
    totalDiscount,
    shippingFee,
    finalTotal,
    totalItemsCount,
    amountNeededForFreeShipping,
    freeShippingThreshold,
    clearCart,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const code = couponCode.trim().toUpperCase();

    if (code === 'RAVEN10') {
      setCouponApplied({ code: 'RAVEN10', percent: 10 });
    } else if (code === 'WELCOME') {
      setCouponApplied({ code: 'WELCOME', percent: 15 });
    } else {
      setCouponError('کد تخفیف وارد شده معتبر نیست یا منقضی شده است.');
    }
  };

  const couponDiscountAmount = couponApplied
    ? Math.round((subtotal * couponApplied.percent) / 100)
    : 0;

  const calculatedFinal = Math.max(0, finalTotal - couponDiscountAmount);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-neutral-200/80 flex items-center justify-center text-neutral-400 mx-auto mb-5">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">سبد خرید شما خالی است</h1>
        <p className="text-sm text-neutral-500 max-w-sm mx-auto mb-8 leading-relaxed">
          شما در حال حاضر هیچ محصولی به سبد خرید خود اضافه نکرده‌اید. جدیدترین قطعات را در فروشگاه بررسی کنید.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="px-8 py-3.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider transition-colors inline-flex items-center gap-2 shadow-sm"
        >
          <span>مشاهده فروشگاه ریون</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-12">
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-neutral-900 tracking-tight">
            سبد خرید شما
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-500">
            {toPersianDigits(totalItemsCount)} کالا در انتظار تکمیل سفارش
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-neutral-500 hover:text-red-600 underline underline-offset-4 self-start sm:self-auto"
        >
          خالی کردن کامل سبد
        </button>
      </div>

      {/* Free Shipping Tracker */}
      <div className="bg-[#F5F5F3] p-4 sm:p-5 border border-neutral-300 mb-8">
        <div className="flex items-center justify-between text-xs sm:text-sm text-neutral-800 font-medium mb-2">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-neutral-900" />
            {amountNeededForFreeShipping > 0 ? (
              <span>
                تنها <span className="font-bold tabular-nums text-black">{formatPrice(amountNeededForFreeShipping)}</span> تا دریافت ارسال رایگان سفارش
              </span>
            ) : (
              <span className="font-bold text-neutral-950">
                تبریک! هزینه ارسال برای سفارش شما کاملاً رایگان خواهد بود.
              </span>
            )}
          </div>
          <span className="font-mono text-xs tabular-nums text-neutral-500">
            %{freeShippingProgress}
          </span>
        </div>
        <div className="w-full h-2 bg-neutral-200 overflow-hidden">
          <div
            className="h-full bg-neutral-900 transition-all duration-300"
            style={{ width: `${freeShippingProgress}%` }}
          />
        </div>
      </div>

      {/* Grid: Cart items list + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Items List (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-neutral-300 p-5 sm:p-6 divide-y divide-neutral-200">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onNavigateToProduct={onNavigateToProduct}
            />
          ))}

          <div className="pt-4 flex justify-between items-center text-xs">
            <button
              onClick={() => onNavigate('shop')}
              className="text-neutral-700 hover:text-black font-semibold flex items-center gap-1.5"
            >
              <ArrowRight className="w-4 h-4" />
              <span>ادامه خرید از فروشگاه</span>
            </button>
          </div>
        </div>

        {/* Order Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Summary Box */}
          <div className="bg-[#FBFBF9] border border-neutral-300 p-6 space-y-4">
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider pb-3 border-b border-neutral-200">
              خلاصه صورت‌حساب
            </h3>

            <div className="space-y-2.5 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>قیمت کل کالاها:</span>
                <span className="tabular-nums font-semibold text-neutral-900">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-neutral-800">
                  <span>تخفیف محصولات:</span>
                  <span className="tabular-nums font-bold text-neutral-900">
                    -{formatPrice(totalDiscount)}
                  </span>
                </div>
              )}

              {couponApplied && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>کد تخفیف ({couponApplied.code}):</span>
                  <span className="tabular-nums">
                    -{formatPrice(couponDiscountAmount)}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span>هزینه بسته‌بندی و ارسال:</span>
                <span className="tabular-nums font-semibold text-neutral-900">
                  {shippingFee === 0 ? 'رایگان' : formatPrice(shippingFee)}
                </span>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex justify-between items-baseline text-sm font-bold text-neutral-950">
                <span>مبلغ نهایی قابل پرداخت:</span>
                <span className="text-lg tabular-nums">{formatPrice(calculatedFinal)}</span>
              </div>
            </div>

            <button
              onClick={onNavigateToCheckout}
              className="w-full py-4 bg-neutral-900 hover:bg-black text-white text-xs sm:text-sm font-bold tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <span>ادامه به تسویه حساب و ثبت سفارش</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Coupon Code Box */}
          <div className="bg-white border border-neutral-300 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
              <Tag className="w-4 h-4" />
              <span>کد تخفیف دارید؟</span>
            </div>

            {couponApplied ? (
              <div className="p-3 bg-neutral-100 border border-neutral-300 text-xs flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-neutral-900 font-semibold">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>کد «{couponApplied.code}» اعمال شد ({toPersianDigits(couponApplied.percent)}٪ تخفیف)</span>
                </div>
                <button
                  onClick={() => setCouponApplied(null)}
                  className="text-neutral-500 hover:text-red-600 text-[11px]"
                >
                  حذف
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="کد تخفیف (مثال: RAVEN10)"
                    className="flex-1 bg-white border border-neutral-300 px-3 py-2 text-xs text-neutral-900 uppercase placeholder:normal-case placeholder:text-neutral-400 focus:outline-hidden focus:border-black font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider transition-colors shrink-0"
                  >
                    اعمال
                  </button>
                </div>
                {couponError && (
                  <p className="text-[11px] text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{couponError}</span>
                  </p>
                )}
                <p className="text-[10px] text-neutral-400">
                  برای آزمایش می‌توانید از کد تخفیف <code className="font-mono text-neutral-700">RAVEN10</code> استفاده کنید.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
