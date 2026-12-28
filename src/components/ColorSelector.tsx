import React from 'react';
import { ColorVariant } from '../types';
import { Check } from 'lucide-react';

interface ColorSelectorProps {
  colors: ColorVariant[];
  availableColors: ColorVariant[];
  selectedColor: ColorVariant;
  onChange: (color: ColorVariant) => void;
}

export const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors,
  availableColors,
  selectedColor,
  onChange,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-semibold text-neutral-900">رنگ انتخابی:</span>
        <span className="text-neutral-600">{selectedColor.name}</span>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        {colors.map((color) => {
          const isAvailable = availableColors.some((c) => c.name === color.name);
          const isSelected = selectedColor.name === color.name;

          return (
            <button
              key={color.name}
              type="button"
              disabled={!isAvailable}
              onClick={() => isAvailable && onChange(color)}
              title={color.name}
              className={`group relative w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                isSelected
                  ? 'ring-2 ring-neutral-900 ring-offset-2'
                  : 'hover:scale-105 ring-1 ring-neutral-300'
              } ${!isAvailable ? 'opacity-30 cursor-not-allowed' : ''}`}
              style={{ backgroundColor: color.hex }}
            >
              {isSelected && (
                <Check
                  className={`w-3.5 h-3.5 ${
                    // determine if text should be light or dark based on hex brightness
                    color.hex.toLowerCase() === '#ebeae5' ||
                    color.hex.toLowerCase() === '#f7f7f8' ||
                    color.hex.toLowerCase() === '#d7dfe5' ||
                    color.hex.toLowerCase() === '#dcd4c4' ||
                    color.hex.toLowerCase() === '#f0efea'
                      ? 'text-neutral-900'
                      : 'text-white'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
