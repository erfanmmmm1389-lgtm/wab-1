import React, { useState } from 'react';
import { CartItem as CartItemType, Size, ColorVariant } from '../types';
import { formatPrice } from '../utils/formatPrice';
import { QuantitySelector } from './QuantitySelector';
import { useCart } from '../context/CartContext';
import { Trash2, Edit3, Check } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
  onNavigateToProduct?: (productId: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onNavigateToProduct }) => {
  const { updateQuantity, removeFromCart, updateItemOptions } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedSize, setSelectedSize] = useState<Size>(item.size);
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(item.color);

  const handleSaveOptions = () => {
    updateItemOptions(item.id, selectedSize, selectedColor);
    setIsEditing(false);
  };

  return (
    <div className="py-4 border-b border-neutral-200/80 flex gap-3 sm:gap-4 group">
      {/* Product Image */}
      <div
        onClick={() => onNavigateToProduct?.(item.productId)}
        className="w-20 sm:w-24 aspect-[3/4] bg-neutral-100 shrink-0 overflow-hidden cursor-pointer border border-neutral-200"
      >
        <img
          src={item.product.images[0]}
          alt={item.product.persianName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4
              onClick={() => onNavigateToProduct?.(item.productId)}
              className="text-xs sm:text-sm font-semibold text-neutral-900 cursor-pointer hover:underline line-clamp-1"
            >
              {item.product.persianName}
            </h4>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-neutral-400 hover:text-red-600 p-1 transition-colors"
              aria-label="حذف از سبد"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-neutral-500 font-sans tracking-wide mt-0.5">
            {item.product.englishName}
          </p>

          {/* Current selected attributes */}
          {!isEditing ? (
            <div className="flex items-center gap-3 text-xs text-neutral-600 mt-2">
              <span className="flex items-center gap-1.5">
                <span>سایز:</span>
                <span className="font-semibold text-neutral-900 uppercase font-mono">{item.size}</span>
              </span>
              <span aria-hidden="true" className="text-neutral-300">|</span>
              <span className="flex items-center gap-1.5">
                <span>رنگ:</span>
                <span
                  className="w-3 h-3 rounded-full ring-1 ring-neutral-300"
                  style={{ backgroundColor: item.color.hex }}
                />
                <span className="font-medium text-neutral-800">{item.color.name}</span>
              </span>

              <button
                onClick={() => setIsEditing(true)}
                className="text-[11px] text-neutral-500 underline underline-offset-2 hover:text-black flex items-center gap-0.5 mr-auto"
              >
                <Edit3 className="w-3 h-3" />
                تغییر
              </button>
            </div>
          ) : (
            <div className="mt-2.5 p-2.5 bg-neutral-100 border border-neutral-200 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-neutral-600">سایز:</span>
                <div className="flex gap-1">
                  {item.product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        selectedSize === s
                          ? 'bg-neutral-900 text-white'
                          : 'bg-white text-neutral-800 border border-neutral-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-neutral-600">رنگ:</span>
                <div className="flex gap-1.5">
                  {item.product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`w-4 h-4 rounded-full ring-1 ring-neutral-300 ${
                        selectedColor.name === c.name ? 'ring-2 ring-neutral-900 ring-offset-1' : ''
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-[11px] text-neutral-500 px-2 py-1 hover:text-black"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={handleSaveOptions}
                  className="text-[11px] bg-neutral-900 text-white px-3 py-1 flex items-center gap-1 font-medium"
                >
                  <Check className="w-3 h-3" />
                  ثبت
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quantity and Price */}
        <div className="flex items-center justify-between mt-3 pt-2">
          <QuantitySelector
            quantity={item.quantity}
            max={item.product.stock}
            onChange={(q) => updateQuantity(item.id, q)}
            size="sm"
          />

          <div className="text-right">
            <span className="text-xs sm:text-sm font-bold text-neutral-900 tabular-nums">
              {formatPrice(item.product.price * item.quantity)}
            </span>
            {item.product.oldPrice && (
              <span className="block text-[10px] text-neutral-400 line-through tabular-nums">
                {formatPrice(item.product.oldPrice * item.quantity)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
