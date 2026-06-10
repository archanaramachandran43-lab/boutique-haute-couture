/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { X, Search } from 'lucide-react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function SearchModal({ isOpen, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const hotTags = ['Silk', 'Velvet', 'Satin', 'Crimson', 'Charcoal', 'Midnight Blue'];

  // Refocus input
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const filtered = INITIAL_PRODUCTS.filter(p => {
      const q = query.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fabrics.some(f => f.toLowerCase().includes(q)) ||
        p.colors.some(c => c.toLowerCase().includes(q))
      );
    });
    setResults(filtered);
  }, [query]);

  const handleSelect = (product: Product) => {
    onSelectProduct(product);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Search container */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-4xl mx-auto mt-20 md:mt-28 bg-[#f9f9f9] shadow-2xl p-6 md:p-10 border border-secondary-fixed/40 rounded-lg z-50"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-on-surface-variant font-semibold">
                ARCHIVE EXPLORATION
              </span>
              <button
                onClick={onClose}
                className="text-primary-coat hover:opacity-75 transition-opacity"
                aria-label="Close search"
                id="btn-close-search"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Search inputs */}
            <div className="relative border-b border-secondary-fixed focus-within:border-primary-coat py-4 transition-all duration-300">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search archive gowns, fine silks, premium velvets..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full bg-[#f9f9f9] text-[#1a1c1c] placeholder-[#73777b] text-xl font-playfair font-normal focus:outline-none pr-10"
                id="search-input-field"
              />
              <Search className="absolute right-2 top-5 text-[#73777b] w-5 h-5 stroke-[1.5]" />
            </div>

            {/* Hot Tags */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="font-sans text-[10px] tracking-wider uppercase text-on-surface-variant/60 mr-2">
                Suggested Tags:
              </span>
              {hotTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="font-sans text-xs uppercase px-3 py-1 border border-secondary-fixed/50 rounded-full hover:border-primary-coat hover:bg-white text-on-surface-variant transition-all"
                  id={`tag-suggest-${tag.toLowerCase().replace(' ', '-')}`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Dynamic Results */}
            <div className="mt-10 overflow-y-auto max-h-[60vh] pr-2">
              {results.length > 0 ? (
                <div>
                  <h3 className="font-sans text-[10px] tracking-widest uppercase text-on-surface-variant/70 border-b border-secondary-fixed/35 pb-2 mb-4">
                    MATCHING SILHOUETTES ({results.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSelect(product)}
                        className="flex items-center gap-4 p-2 hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-secondary-fixed/30 rounded"
                        id={`search-result-${product.id}`}
                      >
                        <div className="w-16 h-20 bg-neutral-200 overflow-hidden flex-shrink-0">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="text-left">
                          <h4 className="font-playfair text-base text-primary-coat group-hover:text-tertiary-rose transition-colors">
                            {product.name}
                          </h4>
                          <span className="font-sans text-xs text-on-surface-variant tracking-widest uppercase">
                            {product.formattedPrice}
                          </span>
                          <p className="font-sans text-[10px] text-on-surface-variant/70 mt-1 line-clamp-1">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : query.trim() !== '' ? (
                <div className="text-center py-10">
                  <p className="font-playfair italic text-lg text-on-surface-variant">
                    "No matches found in our current archives."
                  </p>
                  <button
                    onClick={() => setQuery('')}
                    className="font-sans text-xs tracking-widest uppercase border border-secondary-fixed px-6 py-2 mt-4 hover:border-primary-coat transition-all"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="py-8 text-center text-on-surface-variant/50">
                  <p className="font-playfair italic text-lg">
                    "Crafting is the future of evening wear..."
                  </p>
                  <p className="font-sans text-xs uppercase tracking-widest mt-1 opacity-70">
                    Boutique Haute Couture
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
