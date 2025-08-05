"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Car, Plus, Settings, Trash2, Edit, Fuel, Users } from "lucide-react";
import { toast } from "sonner";

export default function VehiculeTab() {
  const [loading, setLoading] = useState(false);
  const [vehicles] = useState([
    {
      id: 1,
      name: "Toyota Camry 2023",
      plate: "DK-1234-AB",
      type: "Berline",
      status: "active",
      capacity: 4,
      fuel: "Essence",
      lastMaintenance: "2024-01-15",
    },
    {
      id: 2,
      name: "Mercedes Vito 2022",
      plate: "DK-5678-CD",
      type: "Minibus",
      status: "maintenance",
      capacity: 8,
      fuel: "Diesel",
      lastMaintenance: "2024-02-01",
    },
    {
      id: 3,
      name: "Honda Civic 2021",
      plate: "DK-9012-EF",
      type: "Berline",
      status: "inactive",
      capacity: 4,
      fuel: "Essence",
      lastMaintenance: "2023-12-20",
    },
  ]);

  const handleVehicleAction = (action: string, vehicleId: number) => {
    setLoading(true);
    setTimeout(() => {
      toast.success(`Véhicule ${action} avec succès`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Liste des véhicules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car className="w-5 h-5" />
            Flotte de véhicules
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium">{vehicle.name}</h3>
                    <Badge
                      variant={
                        vehicle.status === "active"
                          ? "default"
                          : vehicle.status === "maintenance"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {vehicle.status === "active"
                        ? "Actif"
                        : vehicle.status === "maintenance"
                          ? "Maintenance"
                          : "Inactif"}
                    </Badge>
                    <Badge variant="outline">{vehicle.type}</Badge>
                  </div>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>Plaque: {vehicle.plate}</p>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {vehicle.capacity} places
                      </span>
                      <span className="flex items-center gap-1">
                        <Fuel className="w-4 h-4" />
                        {vehicle.fuel}
                      </span>
                    </div>
                    <p>Dernière maintenance: {vehicle.lastMaintenance}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVehicleAction("modifié", vehicle.id)}
                    disabled={loading}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVehicleAction("supprimé", vehicle.id)}
                    disabled={loading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            <Button className="w-full flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Ajouter un véhicule
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Paramètres de maintenance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Paramètres de maintenance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maintenanceInterval">
                Intervalle de maintenance (km)
              </Label>
              <Input
                id="maintenanceInterval"
                type="number"
                defaultValue="10000"
                min="1000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fuelAlert">Alerte carburant (%)</Label>
              <Input
                id="fuelAlert"
                type="number"
                defaultValue="20"
                min="5"
                max="50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="insuranceExpiry">
                Expiration assurance (jours)
              </Label>
              <Input
                id="insuranceExpiry"
                type="number"
                defaultValue="30"
                min="7"
                max="90"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inspectionInterval">
                Intervalle inspection (mois)
              </Label>
              <Input
                id="inspectionInterval"
                type="number"
                defaultValue="6"
                min="1"
                max="12"
              />
            </div>
          </div>

          <Button className="mt-4 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Sauvegarder les paramètres
          </Button>
        </CardContent>
      </Card>

      {/* Statistiques de flotte */}
      <Card>
        <CardHeader>
          <CardTitle>Statistiques de flotte</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-sm text-gray-600">Véhicules total</div>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">1</div>
              <div className="text-sm text-gray-600">Véhicules actifs</div>
            </div>

            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">1</div>
              <div className="text-sm text-gray-600">En maintenance</div>
            </div>

            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">1</div>
              <div className="text-sm text-gray-600">Inactifs</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
