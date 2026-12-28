import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Shirt } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  columns?: 3 | 4;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onSelectProduct,
  columns = 4,
}) => {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center border border-dashed border-neutral-300 p-8 my-6">
        <div className="w-16 h-16 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-500 mb-4">
          <Shirt className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-neutral-900 mb-2">محصولی با این مشخصات یافت نشد</h3>
        <p className="text-sm text-neutral-500 max-w-md">
          لطفاً فیلترهای اعمال‌شده را تغییر دهید یا واژه جستجوی دیگری را امتحان کنید.
        </p>
      </div>
    );
  }

  const gridColsClass =
    columns === 3
      ? 'grid-cols-2 md:grid-cols-3'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <div className={`grid ${gridColsClass} gap-3 sm:gap-5 md:gap-6`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelect={onSelectProduct}
        />
      ))}
    </div>
  );
};
