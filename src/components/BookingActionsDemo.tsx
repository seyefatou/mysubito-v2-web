"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EditBookingButton } from "./EditBookingButton";
import { BookingRowActions } from "./BookingRowActions";

export function BookingActionsDemo() {
  // Données de test pour différents types de réservations
  const testBookings = [
    {
      id: 1,
      serviceType: "airport_to_city",
      bookingCode: "AS001",
      clientName: "Jean Dupont",
      status: "confirmed",
    },
    {
      id: 2,
      serviceType: "inter_city",
      bookingCode: "IC001",
      clientName: "Marie Martin",
      status: "pending",
    },
    {
      id: 3,
      serviceType: "rental",
      bookingCode: "R001",
      clientName: "Pierre Durand",
      status: "completed",
    },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Test des Composants de Navigation</CardTitle>
          <CardDescription>
            Testez les boutons de modification et de navigation pour chaque type
            de réservation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testBookings.map((booking) => (
              <Card key={booking.id} className="p-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold">{booking.clientName}</h4>
                    <p className="text-sm text-gray-600">
                      #{booking.bookingCode}
                    </p>
                    <p className="text-xs text-gray-500">
                      {booking.serviceType}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <EditBookingButton
                      bookingId={booking.id}
                      serviceType={booking.serviceType}
                      variant="outline"
                      size="sm"
                    >
                      Modifier
                    </EditBookingButton>

                    <BookingRowActions
                      bookingId={booking.id}
                      serviceType={booking.serviceType}
                      status={booking.status}
                      variant="outline"
                      size="sm"
                      showView={true}
                      showEdit={true}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Test des Routes de Navigation</CardTitle>
          <CardDescription>
            Vérifiez que les routes sont correctement générées
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            {testBookings.map((booking) => (
              <div key={booking.id} className="p-2 border rounded">
                <strong>{booking.serviceType}:</strong>
                <div className="text-gray-600">
                  Détail: /admin/bookings/
                  {booking.serviceType === "airport_to_city"
                    ? "airport"
                    : booking.serviceType === "intercity"
                      ? "inter-city"
                      : "rental"}
                  /{booking.id}
                </div>
                <div className="text-gray-600">
                  Édition: /admin/bookings/
                  {booking.serviceType === "airport_to_city"
                    ? "airport"
                    : booking.serviceType === "intercity"
                      ? "inter-city"
                      : "rental"}
                  /{booking.id}/edit
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
