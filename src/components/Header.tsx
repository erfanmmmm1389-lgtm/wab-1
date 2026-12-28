import React, { useState } from 'react';
import { CurrentPage } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { toPersianDigits } from '../utils/formatPrice';
import { Search, Heart, ShoppingBag, Menu, X, ArrowLeft } from 'lucide-react';

interface HeaderProps {
  currentPage: CurrentPage;
  onNavigate: (page: CurrentPage, param?: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
}) => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { favorites } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; page: CurrentPage; param?: string }[] = [
    { label: 'فروشگاه', page: 'shop' },
    { label: 'کالکشن‌ها', page: 'collections' },
    { label: 'دسته‌بندی‌ها', page: 'categories' },
    { label: 'جدیدترین‌ها', page: 'shop', param: 'new-arrival' },
    { label: 'پرفروش‌ها', page: 'shop', param: 'bestseller' },
    { label: 'درباره ما', page: 'about' },
  ];

  const handleMobileNavClick = (page: CurrentPage, param?: string) => {
    onNavigate(page, param);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#111111] text-neutral-300 text-[11px] py-1.5 px-4 text-center tracking-wide font-medium border-b border-neutral-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="hidden sm:inline text-neutral-400">طراحی شده برای سبک زندگی مدرن شهری</span>
          <span className="mx-auto sm:mx-0">ارسال رایگان سراسر کشور برای خریدهای بالای ۲,۰۰۰,۰۰۰ تومان</span>
          <span className="hidden md:inline text-neutral-400">پشتیبانی: ۰۲۱-۸۸۴۲۹۰۱۱</span>
        </div>
      </div>

      {/* Main Header complying with Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FBFBF9]/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Mobile Menu Button (Mobile only) */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 text-neutral-800 hover:text-black focus:outline-hidden"
              aria-label="باز کردن منو"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-1.5 text-neutral-800 hover:text-black"
              aria-label="جستجو"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-right group focus:outline-hidden"
            >
              <span className="font-extrabold text-xl sm:text-2xl md:text-3xl tracking-tight text-neutral-950 font-sans block leading-none">
                RAVEN
              </span>
              <span className="text-[10px] tracking-widest text-neutral-500 font-medium block mt-0.5">
                ریـــون
              </span>
            </button>
          </div>

          {/* Zone 2: Clean 4-6 text navigation links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider text-neutral-700">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => onNavigate(link.page, link.param)}
                className={`py-1.5 transition-colors relative hover:text-black ${
                  currentPage === link.page && !link.param
                    ? 'text-black font-bold'
                    : ''
                }`}
              >
                {link.label}
                {currentPage === link.page && !link.param && (
                  <span className="absolute bottom-0 right-0 left-0 h-[2px] bg-black" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1-2 primary actions (Search, Favorites, Cart) */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 text-xs text-neutral-600 hover:text-black border border-neutral-300 hover:border-black transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>جستجو...</span>
            </button>

            {/* Favorites Icon */}
            <button
              type="button"
              onClick={() => onNavigate('favorites')}
              className={`p-2 text-neutral-700 hover:text-black relative transition-colors ${
                currentPage === 'favorites' ? 'text-black' : ''
              }`}
              aria-label="علاقه‌مندی‌ها"
            >
              <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'fill-neutral-900 stroke-neutral-900' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute top-1 left-1 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                  {toPersianDigits(favorites.length)}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-neutral-800 hover:text-black relative transition-colors flex items-center gap-1"
              aria-label="سبد خرید"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute top-1 left-1 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                  {toPersianDigits(totalItemsCount)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-[#FBFBF9] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
            <div>
              <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
                <div>
                  <span className="text-xl font-black text-black">RAVEN</span>
                  <span className="text-xs text-neutral-500 mr-2">ریون</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-neutral-600 hover:text-black"
                  aria-label="بستن منو"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-5 space-y-1">
                <button
                  onClick={() => handleMobileNavClick('home')}
                  className={`w-full text-right py-3 text-sm font-bold border-b border-neutral-200/60 ${
                    currentPage === 'home' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  صفحه اصلی
                </button>
                <button
                  onClick={() => handleMobileNavClick('shop')}
                  className={`w-full text-right py-3 text-sm font-bold border-b border-neutral-200/60 ${
                    currentPage === 'shop' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  تمام محصولات فروشگاه
                </button>
                <button
                  onClick={() => handleMobileNavClick('collections')}
                  className={`w-full text-right py-3 text-sm font-bold border-b border-neutral-200/60 ${
                    currentPage === 'collections' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  کالکشن‌های فصلی
                </button>
                <button
                  onClick={() => handleMobileNavClick('categories')}
                  className={`w-full text-right py-3 text-sm font-bold border-b border-neutral-200/60 ${
                    currentPage === 'categories' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  دسته‌بندی پوشاک
                </button>
                <button
                  onClick={() => handleMobileNavClick('favorites')}
                  className={`w-full text-right py-3 text-sm font-bold border-b border-neutral-200/60 flex items-center justify-between ${
                    currentPage === 'favorites' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  <span>علاقه‌مندی‌ها</span>
                  {favorites.length > 0 && (
                    <span className="text-xs bg-neutral-200 px-2 py-0.5 rounded-full font-mono">
                      {toPersianDigits(favorites.length)}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => handleMobileNavClick('about')}
                  className={`w-full text-right py-3 text-sm font-bold border-b border-neutral-200/60 ${
                    currentPage === 'about' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  درباره برند ریون
                </button>
                <button
                  onClick={() => handleMobileNavClick('contact')}
                  className={`w-full text-right py-3 text-sm font-bold ${
                    currentPage === 'contact' ? 'text-black' : 'text-neutral-700'
                  }`}
                >
                  تماس و شعب استودیو
                </button>
              </div>
            </div>

            <div className="p-5 border-t border-neutral-200 bg-neutral-100 text-xs text-neutral-600 space-y-2">
              <p className="font-semibold text-neutral-900">استودیو ریون - تهران</p>
              <p>خیابان ولیعصر، نرسیده به میدان تجریش</p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('shop');
                  }}
                  className="w-full py-2.5 bg-neutral-900 text-white text-center font-semibold text-xs flex items-center justify-center gap-2"
                >
                  <span>ورود به فروشگاه</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
