"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  getEditUrl,
  getBookingTypeFromServiceType,
  // type BookingType,
} from "@/config/bookingEditRoutes";

interface EditBookingButtonProps {
  bookingId: string | number;
  serviceType: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  children?: React.ReactNode;
}

export function EditBookingButton({
  bookingId,
  serviceType,
  variant = "outline",
  size = "sm",
  className = "",
  children,
}: EditBookingButtonProps) {
  const router = useRouter();

  const handleEdit = () => {
    // Déterminer le type de réservation à partir du serviceType
    const bookingType = getBookingTypeFromServiceType(serviceType);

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
    <Button
      variant={variant}
      size={size}
      onClick={handleEdit}
      className={className}
    >
      <Edit className="w-4 h-4 mr-2" />
      {children || "Modifier"}
    </Button>
  );
}
