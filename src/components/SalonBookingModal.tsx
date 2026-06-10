/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Calendar, Scissors, Sparkles, MapPin, CheckCircle } from 'lucide-react';
import { SalonBooking } from '../types';
import { SHOWROOMS, SERVICES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface SalonBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prepopulatedProduct?: string;
  onAddBooking: (booking: SalonBooking) => void;
}

export default function SalonBookingModal({
  isOpen,
  onClose,
  prepopulatedProduct = '',
  onAddBooking
}: SalonBookingModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    showroomLocation: 'nyc',
    serviceType: 'atelier-fitting',
    preferredDate: '',
    preferredTime: '13:00',
    sizePreference: 'S',
    notes: prepopulatedProduct ? `Interested in trying on the: ${prepopulatedProduct}` : ''
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [bookedReceipt, setBookedReceipt] = useState<SalonBooking | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking: SalonBooking = {
      id: `APT-${Math.floor(10000 + Math.random() * 90000)}`,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      showroomLocation: formData.showroomLocation,
      serviceType: formData.serviceType,
      preferredDate: formData.preferredDate || new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // default 2 days out
      preferredTime: formData.preferredTime,
      sizePreference: formData.sizePreference,
      notes: formData.notes,
      referralCode: `HAUTE-${Math.floor(100 + Math.random() * 900)}`
    };

    onAddBooking(newBooking);
    setBookedReceipt(newBooking);
    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setBookedReceipt(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      showroomLocation: 'nyc',
      serviceType: 'atelier-fitting',
      preferredDate: '',
      preferredTime: '13:00',
      sizePreference: 'S',
      notes: ''
    });
    onClose();
  };

  const selectedShowroom = SHOWROOMS.find(s => s.id === formData.showroomLocation);
  const selectedService = SERVICES.find(s => s.id === formData.serviceType);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl bg-[#f9f9f9] border border-secondary-fixed/50 rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col z-50 text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-secondary-fixed/30 bg-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Scissors className="w-5 h-5 text-primary-coat stroke-[1.5]" />
                <span className="font-sans text-xs tracking-widest uppercase font-semibold text-primary-coat">
                  {isSuccess ? 'RESERVATION CONFIRMED' : 'REQUEST A PRIVATE ATELIER SESSION'}
                </span>
              </div>
              <button
                onClick={handleClose}
                className="text-on-surface-variant hover:text-primary-coat transition-colors"
                id="btn-close-booking-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner Content scrollable */}
            <div className="p-6 md:p-8 overflow-y-auto flex-1">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Description Card */}
                  <div className="p-4 bg-[#f0e0c8]/20 border border-secondary-fixed/40 rounded flex gap-3">
                    <Sparkles className="w-5 h-5 text-[#4f4533] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-primary-coat">
                        Elite White-glove Fitting & Styling Curation
                      </h4>
                      <p className="font-sans text-xs text-on-surface-variant/80 leading-relaxed mt-1">
                        Welcome to the Boutique. Your private fitting reservation includes molecular refreshments, personal styling from our senior director, and bespoke silhouette diagnostics with our tailors.
                      </p>
                    </div>
                  </div>

                  {/* Customer Information split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Full Client Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g., Alexandra Mercer"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-name-input"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Secretariat Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="e.g., client@alexandramercer.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-email-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Direct Phone Contact
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="e.g., +1 (212) 555-0199"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-phone-input"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Atelier Size Diagnostics
                      </label>
                      <select
                        value={formData.sizePreference}
                        onChange={(e) => setFormData({ ...formData, sizePreference: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-size-select"
                      >
                        <option value="XS">XS (Bust 31-32", Waist 23-24")</option>
                        <option value="S">S (Bust 33-34", Waist 25-26")</option>
                        <option value="M">M (Bust 35-36", Waist 27-28")</option>
                        <option value="L">L (Bust 37-38", Waist 29-30")</option>
                        <option value="XL">XL (Bust 39-40", Waist 31-32")</option>
                      </select>
                    </div>
                  </div>

                  {/* Showroom & Service selectors */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Select Showroom Hub
                      </label>
                      <select
                        value={formData.showroomLocation}
                        onChange={(e) => setFormData({ ...formData, showroomLocation: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-showroom-select"
                      >
                        {SHOWROOMS.map(sh => (
                          <option key={sh.id} value={sh.id}>{sh.name} — {sh.address}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Private Service Tier
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-service-select"
                      >
                        {SERVICES.map(sv => (
                          <option key={sv.id} value={sv.id}>{sv.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Time Select list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Schedule Date
                      </label>
                      <input
                        required
                        type="date"
                        min={new Date(Date.now() + 86400000).toISOString().split('T')[0]} // from tomorrow
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-white border border-secondary-fixed/60 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-date-input"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                        Preferred Time Block
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full bg-white border border-[#c3c7cb] rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                        id="booking-time-select"
                      >
                        <option value="10:00">10:00 AM — Early Atelier Morning</option>
                        <option value="13:00">01:00 PM — Mid-Day Salon Interval</option>
                        <option value="15:30">03:30 PM — Afternoon Champagne Hour</option>
                        <option value="18:00">06:00 PM — Twilight Preview</option>
                      </select>
                    </div>
                  </div>

                  {/* Private request notes */}
                  <div>
                    <label className="block font-sans text-[10px] uppercase text-[#73777b] tracking-wider mb-1.5 font-bold">
                      Silhouette Interests & Fitting Concerns (Notes)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Please specify if you are interested in Archival Silk Columns or require dedicated sizing measurements..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-white border border-[#c3c7cb] rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary-coat font-sans"
                      id="booking-notes-input"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-coat text-white hover:bg-rose-gold hover:text-[#2f1314] font-sans text-xs tracking-widest font-semibold uppercase py-4 transition-all duration-300"
                    id="booking-submit-button"
                  >
                    SUBMIT RESERVATION REQUEST
                  </button>
                </form>
              ) : (
                <div className="space-y-6 text-center py-4">
                  {/* Success Header */}
                  <div className="flex flex-col items-center gap-3">
                    <CheckCircle className="w-12 h-12 text-[#4f4533]" />
                    <h3 className="font-playfair text-2xl font-medium text-primary-coat">
                      Reservation Schedule Prepared
                    </h3>
                    <p className="font-sans text-xs text-on-surface-variant/80 max-w-md">
                      Your requested schedule is securely stored on local cache files. We have dispatched a simulated invitation code card representing high couture standards.
                    </p>
                  </div>

                  {/* Elegant Golden Boarding Pass Fitting Card */}
                  <div
                    className="bg-white border-2 border-[#eddec5] p-6 rounded-lg text-left shadow-lg relative overflow-hidden"
                    id="booking-ticket-pass"
                  >
                    <div className="absolute top-0 right-0 bg-[#4f4533] text-[#f0e0c8] font-sans text-[8px] tracking-widest uppercase px-3 py-1.5 transform translate-x-2 translate-y-2 rotate-12">
                      VIP COUTURE PASS
                    </div>

                    <div className="text-center border-b border-[#eddec5] pb-4 mb-4">
                      <span className="font-sans text-[9px] tracking-[0.4em] text-[#73777b] uppercase font-bold">
                        PRIVATE ATELIER INVITATION
                      </span>
                      <h4 className="font-playfair text-xl text-primary-coat mt-1 font-semibold">
                        {selectedShowroom?.name || 'Grand Atelier'}
                      </h4>
                      <p className="font-sans text-[9px] text-[#4f4533] mt-0.5 uppercase tracking-widest">
                        {selectedShowroom?.address}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans text-on-surface-variant">
                      <div>
                        <span className="block text-[9px] uppercase text-[#73777b] tracking-wider">
                          EXCLUSIVE CLIENT
                        </span>
                        <span className="font-semibold text-primary-coat uppercase text-[13px]">
                          {bookedReceipt?.fullName}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase text-[#73777b] tracking-wider">
                          INVITATION REF
                        </span>
                        <span className="font-mono font-bold text-tertiary-rose text-[13px]">
                          {bookedReceipt?.referralCode}
                        </span>
                      </div>

                      <div>
                        <span className="block text-[9px] uppercase text-[#73777b] tracking-wider">
                          SERVICE APPOINTMENT TIER
                        </span>
                        <span className="font-medium text-[#4fa533] text-primary-coat leading-tight">
                          {selectedService?.name}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase text-[#73777b] tracking-wider">
                          SIZE PREFERENCE
                        </span>
                        <span className="font-bold text-primary-coat uppercase">
                          Size {bookedReceipt?.sizePreference}
                        </span>
                      </div>

                      <div className="col-span-2 border-t border-secondary-fixed/40 pt-3 mt-1 flex justify-between items-center">
                        <div>
                          <span className="block text-[9px] uppercase text-[#73777b] tracking-wider">
                            SCHEDULED DATE
                          </span>
                          <span className="font-semibold text-primary-coat text-sm">
                            {bookedReceipt?.preferredDate}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[9px] uppercase text-[#73777b] tracking-wider">
                            SCHEDULED TIME
                          </span>
                          <span className="font-semibold text-primary-coat text-sm">
                            {bookedReceipt?.preferredTime} PM/AM
                          </span>
                        </div>
                      </div>
                    </div>

                    {bookedReceipt?.notes && (
                      <div className="mt-4 p-3 bg-neutral-50 rounded border border-neutral-100 text-xs font-sans text-on-surface-variant italic">
                        " {bookedReceipt.notes} "
                      </div>
                    )}

                    <div className="text-center pt-4 mt-4 border-t border-[#eddec5] text-[7px] tracking-[0.3em] font-sans text-neutral-400">
                      PARIS • MILAN • LONDON • NEW YORK
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleClose}
                      className="w-full bg-[#1a1c1c] text-white font-sans text-xs tracking-widest uppercase py-3.5 hover:bg-opacity-80 transition-all font-semibold"
                      id="btn-boarding-finish"
                    >
                      CLOSE SECURE RESERVATION
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
