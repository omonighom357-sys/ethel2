import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppUrl, STORE_CONFIG } from '../data/catalog';
import { Product } from '../types/shop';
import { ResilientImage } from './BrandMark';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    length: number,
    colour: string,
    quantity: number
  ) => void;
  onOpenCart: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenCart,
}) => {
  const [selectedLength, setSelectedLength] = useState<number>(0);
  const [selectedColour, setSelectedColour] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedLength(product.availableLengths[0]);
      setSelectedColour(product.availableColours[0]);
      setQuantity(1);
      setActiveImageIdx(0);
      setAddedFeedback(false);
    }
  }, [product]);

  if (!product) return null;

  const baseLength = product.availableLengths[0];
  const gallery = product.galleryImages?.length ? product.galleryImages : [product.image];
  const activeImage = gallery[activeImageIdx] || product.image;

  const handleAdd = () => {
    onAddToCart(
      product,
      selectedLength || baseLength,
      selectedColour || product.availableColours[0],
      quantity
    );
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2800);
  };

  const whatsappEnquiryUrl = buildWhatsAppUrl(
    `Hello Ethel Luxury Hair Studio, I would like to enquire about pricing and availability for:\n• Wig: ${product.name}\n• Texture: ${product.texture}\n• Preferred Length: ${selectedLength}"\n• Preferred Shade: ${selectedColour}\n• Quantity: ${quantity}\n• Lace: ${product.laceType}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="animate-ethel-backdrop fixed inset-0 bg-[#26181A]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-ethel-page-enter relative z-10 w-full max-w-4xl bg-[#FBF8F5] border border-[#B89352]/35 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col lg:grid lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-white/90 text-[#26181A] hover:bg-white shadow-sm cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center transition-transform active:scale-95"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Multi-Image Portrait Gallery */}
        <div className="lg:col-span-5 bg-[#F4ECE6] flex flex-col">
          <div className="relative aspect-[4/3] lg:aspect-[3/4] flex-1 overflow-hidden min-h-[260px]">
            <ResilientImage
              src={activeImage}
              alt={`${product.name} — view ${activeImageIdx + 1}`}
              fallbackTitle={product.name}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                product.imagePosition || 'object-top'
              }`}
            />
          </div>

          {gallery.length > 1 && (
            <div className="p-3 bg-white/90 border-t border-[#B89352]/20 flex items-center gap-2.5 overflow-x-auto">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-14 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                    activeImageIdx === idx
                      ? 'border-[#8F2D49] shadow-sm'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                >
                  <ResilientImage
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Specifications & Price-Free Purchase Module */}
        <div className="lg:col-span-7 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold">
              <span>{product.collectionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>

            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#26181A]">
              {product.name}
            </h2>

            <p className="mt-2.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#8F2D49]">
              Enquire for Price · Custom Quote Available
            </p>

            <p className="mt-3 text-sm text-[#4A3538] leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Quick Spec Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3 py-3.5 border-y border-[#B89352]/20 text-xs">
              <div>
                <span className="text-[#8C6D3F] block text-[10px] uppercase tracking-[0.14em]">
                  Lace Construction
                </span>
                <span className="font-semibold text-[#26181A]">{product.laceType}</span>
              </div>
              <div>
                <span className="text-[#8C6D3F] block text-[10px] uppercase tracking-[0.14em]">
                  Hair Density
                </span>
                <span className="font-semibold text-[#26181A]">{product.density}</span>
              </div>
            </div>

            {/* Length Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#26181A]">
                  Select Preferred Length
                </label>
                <span className="text-[11px] font-semibold text-[#8C6D3F] tabular-nums">
                  Available: {Math.min(...product.availableLengths)}&quot;–{Math.max(...product.availableLengths)}&quot;
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.availableLengths.map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setSelectedLength(len)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer tabular-nums min-h-[38px] ${
                      selectedLength === len
                        ? 'bg-[#8F2D49] text-white border-[#8F2D49]'
                        : 'bg-white text-[#26181A] border-[#B89352]/35 hover:border-[#8F2D49]'
                    }`}
                  >
                    {len}&quot;
                  </button>
                ))}
              </div>
            </div>

            {/* Colour Selector */}
            <div className="mt-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#26181A] mb-2">
                Select Shade
              </label>
              <div className="flex flex-wrap gap-2">
                {product.availableColours.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColour(col)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all cursor-pointer min-h-[38px] ${
                      selectedColour === col
                        ? 'bg-[#26181A] text-white border-[#26181A]'
                        : 'bg-white text-[#26181A] border-[#B89352]/35 hover:border-[#26181A]'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Craftsmanship Highlights */}
            <ul className="mt-5 space-y-1.5 text-xs text-[#4A3538]">
              {product.craftDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#B89352] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purchase & Enquiry Controls */}
          <div className="pt-4 border-t border-[#B89352]/20 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              {/* Quantity Stepper */}
              <div className="inline-flex items-center border border-[#B89352]/40 rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-[#26181A] hover:bg-[#F4ECE6] cursor-pointer min-w-[40px] min-h-[42px] flex items-center justify-center"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-semibold tabular-nums text-[#26181A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5 text-[#26181A] hover:bg-[#F4ECE6] cursor-pointer min-w-[40px] min-h-[42px] flex items-center justify-center"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-lg transition-all active:scale-[0.98] cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{addedFeedback ? 'Added to Bag' : 'Add to Bag'}</span>
              </button>
            </div>

            {addedFeedback && (
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#F4ECE6] border border-[#B89352]/35 text-xs text-[#26181A]">
                <span>
                  Added {quantity} × {product.name} ({selectedLength}&quot;) to your bag.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="font-semibold text-[#8F2D49] underline cursor-pointer shrink-0"
                >
                  View Bag
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href={whatsappEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F7A4C] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Enquire About This Wig on WhatsApp</span>
              </a>
              <span className="text-[11px] text-[#6B5356] tabular-nums">
                Studio Hotline: {STORE_CONFIG.phoneDisplay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
