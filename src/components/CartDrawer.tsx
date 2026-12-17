import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/catalog';
import { CartItem } from '../types/shop';
import { ResilientImage } from './BrandMark';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onBrowseShop,
}) => {
  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="animate-ethel-backdrop fixed inset-0 bg-[#26181A]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="animate-ethel-drawer relative z-10 w-full max-w-md bg-[#FBF8F5] h-full shadow-2xl border-l border-[#B89352]/25 flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#B89352]/20 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8F2D49]" />
            <h2 className="font-serif text-2xl font-semibold text-[#26181A]">
              Your Shopping Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#26181A] hover:bg-[#F4ECE6] min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items (Price-Free) */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F4ECE6] border border-[#B89352]/30 flex items-center justify-center text-[#B89352] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#26181A]">
                Your Bag Is Empty
              </h3>
              <p className="mt-2 text-xs text-[#6B5356] max-w-xs mx-auto leading-relaxed">
                Explore our Deep Wave, Bone Straight, Body Wave, Bouncing Curls, and Pixie Curls
                collections to select your crown.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-6 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full transition-colors cursor-pointer min-h-[42px]"
              >
                Explore Wigs
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-4 p-3.5 rounded-xl bg-white border border-[#B89352]/20"
              >
                <div className="w-20 h-24 rounded-lg overflow-hidden bg-[#F4ECE6] shrink-0">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold text-[#26181A] leading-snug">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        className="text-[#9A8588] hover:text-[#8F2D49] p-1 cursor-pointer shrink-0"
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#6B5356] mt-0.5">
                      {item.selectedLength}&quot; · {item.selectedColour}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#8C6D3F] mt-1">
                      Quote Confirmed on Enquiry
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-[#B89352]/35 rounded-md bg-[#FBF8F5]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartKey, -1)}
                        className="p-1.5 text-[#26181A] hover:bg-[#F4ECE6] cursor-pointer min-w-[30px] min-h-[30px] flex items-center justify-center"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartKey, 1)}
                        className="p-1.5 text-[#26181A] hover:bg-[#F4ECE6] cursor-pointer min-w-[30px] min-h-[30px] flex items-center justify-center"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-[11px] font-medium text-[#6B5356]">
                      {item.laceType}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#B89352]/20 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#6B5356]">Total Units Selected</span>
                <span className="font-semibold text-[#26181A] tabular-nums">
                  {totalCount} unit{totalCount === 1 ? '' : 's'}
                </span>
              </div>
              <p className="text-[11px] text-[#8C6D3F] leading-relaxed">
                {STORE_CONFIG.enquiryNotice}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full transition-all active:scale-[0.98] cursor-pointer min-h-[46px]"
            >
              <span>Proceed to Order Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
