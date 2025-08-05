"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Plane,
  Plus,
  Settings,
  Trash2,
  Edit,
  DollarSign,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

export default function TrajetAeroportTab() {
  const [loading, setLoading] = useState(false);
  const [routes] = useState([
    {
      id: 1,
      name: "Dakar Centre → AIBD",
      departure: "Dakar Centre",
      arrival: "Aéroport AIBD",
      distance: "25 km",
      duration: "45 min",
      price: "15000 XOF",
      status: "active",
    },
    {
      id: 2,
      name: "Saint-Louis → AIBD",
      departure: "Saint-Louis",
      arrival: "Aéroport AIBD",
      distance: "280 km",
      duration: "4h 30min",
      price: "45000 XOF",
      status: "active",
    },
    {
      id: 3,
      name: "Thiès → AIBD",
      departure: "Thiès",
      arrival: "Aéroport AIBD",
      distance: "70 km",
      duration: "1h 15min",
      price: "25000 XOF",
      status: "inactive",
    },
  ]);

  const handleRouteAction = (action: string, routeId: number) => {
    setLoading(true);
    setTimeout(() => {
      toast.success(`Trajet ${action} avec succès`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Trajets configurés */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="w-5 h-5" />
            Trajets Aéroport
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {routes.map((route) => (
              <div
                key={route.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium">{route.name}</h3>
                    <Badge
                      variant={
                        route.status === "active" ? "default" : "secondary"
                      }
                    >
                      {route.status === "active" ? "Actif" : "Inactif"}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>
                      {route.departure} → {route.arrival}
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {route.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {route.price}
                      </span>
                    </div>
                    <p>Distance: {route.distance}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRouteAction("modifié", route.id)}
                    disabled={loading}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRouteAction("supprimé", route.id)}
                    disabled={loading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            <Button className="w-full flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Ajouter un trajet
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Paramètres de tarification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Paramètres de tarification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="basePrice">Prix de base (XOF/km)</Label>
              <Input
                id="basePrice"
                type="number"
                defaultValue="600"
                min="100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nightSurcharge">Majoration nocturne (%)</Label>
              <Input
                id="nightSurcharge"
                type="number"
                defaultValue="20"
                min="0"
                max="100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weekendSurcharge">Majoration weekend (%)</Label>
              <Input
                id="weekendSurcharge"
                type="number"
                defaultValue="15"
                min="0"
                max="100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="waitingPrice">Prix d'attente (XOF/min)</Label>
              <Input
                id="waitingPrice"
                type="number"
                defaultValue="100"
                min="50"
              />
            </div>
          </div>

          <Button className="mt-4 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Sauvegarder les paramètres
          </Button>
        </CardContent>
      </Card>

      {/* Statistiques des trajets */}
      <Card>
        <CardHeader>
          <CardTitle>Statistiques des trajets aéroport</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-sm text-gray-600">Trajets configurés</div>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">2</div>
              <div className="text-sm text-gray-600">Trajets actifs</div>
            </div>

            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">375 km</div>
              <div className="text-sm text-gray-600">Distance totale</div>
            </div>

            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                85000 XOF
              </div>
              <div className="text-sm text-gray-600">Prix moyen</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
