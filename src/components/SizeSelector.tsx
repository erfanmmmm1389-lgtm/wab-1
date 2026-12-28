import React from 'react';
import { Size } from '../types';

interface SizeSelectorProps {
  sizes: Size[];
  availableSizes: Size[];
  selectedSize: Size;
  onChange: (size: Size) => void;
  onOpenGuide?: () => void;
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  availableSizes,
  selectedSize,
  onChange,
  onOpenGuide,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-neutral-900">
          انتخاب سایز: <span className="font-mono text-neutral-600">{selectedSize}</span>
        </span>
        {onOpenGuide && (
          <button
            type="button"
            onClick={onOpenGuide}
            className="text-xs text-neutral-600 underline underline-offset-4 hover:text-black transition-colors"
          >
            راهنمای سایز
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {sizes.map((size) => {
          const isAvailable = availableSizes.includes(size);
          const isSelected = selectedSize === size;

          return (
            <button
              key={size}
              type="button"
              disabled={!isAvailable}
              onClick={() => isAvailable && onChange(size)}
              className={`min-w-11 h-11 px-3 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center relative ${
                isSelected
                  ? 'bg-neutral-900 text-white shadow-xs border border-neutral-900'
                  : isAvailable
                  ? 'bg-white text-neutral-800 border border-neutral-300 hover:border-neutral-900'
                  : 'bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed line-through'
              }`}
            >
              {size}
              {!isAvailable && (
                <span className="sr-only">ناموجود</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
