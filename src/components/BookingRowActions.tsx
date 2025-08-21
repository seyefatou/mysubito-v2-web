"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Edit, Eye } from "lucide-react";
import { type Booking } from "@/lib/bookingsService";

interface BookingRowActionsProps {
  booking: Booking;
  onView: (route: string) => void;
  onEdit: (route: string) => void;
}

export function BookingRowActions({
  booking,
  onView,
  onEdit,
}: BookingRowActionsProps) {
  // Fonction pour obtenir la route de détail selon le type de service
  const getDetailRoute = (booking: Booking) => {
    switch (booking.serviceType) {
      case "airport_shuttle":
        return `/admin/bookings/airport/${booking.id}`;
      case "inter_city":
        return `/admin/bookings/inter-city/${booking.id}`;
      case "rental":
        return `/admin/bookings/rental/${booking.id}`;
      default:
        return `/admin/bookings/${booking.id}`;
    }
  };

  // Fonction pour obtenir la route de modification selon le type de service
  const getEditRoute = (booking: Booking) => {
    switch (booking.serviceType) {
      case "airport_shuttle":
        return `/admin/bookings/airport/${booking.id}/edit`;
      case "inter_city":
        return `/admin/bookings/inter-city/${booking.id}/edit`;
      case "rental":
        return `/admin/bookings/rental/${booking.id}/edit`;
      default:
        return `/admin/bookings/${booking.id}/edit`;
    }
  };

  const handleView = () => {
    const detailRoute = getDetailRoute(booking);
    onView(detailRoute);
  };

  const handleEdit = () => {
    const editRoute = getEditRoute(booking);
    onEdit(editRoute);
  };

  return (
    <div className="flex items-center gap-1">
      <Button
        size="sm"
        variant="ghost"
        title={`Voir les détails complets de la réservation ${booking.bookingCode}`}
        onClick={handleView}
      >
        <Eye className="w-4 h-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        title={`Modifier la réservation ${booking.bookingCode}`}
        onClick={handleEdit}
      >
        <Edit className="w-4 h-4" />
      </Button>
    </div>
  );
}
