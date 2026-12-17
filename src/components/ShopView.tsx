import React, { useMemo, useState } from 'react';
import { ArrowLeft, MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { buildWhatsAppUrl, COLLECTIONS, PRODUCTS, STORE_CONFIG } from '../data/catalog';
import { AvailabilityStatus, CollectionSlug, Product } from '../types/shop';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface ShopViewProps {
  selectedCollection: CollectionSlug | 'all';
  searchQuery: string;
  onChangeCollection: (col: CollectionSlug | 'all') => void;
  onChangeSearch: (q: string) => void;
  onViewProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onBackHome: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  selectedCollection,
  searchQuery,
  onChangeCollection,
  onChangeSearch,
  onViewProduct,
  onQuickAdd,
  onBackHome,
}) => {
  const [textureFilter, setTextureFilter] = useState<string>('all');
  const [lengthFilter, setLengthFilter] = useState<string>('all');
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityStatus | 'all'>('all');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const textures = useMemo(() => Array.from(new Set(PRODUCTS.map((p) => p.texture))), []);
  const styleCategories = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.styleCategory))),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      if (selectedCollection !== 'all' && product.collection !== selectedCollection) {
        return false;
      }
      if (textureFilter !== 'all' && product.texture !== textureFilter) {
        return false;
      }
      if (styleFilter !== 'all' && product.styleCategory !== styleFilter) {
        return false;
      }
      if (availabilityFilter !== 'all' && product.availability !== availabilityFilter) {
        return false;
      }
      if (lengthFilter !== 'all') {
        const hasLen = product.availableLengths.some((len) => {
          if (lengthFilter === 'short') return len <= 12;
          if (lengthFilter === 'medium') return len >= 14 && len <= 18;
          if (lengthFilter === 'long') return len >= 20 && len <= 24;
          if (lengthFilter === 'extra-long') return len >= 26;
          return true;
        });
        if (!hasLen) return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.collectionLabel,
          product.texture,
          product.laceType,
          product.density,
          product.styleCategory,
          product.shortDescription,
          product.availableLengths.map((l) => `${l}" ${l} inch`).join(' '),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    selectedCollection,
    textureFilter,
    styleFilter,
    availabilityFilter,
    lengthFilter,
    searchQuery,
  ]);

  const hasActiveFilters =
    selectedCollection !== 'all' ||
    textureFilter !== 'all' ||
    lengthFilter !== 'all' ||
    styleFilter !== 'all' ||
    availabilityFilter !== 'all' ||
    searchQuery.trim() !== '';

  const clearAllFilters = () => {
    onChangeCollection('all');
    onChangeSearch('');
    setTextureFilter('all');
    setLengthFilter('all');
    setStyleFilter('all');
    setAvailabilityFilter('all');
  };

  return (
    <section className="py-10 sm:py-16 bg-[#FBF8F5] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#B89352]/20">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6D3F] hover:text-[#8F2D49] transition-colors cursor-pointer mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Boutique Home</span>
            </button>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#26181A]">
              The Luxury Wig <span className="italic text-[#B89352]">Catalogue</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-[#6B5356] max-w-2xl">
              {STORE_CONFIG.enquiryNotice}
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full md:w-80">
            <label htmlFor="shop-search-input" className="sr-only">
              Search wigs by name, collection, or texture
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#8C6D3F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="shop-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Search Deep Wave, 26&quot;, Pixie..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#B89352]/35 rounded-full text-[#26181A] placeholder:text-[#9A8588] focus:outline-none focus:border-[#8F2D49] min-h-[44px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5356] hover:text-[#26181A] cursor-pointer p-1"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Collection Quick Tabs */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => onChangeCollection('all')}
            className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
              selectedCollection === 'all'
                ? 'bg-[#8F2D49] text-white border-[#8F2D49]'
                : 'bg-white text-[#4A3538] border-[#B89352]/30 hover:border-[#B89352]'
            }`}
          >
            All Collections
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => onChangeCollection(col.slug)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                selectedCollection === col.slug
                  ? 'bg-[#8F2D49] text-white border-[#8F2D49]'
                  : 'bg-white text-[#4A3538] border-[#B89352]/30 hover:border-[#B89352]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>

        {/* Filter Bar Toggle (Mobile) + Filter Controls */}
        <div className="mt-5">
          <div className="flex items-center justify-between gap-4 sm:hidden mb-3">
            <button
              type="button"
              onClick={() => setShowFiltersMobile((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white border border-[#B89352]/35 rounded-lg text-[#26181A] min-h-[40px] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B89352]" />
              <span>{showFiltersMobile ? 'Hide Filters' : 'Filter Wigs'}</span>
            </button>
            <span className="text-xs text-[#6B5356] tabular-nums">
              {filteredProducts.length} unit{filteredProducts.length === 1 ? '' : 's'}
            </span>
          </div>

          <div
            className={`${
              showFiltersMobile ? 'grid' : 'hidden sm:grid'
            } grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-white p-4 rounded-xl border border-[#B89352]/20`}
          >
            <div>
              <label
                htmlFor="filter-texture"
                className="block text-[10px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-1"
              >
                Hair Texture
              </label>
              <select
                id="filter-texture"
                value={textureFilter}
                onChange={(e) => setTextureFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#FBF8F5] border border-[#B89352]/30 rounded-lg text-[#26181A] min-h-[40px]"
              >
                <option value="all">All Textures</option>
                {textures.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-length"
                className="block text-[10px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-1"
              >
                Hair Length
              </label>
              <select
                id="filter-length"
                value={lengthFilter}
                onChange={(e) => setLengthFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#FBF8F5] border border-[#B89352]/30 rounded-lg text-[#26181A] min-h-[40px]"
              >
                <option value="all">All Lengths</option>
                <option value="short">8&quot; – 12&quot; (Pixie &amp; Bob)</option>
                <option value="medium">14&quot; – 18&quot; (Shoulder)</option>
                <option value="long">20&quot; – 24&quot; (Long)</option>
                <option value="extra-long">26&quot; – 30&quot; (Extra Long)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-style"
                className="block text-[10px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-1"
              >
                Cap &amp; Lace Style
              </label>
              <select
                id="filter-style"
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#FBF8F5] border border-[#B89352]/30 rounded-lg text-[#26181A] min-h-[40px]"
              >
                <option value="all">All Cap Styles</option>
                {styleCategories.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-availability"
                className="block text-[10px] uppercase tracking-[0.16em] text-[#8C6D3F] font-semibold mb-1"
              >
                Availability
              </label>
              <select
                id="filter-availability"
                value={availabilityFilter}
                onChange={(e) =>
                  setAvailabilityFilter(e.target.value as AvailabilityStatus | 'all')
                }
                className="w-full px-3 py-2 text-xs bg-[#FBF8F5] border border-[#B89352]/30 rounded-lg text-[#26181A] min-h-[40px]"
              >
                <option value="all">All Availability</option>
                <option value="Available for Enquiry">Available for Enquiry</option>
                <option value="Ready to Wear">Ready to Wear</option>
                <option value="Made to Order">Made to Order</option>
                <option value="Limited Studio Batch">Limited Studio Batch</option>
              </select>
            </div>

            <div className="flex items-end justify-between sm:justify-end gap-3">
              <span className="hidden sm:inline text-xs text-[#6B5356] tabular-nums self-center">
                {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-4 py-2 text-xs font-semibold text-[#8F2D49] border border-[#8F2D49]/35 rounded-lg hover:bg-[#8F2D49] hover:text-white transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid or Helpful Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 3) * 70} variant="fade-up">
                <ProductCard
                  product={product}
                  onViewDetails={onViewProduct}
                  onQuickAdd={onQuickAdd}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 bg-white border border-[#B89352]/25 rounded-2xl p-10 text-center max-w-xl mx-auto">
            <h2 className="font-serif text-2xl font-semibold text-[#26181A]">
              {selectedCollection === 'uncategorised'
                ? 'No Uncategorised Units Pending Review'
                : 'Bespoke Styling Available for This Category'}
            </h2>
            <p className="mt-2 text-sm text-[#6B5356] leading-relaxed">
              {selectedCollection === 'uncategorised'
                ? 'Every uploaded studio photograph has been classified into its matching hair collection.'
                : 'We craft custom units in this texture to order — clear your filters to browse ready-to-wear stock or ask our concierge for custom availability.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#8F2D49] hover:bg-[#74223A] rounded-full transition-colors cursor-pointer min-h-[42px]"
              >
                View All Wigs
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello Ethel Luxury Hair Studio, I would like to enquire about "${
                    searchQuery || selectedCollection
                  }" units and request a quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#1F7A4C] border border-[#1F7A4C]/40 hover:bg-[#1F7A4C]/5 rounded-full transition-colors min-h-[42px]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Request a Quote</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
