/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, Check, ShoppingBag, Truck, Gift, RefreshCw } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'complete'>('cart');
  const [shippingMethod, setShippingMethod] = useState<'courier' | 'salon'>('courier');
  const [address, setAddress] = useState({
    name: 'Alexandra Mercer',
    email: 'alex.mercer@haute.com',
    street: '740 Park Avenue',
    city: 'New York',
    state: 'NY',
    zip: '10021'
  });
  const [orderId, setOrderId] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.0887; // high-end NY luxury tax rate
  const deliveryCost = shippingMethod === 'courier' ? (subtotal > 3000 ? 0 : 75) : 0;
  const total = subtotal + tax + deliveryCost;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `BTC-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setCheckoutStep('complete');
  };

  const handleReset = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            {/* Drawer Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-[#f9f9f9] border-l border-secondary-fixed shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-secondary-fixed/40 bg-white flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 stroke-[1.5] text-primary-coat" />
                  <span className="font-sans text-xs tracking-widest uppercase font-semibold text-primary-coat">
                    {checkoutStep === 'complete' ? 'ORDER PLACED' : 'YOUR SHOPPING BAG'}
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="text-[#73777b] hover:text-primary-coat transition-colors"
                  aria-label="Close bag drawer"
                  id="btn-close-bag"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6">
                {checkoutStep === 'cart' && (
                  <>
                    {cartItems.length > 0 ? (
                      <div className="space-y-6">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-4 border-b border-secondary-fixed/30 pb-5"
                            id={`cart-item-${item.id}`}
                          >
                            <div className="w-20 h-24 bg-neutral-100 flex-shrink-0 border border-secondary-fixed/20 overflow-hidden">
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <h4 className="font-playfair text-base text-primary-coat font-medium leading-tight">
                                  {item.product.name}
                                </h4>
                                <p className="font-sans text-[11px] text-on-surface-variant uppercase mt-1">
                                  Size {item.selectedSize}
                                </p>
                              </div>
                              <div className="flex justify-between items-center mt-2">
                                <div className="flex items-center border border-secondary-fixed rounded-sm bg-white overflow-hidden">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, -1)}
                                    className="px-2 py-1 text-xs hover:bg-[#eeeeee] transition-all text-[#73777b]"
                                    aria-label="Decrease quantity"
                                    id={`qty-dec-${item.id}`}
                                  >
                                    −
                                  </button>
                                  <span className="px-3 py-1 font-sans text-xs text-primary-coat">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                    className="px-2 py-1 text-xs hover:bg-[#eeeeee] transition-all text-[#73777b]"
                                    aria-label="Increase quantity"
                                    id={`qty-inc-${item.id}`}
                                  >
                                    +
                                  </button>
                                </div>
                                <div className="flex items-center gap-4">
                                  <span className="font-sans text-xs font-semibold text-primary-coat uppercase">
                                    ${(item.product.price * item.quantity).toLocaleString()}
                                  </span>
                                  <button
                                    onClick={() => onRemoveItem(item.id)}
                                    className="text-on-surface-variant hover:text-tertiary-rose transition-colors"
                                    aria-label="Remove item"
                                    id={`btn-remove-${item.id}`}
                                  >
                                    <Trash2 className="w-4 h-4 stroke-[1.5]" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Extra brand perks */}
                        <div className="bg-[#f0e0c8]/20 border border-[#f0e0c8]/50 p-3.5 rounded">
                          <p className="font-sans text-[11px] text-[#4f4533] leading-relaxed flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-[#4f4533]" />
                            Complimentary signature lookbook packing and express security shipping is active for this reservation order.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center py-20">
                        <ShoppingBag className="w-10 h-10 text-on-surface-variant/40 stroke-[1] mb-4" />
                        <p className="font-playfair italic text-lg text-on-surface-variant">
                          "Your bag is currently elegant and empty."
                        </p>
                        <p className="font-sans text-xs text-[#73777b] uppercase tracking-widest mt-1">
                          Browse or search archival gowns to add silhouettes
                        </p>
                        <button
                          onClick={onClose}
                          className="mt-6 font-sans text-xs uppercase tracking-widest border border-secondary-fixed px-8 py-3 hover:border-primary-coat hover:bg-primary-coat hover:text-white transition-all"
                        >
                          Discover Gowns
                        </button>
                      </div>
                    )}
                  </>
                )}

                {checkoutStep === 'shipping' && (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                    <div className="border-b border-secondary-fixed/30 pb-4">
                      <span className="font-sans text-[10px] tracking-widest text-[#73777b] uppercase font-bold">
                        STEP 2: SHIPPING PREFERENCES
                      </span>
                    </div>

                    {/* Method Toggle */}
                    <div className="grid grid-cols-2 gap-3 mb-6 bg-white p-1 border border-secondary-fixed/55 rounded">
                      <button
                        type="button"
                        onClick={() => setShippingMethod('courier')}
                        className={`py-2 px-3 font-sans text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all ${
                          shippingMethod === 'courier'
                            ? 'bg-primary-coat text-white font-semibold rounded-sm'
                            : 'text-on-surface-variant hover:bg-[#eeeeee]'
                        }`}
                        id="ship-method-courier"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        Atelier Courier
                      </button>
                      <button
                        type="button"
                        onClick={() => setShippingMethod('salon')}
                        className={`py-2 px-3 font-sans text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all ${
                          shippingMethod === 'salon'
                            ? 'bg-primary-coat text-white font-semibold rounded-sm'
                            : 'text-on-surface-variant hover:bg-[#eeeeee]'
                        }`}
                        id="ship-method-salon"
                      >
                        <Gift className="w-3.5 h-3.5" />
                        Atelier Pick-Up
                      </button>
                    </div>

                    {/* Delivery Form */}
                    {shippingMethod === 'courier' ? (
                      <div className="space-y-4">
                        <div className="text-left">
                          <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1 font-semibold">
                            Recipient Name
                          </label>
                          <input
                            required
                            type="text"
                            value={address.name}
                            onChange={(e) => setAddress({ ...address, name: e.target.value })}
                            className="w-full bg-white border border-secondary-fixed/60 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary-coat font-sans"
                            id="shipping-input-name"
                          />
                        </div>
                        <div className="text-left">
                          <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1 font-semibold">
                            Email Address
                          </label>
                          <input
                            required
                            type="email"
                            value={address.email}
                            onChange={(e) => setAddress({ ...address, email: e.target.value })}
                            className="w-full bg-white border border-secondary-fixed/60 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary-coat font-sans"
                            id="shipping-input-email"
                          />
                        </div>
                        <div className="text-left">
                          <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1 font-semibold">
                            Street Address
                          </label>
                          <input
                            required
                            type="text"
                            value={address.street}
                            onChange={(e) => setAddress({ ...address, street: e.target.value })}
                            className="w-full bg-white border border-secondary-fixed/60 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary-coat font-sans"
                            id="shipping-input-street"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-left">
                            <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1 font-semibold">
                              City & State
                            </label>
                            <input
                              required
                              type="text"
                              value={`${address.city}, ${address.state}`}
                              onChange={(e) => {
                                const parts = e.target.value.split(',');
                                setAddress({
                                  ...address,
                                  city: parts[0]?.trim() || '',
                                  state: parts[1]?.trim() || ''
                                });
                              }}
                              className="w-full bg-white border border-secondary-fixed/60 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary-coat font-sans"
                              id="shipping-input-citystate"
                            />
                          </div>
                          <div className="text-left">
                            <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1 font-semibold">
                              Postal ZIP Code
                            </label>
                            <input
                              required
                              type="text"
                              value={address.zip}
                              onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                              className="w-full bg-white border border-secondary-fixed/60 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary-coat font-sans"
                              id="shipping-input-zip"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-white border border-secondary-fixed/40 rounded space-y-3">
                        <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                          Your garments will be steamed, hand-pressed, and prepared under luxury garment covers at our primary Fifth Avenue Salon.
                        </p>
                        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-primary-coat flex items-center gap-1">
                          <Check className="w-4 h-4 text-primary-coat" /> Available for collection in 24 hours.
                        </p>
                      </div>
                    )}

                    {/* Card Mock details */}
                    <div className="p-4 bg-[#f3f3f4] border border-[#c3c7cb]/50 rounded text-left">
                      <span className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider font-semibold mb-2">
                        SIMULATED LUXURY CHECKOUT SECURE SERVICE
                      </span>
                      <p className="font-sans text-[11px] text-on-surface-variant leading-relaxed">
                        To maintain secure previews, payment processing is simulated on staging environment. No authentic charge will be made.
                      </p>
                      <button
                        type="submit"
                        className="w-full mt-4 bg-primary-coat text-white text-xs font-sans font-semibold uppercase tracking-widest py-3 hover:bg-rose-gold hover:text-[#2f1314] transition-all"
                        id="btn-confirm-checkout-pre"
                      >
                        AUTHORIZE RESERVATION ORDER
                      </button>
                    </div>
                  </form>
                )}

                {checkoutStep === 'complete' && (
                  <div className="space-y-6 text-center py-4">
                    {/* Voucher Receipt Card styled luxuriously */}
                    <div className="bg-white border-2 border-dashed border-secondary-fixed-dim p-6 rounded-lg text-left shadow-lg relative overflow-hidden" id="receipt-card">
                      <div className="absolute top-0 right-0 bg-primary-coat text-white font-sans text-[8px] tracking-widest uppercase px-3 py-1 scale-95 transform translate-x-2 translate-y-2 rotate-12">
                        OFFICIAL COUTURE VOUCHER
                      </div>
                      
                      <div className="text-center border-b border-secondary-fixed/50 pb-4 mb-4">
                        <h3 className="font-playfair text-xl tracking-[0.15em] uppercase text-primary-coat">
                          BOUTIQUE HAUTE COUTURE
                        </h3>
                        <p className="font-sans text-[8px] uppercase tracking-widest text-on-surface-variant/65 mt-0.5">
                          Purchase Certificate & Delivery Schedule
                        </p>
                      </div>

                      <div className="space-y-2 text-xs font-sans text-[#43474b]">
                        <div className="flex justify-between border-b border-neutral-100 pb-1">
                          <span className="uppercase text-[#73777b]">Order ID:</span>
                          <span className="font-mono font-semibold text-primary-coat" id="receipt-order-id">{orderId}</span>
                        </div>
                        <div className="flex justify-between border-b border-neutral-100 pb-1">
                          <span className="uppercase text-[#73777b]">Client name:</span>
                          <span className="font-semibold">{address.name}</span>
                        </div>
                        <div className="flex justify-between border-b border-neutral-100 pb-1">
                          <span className="uppercase text-[#73777b]">Shipping Mode:</span>
                          <span className="font-semibold uppercase text-tertiary-rose">
                            {shippingMethod === 'courier' ? 'Private Gown Courier' : 'Salon Selection'}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-neutral-100 pb-1">
                          <span className="uppercase text-[#73777b]">Estimated Arrival:</span>
                          <span className="font-semibold">3-4 Business Days Staged</span>
                        </div>
                      </div>

                      {/* Item list in receipt */}
                      <div className="mt-4 pt-1">
                        <span className="block font-sans text-[9px] uppercase tracking-wider text-[#73777b] mb-2 font-bold">
                          RESERVED GARMENT LIST ({cartItems.length})
                        </span>
                        <div className="space-y-2 max-h-36 overflow-y-auto">
                          {cartItems.map(it => (
                            <div key={it.id} className="flex justify-between items-center text-xs font-sans text-on-surface-variant font-light border-b border-neutral-100 pb-1">
                              <span>
                                {it.product.name} ({it.selectedSize}) <span className="text-[10px] text-on-surface-variant/60">x{it.quantity}</span>
                              </span>
                              <span className="font-medium text-primary-coat">
                                ${(it.product.price * it.quantity).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-secondary-fixed/50 flex justify-between items-center bg-[#fdfaf6] p-2 rounded">
                        <span className="font-sans text-xs tracking-wider uppercase text-primary-coat font-semibold">
                          Total Reserved Value:
                        </span>
                        <span className="font-sans text-sm font-bold text-primary-coat" id="receipt-order-total">
                          ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>

                      <div className="text-center mt-6">
                        <span className="block font-playfair italic text-xs text-on-surface-variant">
                          "Thank you for endorsing our archival vision."
                        </span>
                        <span className="block font-sans text-[7px] uppercase tracking-[0.3em] text-[#73777b] mt-1">
                          PARIS • MILAN • LONDON • NEW YORK
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleReset}
                      className="w-full bg-[#1a1c1c] text-white font-sans text-xs tracking-widest uppercase py-3.5 hover:bg-opacity-80 transition-all"
                      id="btn-return-archive"
                    >
                      RETURN TO ARCHIVE BRANDS
                    </button>
                  </div>
                )}
              </div>

              {/* Footer Summary (Sticky if in Cart step) */}
              {cartItems.length > 0 && checkoutStep !== 'complete' && (
                <div className="bg-white border-t border-secondary-fixed/40 p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-sans text-[#43474b]">
                      <span>Bag Subtotal</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans text-[#43474b]">
                      <span>Luxury State Excise Tax (8.87%)</span>
                      <span>${tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans text-[#43474b]">
                      <span>White-glove Delivery</span>
                      <span>{deliveryCost === 0 ? 'Complimentary' : `$${deliveryCost}`}</span>
                    </div>
                    <div className="flex justify-between text-sm font-sans text-primary-coat font-bold border-t border-secondary-fixed/20 pt-2">
                      <span>Total Invoice</span>
                      <span id="invoice-total-display">
                        ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {checkoutStep === 'cart' ? (
                    <button
                      onClick={() => setCheckoutStep('shipping')}
                      className="w-full bg-primary-coat text-white font-sans text-xs tracking-widest uppercase py-4 hover:bg-rose-gold hover:text-[#2f1314] transition-all duration-300 font-semibold text-center block"
                      id="btn-checkout-step-1"
                    >
                      PROCEED TO SECURE RESERVATION
                    </button>
                  ) : (
                    <button
                      onClick={() => setCheckoutStep('cart')}
                      className="w-full border border-secondary-fixed text-primary-coat bg-transparent font-sans text-xs tracking-widest uppercase py-3 hover:bg-neutral-50 transition-all flex items-center justify-center gap-2 "
                      id="btn-back-to-cart-drawer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Adjust Gowns & Sizes
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
