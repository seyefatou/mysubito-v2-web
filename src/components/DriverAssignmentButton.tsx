"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { User, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface DriverAssignmentButtonProps {
  bookingId: number;
  driverId?: number | null;
  onAssignDriver: (bookingId: number, driverId: number) => Promise<void>;
  size?: "sm" | "default" | "lg";
  variant?: "outline" | "default" | "ghost";
  className?: string;
}

export function DriverAssignmentButton({
  bookingId,
  driverId,
  onAssignDriver,
  size = "sm",
  variant = "outline",
  className = "",
}: DriverAssignmentButtonProps) {
  const [isAssigning, setIsAssigning] = useState(false);

  const handleAssignDriver = async () => {
    try {
      setIsAssigning(true);

      // Générer un ID de chauffeur temporaire (à remplacer par une vraie logique)
      const newDriverId = Math.floor(Math.random() * 100) + 1;

      await onAssignDriver(bookingId, newDriverId);

      toast.success("Chauffeur assigné avec succès", {
        description: `Chauffeur #${newDriverId} assigné à la réservation`,
      });
    } catch (error) {
      console.error("Erreur lors de l'assignation du chauffeur:", error);
      toast.error("Erreur lors de l'assignation du chauffeur", {
        description: "Veuillez réessayer",
      });
    } finally {
      setIsAssigning(false);
    }
  };

  const handleChangeDriver = async () => {
    try {
      setIsAssigning(true);

      // Générer un nouvel ID de chauffeur
      const newDriverId = Math.floor(Math.random() * 100) + 1;

      await onAssignDriver(bookingId, newDriverId);

      toast.success("Chauffeur changé avec succès", {
        description: `Nouveau chauffeur #${newDriverId} assigné`,
      });
    } catch (error) {
      console.error("Erreur lors du changement de chauffeur:", error);
      toast.error("Erreur lors du changement de chauffeur", {
        description: "Veuillez réessayer",
      });
    } finally {
      setIsAssigning(false);
    }
  };

  if (driverId) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="text-sm font-medium text-gray-900">
            Chauffeur #{driverId}
          </span>
        </div>
        <Button
          size={size}
          variant="ghost"
          className={`text-xs text-blue-600 hover:text-blue-700 ${className}`}
          onClick={handleChangeDriver}
          disabled={isAssigning}
        >
          {isAssigning ? (
            <>
              <div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-1" />
              Changement...
            </>
          ) : (
            "Changer"
          )}
        </Button>
      </div>
    );
  }

  return (
    <Button
      size={size}
      variant={variant}
      className={`text-blue-600 border-blue-600 hover:bg-blue-50 ${className}`}
      onClick={handleAssignDriver}
      disabled={isAssigning}
    >
      {isAssigning ? (
        <>
          <div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-2" />
          Assignation...
        </>
      ) : (
        <>
          <User className="w-4 h-4 mr-2" />
          Assigner un chauffeur
        </>
      )}
    </Button>
  );
}
