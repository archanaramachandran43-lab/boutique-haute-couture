/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import SearchModal from './components/SearchModal';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import SalonBookingModal from './components/SalonBookingModal';
import ActiveBookings from './components/ActiveBookings';
import { Product, CartItem, SalonBooking, FilterState, ViewState } from './types';
import { INITIAL_PRODUCTS, AVAILABLE_SIZES, AVAILABLE_COLORS, AVAILABLE_FABRICS } from './data';
import { ChevronDown, RefreshCw, X, Calendar, Star, CheckCircle, Info, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // -------------------------------------------------------------
  // Persistent States with robust fallback wrapping
  // -------------------------------------------------------------
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('haute_couture_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('haute_couture_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<SalonBooking[]>(() => {
    try {
      const stored = localStorage.getItem('haute_couture_bookings');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // -------------------------------------------------------------
  // Navigation & Interactive UI States
  // -------------------------------------------------------------
  const [activeView, setActiveView] = useState<ViewState>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [itemsLimit, setItemsLimit] = useState<number>(6); // start with 6 items, clicking discover more reveals 12
  
  // Drawer / overlay visibility states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [prepopulatedProductForBooking, setPrepopulatedProductForBooking] = useState('');

  // Dropdown filter toggles
  const [openDropdown, setOpenDropdown] = useState<'size' | 'color' | 'fabric' | 'sort' | null>(null);

  // Applied Filters
  const [filters, setFilters] = useState<FilterState>({
    sizes: [],
    colors: [],
    fabrics: [],
    sortBy: 'Featured'
  });

  // Local storage synchronization
  useEffect(() => {
    try {
      localStorage.setItem('haute_couture_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('haute_couture_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.warn('Failed to save wishlist to localStorage', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('haute_couture_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.warn('Failed to save bookings to localStorage', e);
    }
  }, [bookings]);

  // -------------------------------------------------------------
  // Filter & Sorting Logic
  // -------------------------------------------------------------
  const filteredProducts = useMemo(() => {
    let result = [...INITIAL_PRODUCTS];

    // Filter by Sizes
    if (filters.sizes.length > 0) {
      result = result.filter(prod =>
        prod.sizes.some(sz => filters.sizes.includes(sz))
      );
    }

    // Filter by Luxury Colors
    if (filters.colors.length > 0) {
      result = result.filter(prod =>
        prod.colors.some(c => filters.colors.includes(c))
      );
    }

    // Filter by Premium Fabrics
    if (filters.fabrics.length > 0) {
      result = result.filter(prod =>
        prod.fabrics.some(f => filters.fabrics.includes(f))
      );
    }

    // Sorting implementation
    if (filters.sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'Name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [filters]);

  const visibleProducts = useMemo(() => {
    return filteredProducts.slice(0, itemsLimit);
  }, [filteredProducts, itemsLimit]);

  // -------------------------------------------------------------
  // Filter Action Handlers
  // -------------------------------------------------------------
  const toggleFilter = (type: 'sizes' | 'colors' | 'fabrics', value: string) => {
    setFilters(prev => {
      const current = prev[type];
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [type]: next };
    });
    setItemsLimit(6); // reset pagination when filters change
  };

  const clearFilterType = (type: 'sizes' | 'colors' | 'fabrics') => {
    setFilters(prev => ({ ...prev, [type]: [] }));
  };

  const clearAllFilters = () => {
    setFilters({
      sizes: [],
      colors: [],
      fabrics: [],
      sortBy: 'Featured'
    });
    setItemsLimit(6);
  };

  const selectSort = (mode: string) => {
    setFilters(prev => ({ ...prev, sortBy: mode }));
    setOpenDropdown(null);
  };

  // Close active dropdowns on scroll or outside tap
  const handleOutsideClick = () => {
    setOpenDropdown(null);
  };

  // -------------------------------------------------------------
  // Cart Actions
  // -------------------------------------------------------------
  const handleAddProductToBag = (product: Product, size: string) => {
    const itemId = `${product.id}-${size}`;
    setCart(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: itemId, product, selectedSize: size, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (itemId: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === itemId) {
            const nextQuantity = item.quantity + delta;
            return nextQuantity > 0 ? { ...item, quantity: nextQuantity } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItemFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // -------------------------------------------------------------
  // Wishlist Actions
  // -------------------------------------------------------------
  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.includes(product.id);
      if (exists) {
        return prev.filter(id => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  // -------------------------------------------------------------
  // Salon Booking Actions
  // -------------------------------------------------------------
  const handleAddBooking = (booking: SalonBooking) => {
    setBookings(prev => [booking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  const handleOpenBookingWithProductCtx = (productName?: string) => {
    setPrepopulatedProductForBooking(productName || '');
    setIsBookingOpen(true);
  };

  // Calculate shopping cart stats
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[#f0e0c8] text-[#1a1c1c] bg-[#f9f9f9]" onClick={handleOutsideClick}>
      {/* Search Header Overlay Component */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(prod) => {
          setSelectedProduct(prod);
          setActiveView('product-detail');
        }}
      />

      {/* Booking Form Overlay Component */}
      <SalonBookingModal
        isOpen={isBookingOpen}
         onClose={() => setIsBookingOpen(false)}
        prepopulatedProduct={prepopulatedProductForBooking}
        onAddBooking={handleAddBooking}
      />

      {/* Shopping Bag Sliding Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveItemFromCart}
        onClearCart={handleClearCart}
      />

      {/* Top Navbar */}
      <Navbar
        activeView={activeView}
        setActiveView={(v) => {
          setActiveView(v);
          setSelectedProduct(null);
        }}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBooking={() => handleOpenBookingWithProductCtx()}
      />

      {/* Wishlist Drawer Panel / View Overlay inside app context */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/35 backdrop-blur-xs"
              onClick={() => setIsWishlistOpen(false)}
            />
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26 }}
                className="w-screen max-w-md bg-[#f9f9f9] border-l border-secondary-fixed shadow-2xl flex flex-col justify-between"
              >
                <div className="px-6 py-5 border-b border-secondary-fixed/40 bg-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 text-tertiary-rose fill-tertiary-rose" />
                    <span className="font-sans text-xs tracking-widest uppercase font-semibold text-primary-coat">
                      SAVED FAVORITES ({wishlist.length})
                    </span>
                  </div>
                  <button onClick={() => setIsWishlistOpen(false)}>
                    <X className="w-5 h-5 text-on-surface-variant hover:text-primary-coat" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  {wishlist.length > 0 ? (
                    <div className="space-y-4">
                      {INITIAL_PRODUCTS.filter(p => wishlist.includes(p.id)).map(product => (
                        <div
                          key={product.id}
                          className="flex gap-4 p-2 bg-white border border-secondary-fixed/30 hover:border-secondary-fixed rounded transition-all cursor-pointer"
                          onClick={() => {
                            setSelectedProduct(product);
                            setActiveView('product-detail');
                            setIsWishlistOpen(false);
                          }}
                        >
                          <div className="w-16 h-20 bg-neutral-200 overflow-hidden flex-shrink-0">
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1 flex flex-col justify-center text-left">
                            <h4 className="font-playfair text-sm text-primary-coat">{product.name}</h4>
                            <span className="font-sans text-xs font-semibold text-on-surface-variant uppercase mt-0.5">{product.formattedPrice}</span>
                            <span className="font-sans text-[9px] uppercase tracking-wider text-on-surface-variant/60 mt-1">Click to view draping details</span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleWishlist(product);
                            }}
                            className="self-center p-2 text-on-surface-variant/40 hover:text-tertiary-rose hover:bg-neutral-50 rounded"
                            aria-label="Remove item"
                          >
                            <X className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                      <Heart className="w-10 h-10 text-on-surface-variant/30 stroke-[1] mb-3" />
                      <p className="font-playfair italic text-lg text-on-surface-variant">"No favorite pieces saved yet."</p>
                      <button
                        onClick={() => setIsWishlistOpen(false)}
                        className="mt-6 font-sans text-xs uppercase tracking-widest border border-secondary-fixed px-6 py-2.5 hover:border-primary-coat hover:bg-primary-coat hover:text-white transition-all"
                      >
                        Browse Archive
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Container Stage */}
      <main className="flex-grow pt-24 pb-20">
        <AnimatePresence mode="wait">
          {/* CATALOG / GRID VIEW */}
          {activeView === 'grid' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-6 md:px-20 pt-8"
              id="catalog-screen-section"
            >
              {/* Header Editorial section */}
              <section className="mb-14 md:mb-20 flex flex-col items-center text-center">
                <nav className="mb-6 flex justify-center">
                  <ol className="flex items-center space-x-2 font-sans text-[10px] tracking-widest uppercase text-[#73777b]">
                    <li><a href="#" className="hover:text-primary-coat">Home</a></li>
                    <li className="text-secondary-fixed">/</li>
                    <li><span className="text-primary-coat font-semibold">Evening Wear</span></li>
                  </ol>
                </nav>
                <h2 className="font-playfair text-4xl md:text-6xl text-primary-coat font-medium tracking-wide mb-4">
                  Evening Wear
                </h2>
                <p className="font-sans text-sm md:text-base max-w-2xl text-[#43474b] opacity-80 leading-relaxed font-light mt-2">
                  An curated selection of archival silhouettes and modern draping, designed for the quiet intensity of the night.
                </p>
              </section>

              {/* Sticky Filter & Sort bar matching screenshot specifications */}
              <section className="sticky top-20 z-30 bg-[#f9f9f9]/80 backdrop-blur-md border-y border-secondary-fixed/50 py-3.5 mb-12">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  
                  {/* Select filters dropdown row */}
                  <div className="flex flex-wrap gap-3">
                    {/* Size Selector Dropdown */}
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === 'size' ? null : 'size')}
                        className={`flex items-center gap-1.5 font-sans text-[10px] md:text-xs tracking-wider uppercase border border-secondary-fixed/70 px-4 py-2 hover:border-primary-coat transition-all bg-white rounded-sm ${
                          filters.sizes.length > 0 ? 'bg-[#f0e0c8]/20 border-primary-coat font-semibold' : ''
                        }`}
                        id="filter-dropdown-size-btn"
                      >
                        Size {filters.sizes.length > 0 && `(${filters.sizes.length})`}
                        <ChevronDown className="w-3 h-3 text-[#73777b]" />
                      </button>
                      <AnimatePresence>
                        {openDropdown === 'size' && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute left-0 mt-2 w-48 bg-white border border-secondary-fixed shadow-xl py-2 rounded-sm z-30 text-left"
                          >
                            <div className="px-3 py-1 bg-[#f9f9f9] border-b border-secondary-fixed/30 mb-1.5 flex justify-between items-center">
                              <span className="font-sans text-[9px] uppercase tracking-wider text-[#73777b] font-bold">Select Sizes</span>
                              {filters.sizes.length > 0 && (
                                <button onClick={() => clearFilterType('sizes')} className="text-[9px] font-sans text-tertiary-rose uppercase hover:underline">Clear</button>
                              )}
                            </div>
                            {AVAILABLE_SIZES.map((sz) => {
                              const isChecked = filters.sizes.includes(sz);
                              return (
                                <button
                                  key={sz}
                                  onClick={() => toggleFilter('sizes', sz)}
                                  className="w-full flex items-center justify-between px-4 py-1.5 text-xs font-sans hover:bg-[#f0e0c8]/25 text-left text-primary-coat transition-colors"
                                  id={`filter-opt-size-${sz}`}
                                >
                                  <span>{sz}</span>
                                  {isChecked && <span className="text-[10px] text-primary-coat">✓</span>}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Color Selector Dropdown */}
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === 'color' ? null : 'color')}
                        className={`flex items-center gap-1.5 font-sans text-[10px] md:text-xs tracking-wider uppercase border border-secondary-fixed/70 px-4 py-2 hover:border-primary-coat transition-all bg-white rounded-sm ${
                          filters.colors.length > 0 ? 'bg-[#f0e0c8]/20 border-primary-coat font-semibold' : ''
                        }`}
                        id="filter-dropdown-color-btn"
                      >
                        Color {filters.colors.length > 0 && `(${filters.colors.length})`}
                        <ChevronDown className="w-3 h-3 text-[#73777b]" />
                      </button>
                      <AnimatePresence>
                        {openDropdown === 'color' && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute left-0 mt-2 w-52 bg-white border border-secondary-fixed shadow-xl py-2 rounded-sm z-30 text-left max-h-64 overflow-y-auto"
                          >
                            <div className="px-3 py-1 bg-[#f9f9f9] border-b border-secondary-fixed/30 mb-1.5 flex justify-between items-center">
                              <span className="font-sans text-[9px] uppercase tracking-wider text-[#73777b] font-bold">Select Colorways</span>
                              {filters.colors.length > 0 && (
                                <button onClick={() => clearFilterType('colors')} className="text-[9px] font-sans text-tertiary-rose uppercase hover:underline">Clear</button>
                              )}
                            </div>
                            {AVAILABLE_COLORS.map((col) => {
                              const isChecked = filters.colors.includes(col);
                              return (
                                <button
                                  key={col}
                                  onClick={() => toggleFilter('colors', col)}
                                  className="w-full flex items-center justify-between px-4 py-1.5 text-xs font-sans hover:bg-[#f0e0c8]/25 text-left text-primary-coat transition-colors"
                                  id={`filter-opt-color-${col.toLowerCase().replace(' ', '-')}`}
                                >
                                  <span>{col}</span>
                                  {isChecked && <span className="text-[10px] text-primary-coat">✓</span>}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Fabric Selector Dropdown */}
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === 'fabric' ? null : 'fabric')}
                        className={`flex items-center gap-1.5 font-sans text-[10px] md:text-xs tracking-wider uppercase border border-secondary-fixed/70 px-4 py-2 hover:border-primary-coat transition-all bg-white rounded-sm ${
                          filters.fabrics.length > 0 ? 'bg-[#f0e0c8]/20 border-primary-coat font-semibold' : ''
                        }`}
                        id="filter-dropdown-fabric-btn"
                      >
                        Fabric {filters.fabrics.length > 0 && `(${filters.fabrics.length})`}
                        <ChevronDown className="w-3 h-3 text-[#73777b]" />
                      </button>
                      <AnimatePresence>
                        {openDropdown === 'fabric' && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute left-0 mt-2 w-48 bg-white border border-secondary-fixed shadow-xl py-2 rounded-sm z-30 text-left"
                          >
                            <div className="px-3 py-1 bg-[#f9f9f9] border-b border-secondary-fixed/30 mb-1.5 flex justify-between items-center">
                              <span className="font-sans text-[9px] uppercase tracking-wider text-[#73777b] font-bold">Select Fabric</span>
                              {filters.fabrics.length > 0 && (
                                <button onClick={() => clearFilterType('fabrics')} className="text-[9px] font-sans text-tertiary-rose uppercase hover:underline">Clear</button>
                              )}
                            </div>
                            {AVAILABLE_FABRICS.map((fab) => {
                              const isChecked = filters.fabrics.includes(fab);
                              return (
                                <button
                                  key={fab}
                                  onClick={() => toggleFilter('fabrics', fab)}
                                  className="w-full flex items-center justify-between px-4 py-1.5 text-xs font-sans hover:bg-[#f0e0c8]/25 text-left text-primary-coat transition-colors"
                                  id={`filter-opt-fabric-${fab.toLowerCase().replace(' ', '-')}`}
                                >
                                  <span>{fab}</span>
                                  {isChecked && <span className="text-[10px] text-primary-coat">✓</span>}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Sort Selection details */}
                  <div className="flex items-center gap-2 text-xs font-sans uppercase relative" onClick={(e) => e.stopPropagation()}>
                    <span className="text-on-surface-variant/60 font-semibold text-[11px] tracking-wider">Sort By:</span>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === 'sort' ? null : 'sort')}
                      className="text-primary-coat hover:text-opacity-80 transition-opacity font-semibold tracking-wider flex items-center gap-0.5"
                      id="filter-dropdown-sort-btn"
                    >
                      {filters.sortBy} <ChevronDown className="w-3 h-3" />
                    </button>
                    <AnimatePresence>
                      {openDropdown === 'sort' && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute right-0 top-6 mt-1 w-52 bg-white border border-secondary-fixed shadow-xl py-2 rounded-sm z-30 text-left"
                        >
                          {['Featured', 'Price: Low to High', 'Price: High to Low', 'Name'].map((mode) => (
                            <button
                              key={mode}
                              onClick={() => selectSort(mode)}
                              className={`w-full text-left px-4 py-2 text-xs font-sans hover:bg-[#f0e0c8]/25 ${
                                filters.sortBy === mode ? 'font-bold text-primary-coat' : 'text-[#43474b]'
                              }`}
                              id={`sort-opt-${mode.toLowerCase().replace(/[\s:]/g, '-')}`}
                            >
                              {mode}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

                {/* Applied Active Filter Pills */}
                {(filters.sizes.length > 0 || filters.colors.length > 0 || filters.fabrics.length > 0) && (
                  <div className="mt-4 pt-3 border-t border-secondary-fixed/30 flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[10px] text-on-surface-variant/60 uppercase font-bold mr-1">Active Curation:</span>
                    
                    {filters.sizes.map(sz => (
                      <span key={sz} className="bg-white px-2.5 py-1 border border-secondary-fixed rounded text-[10px] font-sans flex items-center gap-1 text-primary-coat">
                        Size: {sz}
                        <button onClick={() => toggleFilter('sizes', sz)}><X className="w-2.5 h-2.5 text-tertiary-rose" /></button>
                      </span>
                    ))}

                    {filters.colors.map(col => (
                      <span key={col} className="bg-white px-2.5 py-1 border border-secondary-fixed rounded text-[10px] font-sans flex items-center gap-1 text-primary-coat">
                        Color: {col}
                        <button onClick={() => toggleFilter('colors', col)}><X className="w-2.5 h-2.5 text-tertiary-rose" /></button>
                      </span>
                    ))}

                    {filters.fabrics.map(fab => (
                      <span key={fab} className="bg-white px-2.5 py-1 border border-secondary-fixed rounded text-[10px] font-sans flex items-center gap-1 text-primary-coat">
                        Fabric: {fab}
                        <button onClick={() => toggleFilter('fabrics', fab)}><X className="w-2.5 h-2.5 text-tertiary-rose" /></button>
                      </span>
                    ))}

                    <button
                      onClick={clearAllFilters}
                      className="font-sans text-[9px] uppercase tracking-wider text-tertiary-rose hover:underline ml-auto font-semibold"
                      id="btn-clear-all-pills"
                    >
                      Clear Curation
                    </button>
                  </div>
                )}
              </section>

              {/* Dynamic Products Grid Section with offsets applied */}
              {visibleProducts.length > 0 ? (
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24 mb-16">
                    {visibleProducts.map((prod, index) => (
                      <ProductCard
                        key={prod.id}
                        product={prod}
                        index={index}
                        isWishlisted={wishlist.includes(prod.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onQuickAdd={handleAddProductToBag}
                        onSelect={(p) => {
                          setSelectedProduct(p);
                          setActiveView('product-detail');
                        }}
                      />
                    ))}
                  </div>

                  {/* Discover Collection Pagination Section */}
                  <div className="mt-20 flex flex-col items-center">
                    {itemsLimit < filteredProducts.length ? (
                      <button
                        onClick={() => setItemsLimit(prev => Math.min(prev + 6, filteredProducts.length))}
                        className="font-sans text-xs uppercase tracking-widest border border-secondary-fixed px-14 py-4 hover:bg-[#1a1c1c] hover:border-[#1a1c1c] hover:text-white transition-all duration-500 font-semibold"
                        id="btn-discover-more-catalog"
                      >
                        DISCOVER MORE
                      </button>
                    ) : (
                      <div className="text-center">
                        <p className="font-playfair italic text-sm text-[#73777b]">"Entire evening collection displayed."</p>
                        {filteredProducts.length > 6 && (
                          <button
                            onClick={() => setItemsLimit(6)}
                            className="font-sans text-[10px] uppercase font-semibold text-primary-coat tracking-widest mt-2 underline block mx-auto py-1"
                            id="btn-collapse-catalog"
                          >
                            Collapse Catalog View
                          </button>
                        )}
                      </div>
                    )}
                    <p className="mt-4 font-sans text-[11px] font-semibold text-[#73777b] uppercase tracking-widest tracking-loose opacity-60" id="showing-items-counter-text">
                      Showing {visibleProducts.length} of {filteredProducts.length} items
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-24 text-center">
                  <RefreshCw className="w-10 h-10 mx-auto text-on-surface-variant/30 mb-4 animate-spin" />
                  <p className="font-playfair italic text-lg text-[#73777b]">"No evening gowns matching the active filters were found."</p>
                  <button
                    onClick={clearAllFilters}
                    className="font-sans text-xs uppercase tracking-widest border border-secondary-fixed bg-white px-8 py-3.5 mt-6 hover:border-primary-coat transition-all"
                  >
                    Clear Filter Constraints
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* PRODUCT DETAIL VIEW */}
          {activeView === 'product-detail' && selectedProduct && (
            <ProductDetail
              product={selectedProduct}
              isWishlisted={wishlist.includes(selectedProduct.id)}
              onToggleWishlist={handleToggleWishlist}
              onAddToBag={handleAddProductToBag}
              onBack={() => {
                setActiveView('grid');
                setSelectedProduct(null);
              }}
              onOpenBooking={(prodName) => handleOpenBookingWithProductCtx(prodName || selectedProduct.name)}
            />
          )}

          {/* APPOINTMENTS SPACE VIEW */}
          {activeView === 'bookings-list' && (
            <ActiveBookings
              bookings={bookings}
              onCancelBooking={handleCancelBooking}
              onBackToCatalog={() => setActiveView('grid')}
              onOpenBooking={() => handleOpenBookingWithProductCtx()}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Structured Footer Section */}
      <footer className="bg-[#f3f3f4] border-t border-secondary-fixed/50 pt-20 pb-20 md:pb-12 px-6 md:px-20 mt-16 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo brand intro */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h3 className="font-playfair text-2xl tracking-[0.2em] uppercase text-primary-coat font-medium">
              BOUTIQUE
            </h3>
            <p className="font-sans text-xs text-on-surface-variant leading-relaxed max-w-sm font-light">
              Crafting the future of evening wear through archival techniques and sustainable high-fashion innovation. Hand-draped columns, fine Italian silks, and bespoke atelier fits.
            </p>
          </div>

          {/* Customer columns */}
          <div>
            <h4 className="font-sans text-xs font-bold uppercase text-primary-coat tracking-wider mb-4">
              Client Contact Hub
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-on-surface-variant">
              <li>
                <button onClick={() => handleOpenBookingWithProductCtx()} className="hover:text-primary-coat cursor-pointer text-left focus:outline-none">
                  Book a Fitting Service
                </button>
              </li>
              <li><span className="hover:text-[#1a1c1c] cursor-default">Care Guide Consultation</span></li>
              <li><span className="hover:text-[#1a1c1c] cursor-default">Shipping & Complementary Imports</span></li>
              <li>
                <button onClick={() => setActiveView('bookings-list')} className="hover:text-primary-coat cursor-pointer text-left focus:outline-none">
                  My Active Appointments
                </button>
              </li>
            </ul>
          </div>

          {/* Social connections */}
          <div>
            <h4 className="font-sans text-xs font-bold uppercase text-primary-coat tracking-wider mb-4">
              Our Portals
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-on-surface-variant">
              <li><a href="#" className="hover:text-[#1a1c1c]">Instagram Lookbook</a></li>
              <li><a href="#" className="hover:text-[#1a1c1c]">Atelier Journal</a></li>
              <li><a href="#" className="hover:text-[#1a1c1c]">Artisanal Archive</a></li>
              <li>
                <button
                  onClick={() => {
                    const pass = window.prompt("Enter couture code:");
                    if (pass) alert("Couture preview loaded gracefully.");
                  }}
                  className="hover:text-[#1a1c1c] text-left hover:underline"
                >
                  Heritage Salon Gate
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Outer bottom copyright tags */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-secondary-fixed/30 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
          <span className="font-sans text-[10px] text-on-surface-variant uppercase tracking-widest">
            © 2026 BOUTIQUE HAUTE COUTURE. ALL RIGHTS RESERVED.
          </span>
          <div className="flex gap-8 font-sans text-[10px] text-on-surface-variant uppercase tracking-widest">
            <span className="hover:text-[#1a1c1c] cursor-default">Privacy Protocol</span>
            <span className="hover:text-[#1a1c1c] cursor-default">Accessibility</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
