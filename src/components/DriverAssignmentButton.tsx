"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { User, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import { DriverSelectionModal } from "./DriverSelectionModal";
import { Driver } from "@/lib/driverService";
import { Booking } from "@/lib/bookingsService";

interface DriverAssignmentButtonProps {
  bookingId: number;
  driverId?: number | null;
  booking?: Booking; // Objet booking complet pour accéder aux sous-objets
  onAssignDriver: (
    bookingId: number,
    driverId: number,
    driverDetails?: Driver
  ) => Promise<void>;
  onRefresh?: () => void; // Fonction optionnelle pour recharger les données
  size?: "sm" | "default" | "lg";
  variant?: "outline" | "default" | "ghost";
  className?: string;
  serviceType?: string;
}

export function DriverAssignmentButton({
  bookingId,
  booking,
  onAssignDriver,
  onRefresh,
  size = "sm",
  variant = "outline",
  className = "",
  serviceType,
}: DriverAssignmentButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleDriverAssigned = async (
    bookingId: number,
    driverId: number,
    driverDetails?: Driver
  ) => {
    try {
      await onAssignDriver(bookingId, driverId, driverDetails);
    } catch (error) {
      console.error("💥 Erreur lors de la mise à jour locale:", error);
      toast.error("Erreur lors de l'assignation du chauffeur");
    }
  };

  // Fonction utilitaire pour extraire les détails du chauffeur
  const getDriverDetails = (): Driver | null => {
    if (booking?.airportShuttle?.driver) {
      return booking.airportShuttle.driver;
    }
    if (booking?.interCityBooking?.driver) {
      return booking.interCityBooking.driver;
    }
    return null;
  };

  const driverDetails = getDriverDetails();

  if (driverDetails) {
    return (
      <>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-gray-900">
              {driverDetails.prenom} {driverDetails.nom}
            </span>
          </div>
          <div className="text-xs text-gray-500">{driverDetails.telephone}</div>
          {booking?.status !== "completed" && booking?.status !== "pending" && (
            <Button
              size={size}
              variant="ghost"
              className={`text-xs text-blue-600 hover:text-blue-700 ${className}`}
              onClick={handleOpenModal}
            >
              Changer
            </Button>
          )}
          {booking?.status === "pending" && (
            <div className="text-xs text-gray-500 italic">
              En attente de confirmation
            </div>
          )}
        </div>

        <DriverSelectionModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          bookingId={bookingId}
          onDriverAssigned={handleDriverAssigned}
          onRefresh={onRefresh}
          serviceType={serviceType}
        />
      </>
    );
  }

  // Si pas de chauffeur assigné et réservation en attente
  if (booking?.status === "pending") {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-yellow-600" />
          <span className="text-sm font-medium text-gray-900">
            En attente de confirmation
          </span>
        </div>
        <div className="text-xs text-gray-500 italic">
          Assignation possible après confirmation
        </div>
      </div>
    );
  }

  return (
    <>
      <Button
        size={size}
        variant={variant}
        className={`text-blue-600 border-blue-600 hover:bg-blue-50 ${className}`}
        onClick={handleOpenModal}
      >
        <User className="w-4 h-4 mr-2" />
        Assigner un chauffeur
      </Button>

      <DriverSelectionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        bookingId={bookingId}
        onDriverAssigned={handleDriverAssigned}
        onRefresh={onRefresh}
        serviceType={serviceType}
      />
    </>
  );
}
