import React from 'react';
import { useCart } from '../context/CartContext';
import { CartItem } from './CartItem';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';
import { X, ShoppingBag, ArrowLeft, Truck } from 'lucide-react';

interface CartDrawerProps {
  onNavigateToCheckout: () => void;
  onNavigateToCart: () => void;
  onNavigateToShop: () => void;
  onNavigateToProduct: (productId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onNavigateToCheckout,
  onNavigateToCart,
  onNavigateToShop,
  onNavigateToProduct,
}) => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    subtotal,
    totalDiscount,
    shippingFee,
    finalTotal,
    totalItemsCount,
    amountNeededForFreeShipping,
    freeShippingThreshold,
  } = useCart();

  if (!isCartOpen) return null;

  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex pl-0 md:pl-10">
        <div className="w-screen max-w-md bg-[#FBFBF9] border-r border-neutral-300 shadow-2xl flex flex-col h-full animate-in slide-in-from-left duration-300">
          {/* Header */}
          <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-neutral-900" />
              <h2 className="text-base font-bold text-neutral-900">
                سبد خرید
                {totalItemsCount > 0 && (
                  <span className="text-xs font-normal text-neutral-500 mr-1.5">
                    ({toPersianDigits(totalItemsCount)} کالا)
                  </span>
                )}
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 text-neutral-500 hover:text-black transition-colors"
              aria-label="بستن سبد خرید"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Tracker */}
          <div className="bg-neutral-100 px-5 py-3 border-b border-neutral-200 text-xs">
            <div className="flex items-center gap-2 text-neutral-800 font-medium mb-1.5">
              <Truck className="w-4 h-4 text-neutral-900 shrink-0" />
              {amountNeededForFreeShipping > 0 ? (
                <span>
                  تنها <span className="font-bold tabular-nums text-black">{formatPrice(amountNeededForFreeShipping)}</span> تا ارسال رایگان سراسر کشور
                </span>
              ) : (
                <span className="font-bold text-neutral-900">
                  تبریک! ارسال سفارش شما کاملاً رایگان است.
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-neutral-200 overflow-hidden">
              <div
                className="h-full bg-neutral-900 transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart items / Empty State */}
          <div className="flex-1 overflow-y-auto px-5 divide-y divide-neutral-200">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full bg-neutral-200/80 flex items-center justify-center text-neutral-400 mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-1">سبد خرید شما خالی است</h3>
                <p className="text-xs text-neutral-500 max-w-xs mb-6">
                  محصولات جدید و کالکشن‌های ویژه ریون را بررسی کنید.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigateToShop();
                  }}
                  className="px-6 py-2.5 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider transition-colors"
                >
                  مشاهده فروشگاه
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onNavigateToProduct={(id) => {
                    setIsCartOpen(false);
                    onNavigateToProduct(id);
                  }}
                />
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-neutral-200 bg-white p-5 space-y-3">
              <div className="space-y-1.5 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>مجموع اقلام:</span>
                  <span className="tabular-nums font-semibold text-neutral-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {totalDiscount > 0 && (
                  <div className="flex justify-between text-neutral-700">
                    <span>سود شما از تخفیف‌ها:</span>
                    <span className="tabular-nums font-bold text-neutral-900">
                      -{formatPrice(totalDiscount)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>هزینه ارسال:</span>
                  <span className="tabular-nums font-semibold text-neutral-900">
                    {shippingFee === 0 ? 'رایگان' : formatPrice(shippingFee)}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold text-neutral-950 pt-2 border-t border-neutral-200">
                  <span>مبلغ قابل پرداخت:</span>
                  <span className="tabular-nums text-base">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigateToCart();
                  }}
                  className="w-full py-3 border border-neutral-900 text-neutral-900 hover:bg-neutral-100 text-xs font-semibold transition-colors text-center"
                >
                  مشاهده سبد کامل
                </button>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigateToCheckout();
                  }}
                  className="w-full py-3 bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>تسویه حساب</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
