import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

interface QuantitySelectorProps {
  quantity: number;
  max: number;
  onChange: (quantity: number) => void;
  size?: 'sm' | 'md';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  max,
  onChange,
  size = 'md',
}) => {
  const isSm = size === 'sm';

  return (
    <div className={`inline-flex items-center border border-neutral-300 bg-white ${isSm ? 'h-8' : 'h-11'}`}>
      <button
        type="button"
        disabled={quantity <= 1}
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className={`flex items-center justify-center text-neutral-600 hover:text-black hover:bg-neutral-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${
          isSm ? 'w-8 h-8' : 'w-10 h-11'
        }`}
        aria-label="کاهش تعداد"
      >
        <Minus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>

      <span
        className={`font-semibold text-center text-neutral-900 tabular-nums ${
          isSm ? 'w-8 text-xs' : 'w-12 text-sm'
        }`}
      >
        {toPersianDigits(quantity)}
      </span>

      <button
        type="button"
        disabled={quantity >= max}
        onClick={() => onChange(Math.min(max, quantity + 1))}
        className={`flex items-center justify-center text-neutral-600 hover:text-black hover:bg-neutral-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${
          isSm ? 'w-8 h-8' : 'w-10 h-11'
        }`}
        aria-label="افزایش تعداد"
      >
        <Plus className={isSm ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      </button>
    </div>
  );
};
