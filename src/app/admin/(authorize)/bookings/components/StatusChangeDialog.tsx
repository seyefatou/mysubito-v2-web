import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Play, AlertTriangle } from "lucide-react";

interface StatusChangeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentStatus: string;
  newStatus: string;
  bookingCode: string;
  clientName: string;
}

export default function StatusChangeDialog({
  isOpen,
  onClose,
  onConfirm,
  currentStatus,
  newStatus,
  bookingCode,
  clientName,
}: StatusChangeDialogProps) {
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
      default:
        return status;
    }
  };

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
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Fonction pour obtenir l'icône et la couleur selon le nouveau statut
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return { icon: CheckCircle, color: "text-green-600" };
      case "rejected":
        return { icon: XCircle, color: "text-red-600" };
      case "completed":
        return { icon: Play, color: "text-blue-600" };
      default:
        return { icon: AlertTriangle, color: "text-yellow-600" };
    }
  };

  // Fonction pour obtenir le message de confirmation selon le nouveau statut
  const getConfirmationMessage = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Êtes-vous sûr de vouloir confirmer cette réservation ?";
      case "rejected":
        return "Êtes-vous sûr de vouloir rejeter cette réservation ?";
      case "completed":
        return "Êtes-vous sûr de vouloir marquer cette réservation comme terminée ?";
      default:
        return "Êtes-vous sûr de vouloir changer le statut de cette réservation ?";
    }
  };

  // Fonction pour obtenir le message d'avertissement selon le nouveau statut
  const getWarningMessage = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Cette action enverra une notification de confirmation au client.";
      case "rejected":
        return "Cette action enverra une notification de rejet au client.";
      case "completed":
        return "Cette action marquera la réservation comme terminée.";
      default:
        return "Cette action modifiera définitivement le statut de la réservation.";
    }
  };

  const { icon: StatusIcon, color: iconColor } = getStatusIcon(newStatus);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <StatusIcon className={`w-5 h-5 ${iconColor}`} />
            Confirmation de changement de statut
          </DialogTitle>
          <DialogDescription>
            {getConfirmationMessage(newStatus)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Informations de la réservation */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Code:</span>
                <span className="font-mono text-sm font-medium">
                  {bookingCode}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">
                  Client:
                </span>
                <span className="text-sm font-medium">{clientName}</span>
              </div>
            </div>
          </div>

          {/* Changement de statut */}
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <Badge className={getStatusColor(currentStatus)}>
                {getStatusText(currentStatus)}
              </Badge>
              <p className="text-xs text-gray-500 mt-1">Statut actuel</p>
            </div>

            <div className="text-gray-400">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>

            <div className="text-center">
              <Badge className={getStatusColor(newStatus)}>
                {getStatusText(newStatus)}
              </Badge>
              <p className="text-xs text-gray-500 mt-1">Nouveau statut</p>
            </div>
          </div>

          {/* Message d'avertissement */}
          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-yellow-800">
                {getWarningMessage(newStatus)}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Annuler
          </Button>
          <Button
            onClick={onConfirm}
            className={
              iconColor
                .replace("text-", "bg-")
                .replace("-600", "-600 hover:bg-")
                .replace("text-", "bg-") + "-700"
            }
          >
            <StatusIcon className="w-4 h-4 mr-2" />
            Confirmer le changement
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
