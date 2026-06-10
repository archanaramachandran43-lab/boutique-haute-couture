/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Heart, ShoppingBag, Home, User, Scissors, Landmark } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  activeView: ViewState;
  setActiveView: (view: ViewState) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenBooking: () => void;
}

export default function Navbar({
  activeView,
  setActiveView,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenBooking
}: NavbarProps) {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#f9f9f9]/90 backdrop-blur-md border-b border-secondary-fixed/40 transition-all duration-300">
        <nav className="flex justify-between items-center px-6 md:px-20 h-20 w-full max-w-7xl mx-auto">
          {/* Left Actions */}
          <div className="flex items-center gap-8">
            <button
              onClick={onOpenSearch}
              className="text-primary-coat hover:opacity-75 transition-opacity"
              aria-label="Search Collection"
              id="btn-nav-search"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>
            <div className="hidden md:flex gap-8">
              <button
                onClick={() => setActiveView('grid')}
                className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeView === 'grid'
                    ? 'text-primary-coat font-semibold border-b border-primary-coat pb-1'
                    : 'text-on-surface-variant hover:text-primary-coat'
                }`}
                id="link-nav-collection"
              >
                Collections
              </button>
              <button
                onClick={() => setActiveView('grid')}
                className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeView === 'grid'
                    ? 'text-primary-coat font-semibold border-b border-primary-coat pb-1'
                    : 'text-on-surface-variant hover:text-primary-coat'
                }`}
                id="link-nav-evening"
              >
                Evening Wear
              </button>
              <button
                onClick={onOpenBooking}
                className="font-sans text-xs tracking-widest uppercase text-on-surface-variant hover:text-primary-coat transition-all"
                id="link-nav-bespoke"
              >
                Bespoke & Fitting
              </button>
              <button
                onClick={() => setActiveView('bookings-list')}
                className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeView === 'bookings-list'
                    ? 'text-primary-coat font-semibold border-b border-primary-coat pb-1'
                    : 'text-on-surface-variant hover:text-primary-coat'
                }`}
                id="link-nav-appointments"
              >
                My Salon
              </button>
            </div>
          </div>

          {/* Centered Brand Title */}
          <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center select-none">
            <button
              onClick={() => setActiveView('grid')}
              className="text-primary-coat font-playfair text-2xl md:text-3xl tracking-[0.25em] font-medium leading-none focus:outline-none"
              id="brand-logo"
            >
              BOUTIQUE
            </button>
            <span className="hidden md:inline font-sans text-[7px] tracking-[0.35em] text-on-surface-variant/70 mt-1 uppercase font-semibold">
              Haute Couture
            </span>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenWishlist}
              className="relative text-primary-coat hover:opacity-75 transition-opacity"
              aria-label="Wishlist"
              id="btn-nav-wishlist"
            >
              <Heart className={`w-5 h-5 stroke-[1.5] ${wishlistCount > 0 ? 'fill-tertiary-rose text-tertiary-rose' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-tertiary-rose text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-sans">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={onOpenCart}
              className="relative text-primary-coat hover:opacity-75 transition-opacity"
              aria-label="Shopping Bag"
              id="btn-nav-cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary-coat text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Bottom Nav for Mobile Screens to Match Mockup */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full h-16 bg-[#f9f9f9]/95 backdrop-blur-md z-40 border-t border-secondary-fixed/40 flex justify-around items-center px-4 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
        <button
          onClick={() => setActiveView('grid')}
          className={`flex flex-col items-center justify-center w-12 h-12 transition-all ${
            activeView === 'grid' ? 'text-primary-coat' : 'text-on-surface-variant/60'
          }`}
          aria-label="Home"
          id="btn-mobile-home"
        >
          <Home className="w-5 h-5 stroke-[1.5]" />
        </button>

        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center w-12 h-12 text-on-surface-variant/60 hover:text-primary-coat"
          aria-label="Book Atelier"
          id="btn-mobile-bespoke"
        >
          <Scissors className="w-5 h-5 stroke-[1.5]" />
        </button>

        <button
          onClick={onOpenWishlist}
          className="flex flex-col items-center justify-center w-12 h-12 text-on-surface-variant/60 hover:text-primary-coat transition-all"
          aria-label="Wishlist"
          id="btn-mobile-wishlist"
        >
          <Heart className={`w-5 h-5 stroke-[1.5] ${wishlistCount > 0 ? 'fill-tertiary-rose text-tertiary-rose' : ''}`} />
        </button>

        <button
          onClick={() => setActiveView('bookings-list')}
          className={`flex flex-col items-center justify-center w-12 h-12 transition-all ${
            activeView === 'bookings-list' ? 'text-primary-coat' : 'text-on-surface-variant/60'
          }`}
          aria-label="My Appointments"
          id="btn-mobile-salon"
        >
          <User className="w-5 h-5 stroke-[1.5]" />
        </button>
      </nav>
    </>
  );
}
