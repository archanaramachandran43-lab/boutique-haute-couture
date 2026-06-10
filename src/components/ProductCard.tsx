/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Plus, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  index: number;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
  onSelect: (product: Product) => void;
}

export default function ProductCard({
  product,
  index,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onSelect
}: ProductCardProps) {
  const [showSizes, setShowSizes] = useState(false);

  // Apply visual offset as described in designers spec
  // e.g. second product has lg:mt-12, fifth product has lg:-mt-12
  const getOffsetClass = (idx: number) => {
    if (idx === 1) return 'lg:mt-12';
    if (idx === 4) return 'lg:-mt-12';
    return '';
  };

  const handleQuickAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowSizes(!showSizes);
  };

  const handleSizeSelect = (e: React.MouseEvent, size: string) => {
    e.stopPropagation();
    onQuickAdd(product, size);
    setShowSizes(false);
  };

  return (
    <div
      onClick={() => onSelect(product)}
      className={`group cursor-pointer relative bg-transparent flex flex-col justify-between ${getOffsetClass(
        index
      )}`}
      id={`product-card-${product.id}`}
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-neutral-100 border border-secondary-fixed/20 transition-all duration-300">
        {/* Main Product Image with no-referrer */}
        <img
          src={product.imageUrl}
          alt={product.altText || product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
          id={`product-img-${product.id}`}
        />

        {/* Wishlist Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-4 right-4 bg-white/70 backdrop-blur-md hover:bg-white text-primary-coat p-2 rounded-full shadow-md transition-all duration-300 transform scale-90 md:scale-100 hover:scale-110 active:scale-95"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          id={`btn-wishlist-${product.id}`}
        >
          <Heart
            className={`w-4.5 h-4.5 stroke-[1.5] transition-all ${
              isWishlisted ? 'fill-tertiary-rose text-tertiary-rose scale-105' : 'text-on-surface-variant'
            }`}
          />
        </button>

        {/* Quick Add Bottom Overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          {!showSizes ? (
            <button
              onClick={handleQuickAddClick}
              className="w-full bg-primary-coat text-white font-sans text-[10px] sm:text-xs tracking-widest uppercase py-3.5 px-4 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-accent-champagne hover:text-primary-coat flex items-center justify-center gap-1.5 shadow-lg"
              id={`quick-add-btn-${product.id}`}
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" />
              Quick Add
            </button>
          ) : (
            <div className="bg-white p-2 border border-secondary-fixed shadow-xl transform translate-y-0 transition-all duration-300">
              <span className="block font-sans text-[9px] tracking-wider text-on-surface-variant uppercase text-center mb-1.5 font-semibold">
                Select Sizing
              </span>
              <div className="grid grid-cols-4 gap-1">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={(e) => handleSizeSelect(e, sz)}
                    className="font-sans text-[10px] uppercase py-1 border border-secondary-fixed/50 hover:bg-primary-coat hover:text-white transition-all text-center rounded-sm"
                    id={`quick-select-${product.id}-${sz}`}
                  >
                    {sz}
                  </button>
                ))}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSizes(false);
                  }}
                  className="font-sans text-[10px] uppercase py-1 border border-secondary-fixed/50 bg-[#f3f3f4] text-primary-coat hover:bg-neutral-200 hover:text-primary-coat text-center rounded-sm"
                  id={`quick-add-close-${product.id}`}
                >
                  X
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Details (Text-bottom matched to original mockup layout) */}
      <div className="text-center mt-5">
        <h3 className="font-playfair text-xl md:text-2xl text-primary-coat mb-1.5 font-medium tracking-tight">
          {product.name}
        </h3>
        <p className="font-sans text-xs text-on-surface-variant font-semibold tracking-widest uppercase">
          {product.formattedPrice}
        </p>
      </div>
    </div>
  );
}
