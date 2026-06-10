/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  imageUrl: string;
  altText: string;
  sizes: string[];
  colors: string[];
  fabrics: string[];
  description: string;
  longDescription: string;
  modelDetail: string;
  garmentCare: string;
}

export interface CartItem {
  id: string; // combination of productId and selectedSize
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface SalonBooking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  showroomLocation: string;
  notes?: string;
  referralCode?: string;
  sizePreference?: string;
}

export type ViewState = 'grid' | 'product-detail' | 'bookings-list';

export interface FilterState {
  sizes: string[];
  colors: string[];
  fabrics: string[];
  sortBy: string;
}
