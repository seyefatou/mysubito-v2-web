"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EditBookingButton } from "./EditBookingButton";
import { BookingRowActions } from "./BookingRowActions";
import { type Booking } from "@/lib/bookingsService";

// Données de démonstration
const demoBookings: Partial<Booking>[] = [
  {
    id: 1,
    bookingCode: "AIR001",
    serviceType: "airport_shuttle",
    clientName: "Jean Dupont",
    clientPhone: "+221 77 123 45 67",
    status: "confirmed",
    totalPrice: 15000,
  },
  {
    id: 2,
    bookingCode: "INT001",
    serviceType: "inter_city",
    clientName: "Marie Martin",
    clientPhone: "+221 76 987 65 43",
    status: "pending",
    totalPrice: 8000,
  },
  {
    id: 3,
    bookingCode: "REN001",
    serviceType: "rental",
    clientName: "Pierre Durand",
    clientPhone: "+221 75 555 44 33",
    status: "completed",
    totalPrice: 25000,
  },
];

export function BookingActionsDemo() {
  const handleView = (route: string) => {
    console.log("Navigation vers:", route);
    // Ici vous pourriez utiliser router.push(route)
  };

  const handleEdit = (route: string) => {
    console.log("Modification vers:", route);
    // Ici vous pourriez utiliser router.push(route)
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Démonstration des Actions de Réservation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <h3 className="text-lg font-semibold">Boutons de Modification</h3>
          <div className="flex gap-4">
            <EditBookingButton type="airport" id="1" />
            <EditBookingButton type="interCity" id="2" />
            <EditBookingButton type="rental" id="3" />
          </div>

          <h3 className="text-lg font-semibold mt-6">Actions de Ligne</h3>
          <div className="space-y-2">
            {demoBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div>
                  <span className="font-medium">{booking.bookingCode}</span>
                  <span className="text-gray-500 ml-2">
                    - {booking.clientName}
                  </span>
                  <span className="text-gray-500 ml-2">
                    ({booking.serviceType})
                  </span>
                </div>
                <BookingRowActions
                  booking={booking as Booking}
                  onView={handleView}
                  onEdit={handleEdit}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
