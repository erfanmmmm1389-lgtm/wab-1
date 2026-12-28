import React from 'react';
import { CurrentPage } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { toPersianDigits } from '../utils/formatPrice';
import { Home, Compass, Layers, Heart, ShoppingBag } from 'lucide-react';

interface MobileBottomNavProps {
  currentPage: CurrentPage;
  onNavigate: (page: CurrentPage) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  onNavigate,
}) => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { favorites } = useFavorites();

  const navItems = [
    { id: 'home', label: 'خانه', icon: Home },
    { id: 'shop', label: 'فروشگاه', icon: Compass },
    { id: 'collections', label: 'کالکشن‌ها', icon: Layers },
    {
      id: 'favorites',
      label: 'علاقه‌مندی',
      icon: Heart,
      badge: favorites.length > 0 ? toPersianDigits(favorites.length) : undefined,
    },
    {
      id: 'cart-action',
      label: 'سبد خرید',
      icon: ShoppingBag,
      badge: totalItemsCount > 0 ? toPersianDigits(totalItemsCount) : undefined,
      action: () => setIsCartOpen(true),
    },
  ];

  return (
    <nav
      aria-label="ناوبری سریع موبایل"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FBFBF9]/95 backdrop-blur-md border-t border-neutral-300 py-1.5 px-2 pb-[calc(0.4rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  onNavigate(item.id as CurrentPage);
                }
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors relative ${
                isActive ? 'text-neutral-950 font-bold' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {item.badge && (
                  <span className="absolute -top-1.5 -left-2 min-w-4 h-4 px-1 rounded-full bg-neutral-950 text-white text-[9px] font-bold flex items-center justify-center tabular-nums leading-none">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 leading-none tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
