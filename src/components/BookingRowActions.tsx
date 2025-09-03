"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Eye, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  getDetailUrl,
  getEditUrl,
  getBookingServiceType,
} from "@/config/bookingEditRoutes";

interface BookingRowActionsProps {
  bookingId: string | number;
  serviceType: string;
  status: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  showView?: boolean;
  showEdit?: boolean;
}

export function BookingRowActions({
  bookingId,
  serviceType,
  status,
  variant = "outline",
  size = "sm",
  className = "",
  showView = true,
  showEdit = true,
}: BookingRowActionsProps) {
  const router = useRouter();

  const handleView = () => {
    // Déterminer le type de réservation à partir du serviceType
    const bookingType = getBookingServiceType(serviceType);

    if (!bookingType) {
      console.error(`Type de réservation non reconnu: ${serviceType}`);
      return;
    }

    // Générer l'URL de détail
    const detailUrl = getDetailUrl(bookingType, bookingId);

    // Naviguer vers la page de détail
    router.push(detailUrl);
  };

  const handleEdit = () => {
    // Déterminer le type de réservation à partir du serviceType
    const bookingType = getBookingServiceType(serviceType);

    if (!bookingType) {
      console.error(`Type de réservation non reconnu: ${serviceType}`);
      return;
    }

    // Générer l'URL de modification
    const editUrl = getEditUrl(bookingType, bookingId);

    // Naviguer vers la page de modification
    router.push(editUrl);
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showView && (
        <Button
          variant={variant}
          size={size}
          onClick={handleView}
          title="Voir les détails"
        >
          <Eye className="w-4 h-4 mr-2" />
        </Button>
      )}
      {showEdit && status !== "completed" && (
        <Button
          variant={variant}
          size={size}
          onClick={handleEdit}
          title="Modifier la réservation"
        >
          <Edit className="w-4 h-4 mr-2" />
        </Button>
      )}
    </div>
  );
}
