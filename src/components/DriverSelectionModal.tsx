"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Phone,
  MapPin,
  Star,
  CheckCircle,
  Clock,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import {
  fetchDrivers,
  assignDriverToBooking,
  Driver,
} from "@/lib/driverService";
import { useRouter } from "next/navigation";

interface DriverSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId: number;
  onDriverAssigned: (
    bookingId: number,
    driverId: number,
    driverDetails?: Driver
  ) => void;
  onRefresh?: () => void; // Fonction optionnelle pour recharger les données
  serviceType?: string;
}

export function DriverSelectionModal({
  isOpen,
  onClose,
  bookingId,
  onDriverAssigned,
  onRefresh,
  serviceType,
}: DriverSelectionModalProps) {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Charger les chauffeurs disponibles
  const loadDrivers = async () => {
    try {
      setLoading(true);

      const filters = {
        isAvailable: true,
        ...(serviceType &&
          serviceType !== "all" && { vehicleType: serviceType }),
      };

      const response = await fetchDrivers(filters);

      if (response.data) {
        setDrivers(response.data.drivers || []);
      } else {
        console.error("❌ Erreur API:", response.error);
        toast.error("Erreur lors du chargement des chauffeurs", {
          description: response.error || "Veuillez réessayer",
        });
      }
    } catch (error) {
      console.error("💥 Erreur lors du chargement des chauffeurs:", error);
      toast.error("Erreur lors du chargement des chauffeurs");
    } finally {
      setLoading(false);
    }
  };

  // Charger les chauffeurs quand le modal s'ouvre
  useEffect(() => {
    if (isOpen) {
      loadDrivers();
    }
  }, [isOpen]);

  // Filtrer les chauffeurs
  const filteredDrivers = (drivers || []).filter((driver) => {
    const matchesSearch =
      driver.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.telephone.includes(searchTerm) ||
      driver.adresse.includes(searchTerm);

    return matchesSearch;
  });

  // Assigner le chauffeur sélectionné
  const handleAssignDriver = async () => {
    if (!selectedDriver) return;

    try {
      setAssigning(true);

      const response = await assignDriverToBooking(
        bookingId,
        selectedDriver.id!,
        serviceType || "unknown"
      );

      if (response.status === 200) {
        // Les détails du chauffeur sont déjà disponibles dans selectedDriver
        onDriverAssigned(bookingId, selectedDriver.id!, selectedDriver);

        toast.success("Chauffeur assigné avec succès", {
          description: `${selectedDriver.prenom} assigné à la réservation`,
        });

        // Fermer le modal
        onClose();

        // Recharger les données si la fonction est fournie
        if (onRefresh) {
          onRefresh();
        }
      } else {
        console.error("❌ Erreur assignation:", response.error);
        toast.error("Erreur lors de l'assignation", {
          description: response.error || "Veuillez réessayer",
        });
      }
    } catch (error) {
      console.error("💥 Erreur lors de l'assignation:", error);
      toast.error("Erreur lors de l'assignation");
    } finally {
      setAssigning(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Sélectionner un chauffeur
          </DialogTitle>
          <DialogDescription>
            Choisissez un chauffeur disponible pour cette réservation
          </DialogDescription>
        </DialogHeader>

        {/* Filtres */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher un chauffeur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Liste des chauffeurs */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8">
              <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Chargement des chauffeurs...</p>
            </div>
          ) : filteredDrivers.length === 0 ? (
            <div className="text-center py-8">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-medium">
                Aucun chauffeur disponible
              </p>
              <p className="text-gray-400 text-sm">
                Aucun chauffeur ne correspond à vos critères de recherche.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredDrivers.map((driver) => (
                <div
                  key={driver.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedDriver?.id === driver.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                  onClick={() => setSelectedDriver(driver)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium text-gray-900">
                          {driver.prenom} {driver.nom}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {driver.role}
                        </Badge>
                        {driver.statut === "ACTIVE" && (
                          <Badge
                            variant="default"
                            className="bg-green-100 text-green-800 text-xs"
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Disponible
                          </Badge>
                        )}
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <span>{driver.telephone}</span>
                          </div>

                          {driver.adresse && (
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{driver.adresse}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-4 mt-2">
                          {driver.statut && (
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-sm">{driver.statut}</span>
                            </div>
                          )}

                          {driver.createdAt && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span className="text-sm">
                                Membre depuis{" "}
                                {new Date(driver.createdAt).getFullYear()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {selectedDriver?.id === driver.id && (
                      <CheckCircle className="w-5 h-5 text-blue-500 ml-4" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-6 border-t">
          <Button variant="outline" onClick={onClose} disabled={assigning}>
            Annuler
          </Button>
          <Button
            onClick={handleAssignDriver}
            disabled={!selectedDriver || assigning}
            className="min-w-[120px]"
          >
            {assigning ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Assignation...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Assigner
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
