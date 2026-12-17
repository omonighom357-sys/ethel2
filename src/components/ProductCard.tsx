import React from 'react';
import { Eye, ShoppingBag } from 'lucide-react';
import { Product } from '../types/shop';
import { ResilientImage } from './BrandMark';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  onQuickAdd,
}) => {
  const minLength = Math.min(...product.availableLengths);
  const maxLength = Math.max(...product.availableLengths);

  return (
    <article className="group bg-white border border-[#B89352]/20 rounded-xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(38,24,26,0.09)] hover:border-[#B89352]/45 flex flex-col">
      {/* Crisp Product Portrait */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4ECE6] text-left cursor-pointer block"
        aria-label={`View details for ${product.name}`}
      >
        <ResilientImage
          src={product.image}
          alt={`${product.name} — ${product.texture} luxury wig`}
          fallbackTitle={product.name}
          fallbackSubtitle={product.collectionLabel}
          className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] ${
            product.imagePosition || 'object-top'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#26181A]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </button>

      {/* Product Body (100% Price-Free) */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8C6D3F] font-medium">
            <span className="truncate">{product.collectionLabel}</span>
            <span className="shrink-0 text-[#6B5356]">{product.availability}</span>
          </div>

          <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#26181A] leading-snug">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="text-left hover:text-[#8F2D49] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 text-xs text-[#6B5356] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>

          <div className="mt-3.5 pt-3 border-t border-[#26181A]/8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4A3538]">
            <span>{product.texture}</span>
            <span aria-hidden="true" className="text-[#B89352]">·</span>
            <span className="tabular-nums">
              {minLength}&quot;–{maxLength}&quot;
            </span>
            <span aria-hidden="true" className="text-[#B89352]">·</span>
            <span>
              {product.availableColours.length} Shade{product.availableColours.length > 1 ? 's' : ''}
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#8F2D49]">
              Enquire for Price
            </span>
            <span className="text-[11px] text-[#6B5356] truncate">{product.laceType}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#26181A] border border-[#B89352]/40 rounded-lg hover:border-[#8F2D49] hover:text-[#8F2D49] transition-all active:scale-[0.98] cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Details</span>
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-lg transition-all active:scale-[0.98] cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
