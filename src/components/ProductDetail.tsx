/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft, Heart, ShoppingBag, Calendar, Check, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
  onBack: () => void;
  onOpenBooking: (productName?: string) => void;
}

export default function ProductDetail({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onBack,
  onOpenBooking
}: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'Original');
  const [activeAccordion, setActiveAccordion] = useState<string | null>('vision');
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ transform: 'scale(1)' });
  const [showAlert, setShowAlert] = useState(false);

  // Simple zoom effect on product image hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.5)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: 'scale(1)' });
  };

  const handleAddToBag = () => {
    onAddToBag(product, selectedSize);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-4 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      id={`product-page-${product.id}`}
    >
      {/* Back Button */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#73777b] hover:text-primary-coat transition-colors group"
          id={`btn-back-to-catalog`}
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Evening Wear
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left Column: Product Photography with Zoom */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div
            className="relative overflow-hidden aspect-[3/4] bg-neutral-100 border border-secondary-fixed/30 cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            id="product-detail-hero-zoom-container"
          >
            <img
              src={product.imageUrl}
              alt={product.altText}
              style={zoomStyle}
              className="w-full h-full object-cover transition-transform duration-200"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 bg-black/60 text-white font-sans text-[9px] tracking-wider uppercase px-2.5 py-1 backdrop-blur-sm pointer-events-none">
              Hover to magnify couture micro-stitch work
            </div>
          </div>
          <p className="font-sans text-[11px] text-on-surface-variant/70 italic text-center leading-relaxed">
            * Every garment is completed in our private atelier in Milan using authentic heritage techniques.
          </p>
        </div>

        {/* Right Column: Information & Options */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            {/* Breadcrumb path */}
            <nav className="mb-4">
              <ol className="flex items-center space-x-2 font-sans text-[10px] uppercase text-[#73777b] tracking-wider">
                <li><span className="hover:text-primary-coat cursor-pointer" onClick={onBack}>Home</span></li>
                <li className="text-secondary-fixed-dim">/</li>
                <li><span className="hover:text-primary-coat cursor-pointer" onClick={onBack}>Evening Wear</span></li>
                <li className="text-secondary-fixed-dim">/</li>
                <li><span className="text-primary-coat font-semibold">{product.name}</span></li>
              </ol>
            </nav>

            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-primary-coat leading-tight">
              {product.name}
            </h1>
            <p className="font-sans text-xl text-primary-coat tracking-wider mt-3 font-semibold">
              {product.formattedPrice}
            </p>

            <p className="font-sans text-sm text-[#43474b] mt-5 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Colors select (swatches) */}
            <div className="mt-8 border-t border-secondary-fixed/50 pt-6">
              <span className="block font-sans text-xs tracking-wider uppercase text-[#1a1c1c] font-semibold mb-3">
                Atelier Colorways Select: <span className="font-normal text-on-surface-variant ml-1">{selectedColor}</span>
              </span>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-8 px-4 rounded-full font-sans text-xs border uppercase tracking-wider transition-all ${
                      selectedColor === color
                        ? 'border-primary-coat bg-primary-coat text-white shadow-sm'
                        : 'border-secondary-fixed/70 hover:border-primary-coat text-on-surface-variant bg-white'
                    }`}
                    id={`detail-color-${color.replace(' ', '-')}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes selection */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-3">
                <span className="font-sans text-xs tracking-wider uppercase text-[#1a1c1c] font-semibold">
                  Atelier Size Specs:
                </span>
                <button
                  onClick={() => onOpenBooking(product.name)}
                  className="font-sans text-[11px] underline tracking-wider uppercase text-[#73777b] hover:text-primary-coat transition-colors"
                >
                  Custom Fit Profiler
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {['XS', 'S', 'M', 'L', 'XL'].map(sz => {
                  const isAvailable = product.sizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      disabled={!isAvailable}
                      onClick={() => setSelectedSize(sz)}
                      className={`font-sans py-3 text-xs tracking-widest uppercase border transition-all ${
                        !isAvailable
                          ? 'bg-[#f3f3f4] text-[#c3c7cb] border-transparent cursor-not-allowed line-through'
                          : selectedSize === sz
                          ? 'border-primary-coat bg-primary-coat text-white font-semibold'
                          : 'border-secondary-fixed hover:border-primary-coat bg-white'
                      }`}
                      id={`detail-size-select-${sz}`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={handleAddToBag}
                className="w-full bg-primary-coat hover:bg-rose-gold hover:text-[#2f1314] text-white font-sans text-sm tracking-widest font-semibold uppercase py-4 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                id="btn-add-to-bag"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                ADD TO SHOPPING BAG
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className="w-full border border-secondary-fixed bg-transparent hover:bg-[#eeeeee] text-primary-coat font-sans text-sm tracking-widest uppercase py-3.5 transition-all flex items-center justify-center gap-2"
                id="btn-add-to-wishlist"
              >
                <Heart className={`w-4 h-4 stroke-[1.5] ${isWishlisted ? 'fill-tertiary-rose text-tertiary-rose' : ''}`} />
                {isWishlisted ? 'REMOVE FROM COUTURE LIST' : 'STORE IN SAVED FAVORITES'}
              </button>
            </div>

            {/* Alert for added garment */}
            <AnimatePresence>
              {showAlert && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 p-3 bg-[#e2c0b5]/25 border border-[#e2c0b5] text-tertiary-rose rounded flex items-center gap-2.5"
                  id="success-add-msg"
                >
                  <Check className="w-4.5 h-4.5 text-tertiary-rose shrink-0" />
                  <span className="font-sans text-xs tracking-wider">
                    Excellent choice. The <strong>{product.name} (Size {selectedSize})</strong> was added to your Shopping Bag.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Appointment CTA */}
            <div className="mt-8 p-4 bg-[#f0e0c8]/25 border border-secondary-fixed/55 rounded flex flex-col gap-2.5">
              <div className="flex gap-2">
                <Calendar className="w-4.5 h-4.5 text-[#4f4533] shrink-0 mt-0.5" />
                <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-on-secondary-fixed-variant">
                  Luxury In-Person Experience Available
                </h4>
              </div>
              <p className="font-sans text-xs text-[#4f4533]/85 leading-relaxed">
                Prefer trying on the Silhouette before purchasing? Schedule an intimate 1-on-1 private fitting in our New York, London, or Paris showrooms.
              </p>
              <button
                onClick={() => onOpenBooking(product.name)}
                className="self-start font-sans text-xs font-semibold underline tracking-widest uppercase text-primary-coat hover:text-tertiary-rose transition-colors"
                id="btn-detail-appointment-trigger"
              >
                Arrange Private Session
              </button>
            </div>
          </div>

          {/* Premium Accordions */}
          <div className="mt-12 border-t border-secondary-fixed/60 pt-4">
            {/* Accordion 1: Archival vision */}
            <div className="border-b border-secondary-fixed/35 py-3">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'vision' ? null : 'vision')}
                className="w-full flex justify-between items-center text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#1a1c1c]"
                id="btn-accordion-vision"
              >
                <span>The Archival vision</span>
                <span className="text-lg font-light">{activeAccordion === 'vision' ? '−' : '+'}</span>
              </button>
              {activeAccordion === 'vision' && (
                <div className="mt-3 font-sans text-xs text-on-surface-variant font-light leading-relaxed pr-2">
                  {product.longDescription}
                </div>
              )}
            </div>

            {/* Accordion 2: Materials */}
            <div className="border-b border-secondary-fixed/35 py-3">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'materials' ? null : 'materials')}
                className="w-full flex justify-between items-center text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#1a1c1c]"
                id="btn-accordion-materials"
              >
                <span>Fabric specs & tailoring mills</span>
                <span className="text-lg font-light">{activeAccordion === 'materials' ? '−' : '+'}</span>
              </button>
              {activeAccordion === 'materials' && (
                <div className="mt-3 font-sans text-xs text-on-surface-variant font-light leading-relaxed pr-2">
                  <p className="font-semibold mb-1">Couture textiles specifications:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Woven Mill: Como Silk Distillers, Northern Italy & Biella Woolmills</li>
                    <li>Blend ratio: {product.fabrics.join(', ')}</li>
                    <li>Thread count / Draping density: Ultra luxury premium thread count</li>
                    <li>Zippers & Hardware: Hidden Japanese YKK invisible fasteners</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Accordion 3: Sizing dimensions */}
            <div className="border-b border-secondary-fixed/35 py-3">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'dimensions' ? null : 'dimensions')}
                className="w-full flex justify-between items-center text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#1a1c1c]"
                id="btn-accordion-dimensions"
              >
                <span>Model measurements</span>
                <span className="text-lg font-light">{activeAccordion === 'dimensions' ? '−' : '+'}</span>
              </button>
              {activeAccordion === 'dimensions' && (
                <div className="mt-3 font-sans text-xs text-on-surface-variant font-light leading-relaxed pr-2">
                  {product.modelDetail}
                </div>
              )}
            </div>

            {/* Accordion 4: Garment Care */}
            <div className="border-b border-secondary-fixed/35 py-3">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'care' ? null : 'care')}
                className="w-full flex justify-between items-center text-left font-sans text-xs font-semibold uppercase tracking-widest text-[#1a1c1c]"
                id="btn-accordion-care"
              >
                <span>Garment conservation & care</span>
                <span className="text-lg font-light">{activeAccordion === 'care' ? '−' : '+'}</span>
              </button>
              {activeAccordion === 'care' && (
                <div className="mt-3 font-sans text-xs text-on-surface-variant font-light leading-relaxed pr-2">
                  {product.garmentCare}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
