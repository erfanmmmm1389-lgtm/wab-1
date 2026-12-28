import React from 'react';
import { useCart } from '../context/CartContext';
import { Check, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage, dismissToast, setIsCartOpen } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-8 z-50 flex items-center justify-between gap-4 bg-[#111111] text-white px-5 py-3.5 shadow-2xl border border-neutral-800 text-sm max-w-md animate-in fade-in slide-in-from-bottom-3 duration-200">
      <div className="flex items-center gap-2.5">
        <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center shrink-0">
          <Check className="w-3 h-3 stroke-[3]" />
        </span>
        <span className="font-medium text-xs md:text-sm text-neutral-200">{toastMessage}</span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => {
            dismissToast();
            setIsCartOpen(true);
          }}
          className="text-xs text-white underline underline-offset-4 hover:text-neutral-300 font-medium px-1"
        >
          مشاهده سبد
        </button>
        <button
          onClick={dismissToast}
          aria-label="بستن پیام"
          className="text-neutral-400 hover:text-white p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
