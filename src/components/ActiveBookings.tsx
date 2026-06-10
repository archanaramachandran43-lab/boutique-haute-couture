/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, MapPin, Scissors, Clock, Trash2, ArrowLeft, ShieldCheck, Heart } from 'lucide-react';
import { SalonBooking } from '../types';
import { SHOWROOMS, SERVICES } from '../data';
import { motion } from 'motion/react';

interface ActiveBookingsProps {
  bookings: SalonBooking[];
  onCancelBooking: (id: string) => void;
  onBackToCatalog: () => void;
  onOpenBooking: () => void;
}

export default function ActiveBookings({
  bookings,
  onCancelBooking,
  onBackToCatalog,
  onOpenBooking
}: ActiveBookingsProps) {
  const getShowroomName = (id: string) => {
    return SHOWROOMS.find(sh => sh.id === id)?.name || 'Private Showroom';
  };

  const getServiceLabel = (id: string) => {
    return SERVICES.find(sv => sv.id === id)?.name || 'Atelier Consultation';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-12 max-w-4xl mx-auto px-4 text-left"
      id="active-appointments-dashboard"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <button
            onClick={onBackToCatalog}
            className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#73777b] hover:text-primary-coat transition-colors group mb-2"
            id="btn-appointments-back"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Evening Wear
          </button>
          <h2 className="font-playfair text-3xl sm:text-4xl text-primary-coat font-medium">
            Your Private Atelier Space
          </h2>
        </div>
        <button
          onClick={onOpenBooking}
          className="self-start sm:self-center font-sans text-xs font-semibold uppercase tracking-widest border border-primary-coat bg-primary-coat hover:bg-rose-gold hover:border-rose-gold hover:text-[#2f1314] text-white px-6 py-3 transition-all duration-300 shadow-sm"
          id="btn-appointments-schedule-new"
        >
          Book New Fitting
        </button>
      </div>

      {bookings.length > 0 ? (
        <div className="space-y-8">
          {/* Active fitting card loop */}
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white border border-secondary-fixed/50 p-6 md:p-8 rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden"
                id={`booking-card-${booking.id}`}
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#eddec5]" />

                <div className="space-y-3 flex-1 pl-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-sans text-[10px] tracking-widest uppercase font-bold text-tertiary-rose bg-[#ffdad9]/30 px-2.5 py-1 rounded">
                      {booking.referralCode}
                    </span>
                    <span className="font-sans text-xs font-semibold uppercase tracking-wider text-primary-coat">
                      {getServiceLabel(booking.serviceType)}
                    </span>
                  </div>

                  <h3 className="font-playfair text-xl text-primary-coat font-medium">
                    {getShowroomName(booking.showroomLocation)}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs font-sans text-[#43474b]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#73777b]" />
                      <span>Date: <strong className="text-primary-coat">{booking.preferredDate}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#73777b]" />
                      <span>Time block: <strong className="text-primary-coat">{booking.preferredTime} PM/AM</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Scissors className="w-4 h-4 text-[#73777b]" />
                      <span>Sizing spec: <strong className="text-primary-coat">Size {booking.sizePreference}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#73777b]" />
                      <span>Showroom location matching: <strong className="text-primary-coat">Assigned</strong></span>
                    </div>
                  </div>

                  {booking.notes && (
                    <p className="font-sans text-xs text-on-surface-variant italic border-l-2 border-secondary-fixed/55 pl-3 mt-3">
                      " {booking.notes} "
                    </p>
                  )}
                </div>

                {/* Cancel Trigger */}
                <div className="shrink-0 flex self-end md:self-center">
                  <button
                    onClick={() => {
                      if (window.confirm('Are you entirely certain you want to retract your private fitting reservation request?')) {
                        onCancelBooking(booking.id);
                      }
                    }}
                    className="flex items-center gap-1 text-[#73777b] hover:text-[#ba1a1a] font-sans text-xs uppercase tracking-widest transition-colors p-2"
                    aria-label="Cancel appointment"
                    id={`btn-cancel-appt-${booking.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                    Cancel Fitting
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Couture Salon Guidelines */}
          <div className="bg-[#f0e0c8]/20 border border-secondary-fixed/50 p-6 rounded-lg text-left">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-primary-coat flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-on-secondary-fixed-variant" />
              Private Atelier Space Etiquette
            </h4>
            <div className="space-y-3 font-sans text-xs text-on-secondary-fixed-variant/90 leading-relaxed">
              <p>
                <strong>1. Shoe Specifications:</strong> We highly recommend that you accompany your fitting with the footwear style or exact heel heights you plan to coordinate with the Evening Gown so our tailors can pin the drape correctly.
              </p>
              <p>
                <strong>2. Guest Invitation Limit:</strong> To preserve the quiet intensity and focused tailoring within our ateliers, private fittings are capped at the client plus up to two personal guests.
              </p>
              <p>
                <strong>3. Arrival Buffer:</strong> Kindly arrive 10 minutes prior to your allocated slot. Complimentary Champagne or infusion selection will be curated for you upon entry.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-secondary-fixed p-12 rounded-lg text-center py-20">
          <Heart className="w-10 h-10 text-on-surface-variant/30 stroke-[1.2] mb-4 mx-auto" />
          <p className="font-playfair italic text-lg text-on-surface-variant">
            "No active sessions found in your current private calendar."
          </p>
          <p className="font-sans text-xs text-[#73777b] uppercase tracking-widest mt-1">
            Request an in-person, private salon trial to optimize draping and fit
          </p>
          <button
            onClick={onOpenBooking}
            className="mt-6 font-sans text-xs uppercase tracking-widest border border-primary-coat bg-primary-coat hover:bg-rose-gold hover:border-rose-gold hover:text-[#2f1314] text-white px-8 py-3.5 transition-all text-center rounded-sm"
            id="dashboard-appointment-trigger"
          >
            Book Private Session
          </button>
        </div>
      )}
    </motion.div>
  );
}
