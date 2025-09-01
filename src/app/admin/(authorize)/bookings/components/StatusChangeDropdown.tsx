import React, { useState } from "react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, CheckCircle, XCircle, Play } from "lucide-react";
import StatusChangeDialog from "./StatusChangeDialog";

interface StatusChangeDropdownProps {
  currentStatus: string;
  onStatusChange: (newStatus: string) => void;
  disabled?: boolean;
  bookingCode: string;
  clientName: string;
  isUpdating?: boolean;
}

export default function StatusChangeDropdown({
  currentStatus,
  onStatusChange,
  disabled = false,
  bookingCode,
  clientName,
  isUpdating = false,
}: StatusChangeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingStatusChange, setPendingStatusChange] = useState<string>("");

  // Fonction pour obtenir la couleur du badge selon le statut
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "deleted":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-orange-100 text-orange-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "assigned":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Fonction pour obtenir le texte du statut en français
  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmé";
      case "pending":
        return "En attente";
      case "rejected":
        return "Rejeté";
      case "deleted":
        return "Supprimé";
      case "cancelled":
        return "Annulé";
      case "completed":
        return "Terminé";
      case "assigned":
        return "Assigné";
      default:
        return status;
    }
  };

  // Fonction pour obtenir les options disponibles selon le statut actuel
  const getAvailableOptions = () => {
    switch (currentStatus) {
      case "pending":
        return [
          {
            value: "confirmed",
            label: "Confirmer",
            icon: CheckCircle,
            color: "text-green-600",
          },
          {
            value: "rejected",
            label: "Rejeter",
            icon: XCircle,
            color: "text-red-600",
          },
        ];
      case "rejected":
        return [
          {
            value: "confirmed",
            label: "Confirmer",
            icon: CheckCircle,
            color: "text-green-600",
          },
        ];
      case "confirmed":
        return [
          {
            value: "completed",
            label: "Terminer",
            icon: Play,
            color: "text-blue-600",
          },
        ];
      case "assigned":
        return [
          {
            value: "completed",
            label: "Terminer",
            icon: Play,
            color: "text-blue-600",
          },
        ];
      default:
        return [];
    }
  };

  const availableOptions = getAvailableOptions();

  // Fonction pour gérer le changement de statut
  const handleStatusChange = (newStatus: string) => {
    setPendingStatusChange(newStatus);
    setShowConfirmDialog(true);
    setIsOpen(false);

    // Toast d'information
    toast.info("Confirmation requise", {
      description: `Changement de statut vers ${getStatusText(newStatus)}`,
    });
  };

  // Fonction pour confirmer le changement de statut
  const confirmStatusChange = () => {
    onStatusChange(pendingStatusChange);
    setShowConfirmDialog(false);
    setPendingStatusChange("");

    // Toast de confirmation
    toast.success("Changement confirmé", {
      description: "Le statut sera mis à jour",
    });
  };

  // Fonction pour annuler le changement de statut
  const cancelStatusChange = () => {
    setShowConfirmDialog(false);
    setPendingStatusChange("");

    // Toast d'annulation
    toast.info("Changement annulé", {
      description: "Le statut reste inchangé",
    });
  };

  // Si aucune option n'est disponible, afficher seulement le statut actuel
  if (availableOptions.length === 0) {
    return (
      <Badge className={getStatusColor(currentStatus)}>
        {getStatusText(currentStatus)}
      </Badge>
    );
  }

  return (
    <>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-auto p-2 border-2 border-dashed hover:border-solid"
            disabled={disabled || isUpdating}
          >
            <div className="flex items-center gap-2">
              <Badge className={getStatusColor(currentStatus)}>
                {getStatusText(currentStatus)}
              </Badge>
              {isUpdating ? (
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <div className="p-2">
            <p className="text-xs text-gray-500 mb-2">
              Changer le statut vers :
            </p>
            {availableOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => handleStatusChange(option.value)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <IconComponent className={`w-4 h-4 ${option.color}`} />
                  <span className={option.color}>{option.label}</span>
                </DropdownMenuItem>
              );
            })}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Dialog de confirmation */}
      <StatusChangeDialog
        isOpen={showConfirmDialog}
        onClose={cancelStatusChange}
        onConfirm={confirmStatusChange}
        currentStatus={currentStatus}
        newStatus={pendingStatusChange}
        bookingCode={bookingCode}
        clientName={clientName}
      />
    </>
  );
}
