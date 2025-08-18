"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Route,
  Plus,
  Settings,
  Trash2,
  Edit,
  DollarSign,
  Clock,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";

export default function TrajetInterVilleTab() {
  const [loading, setLoading] = useState(false);
  const [routes] = useState([
    {
      id: 1,
      name: "Dakar → Saint-Louis",
      departure: "Dakar",
      arrival: "Saint-Louis",
      distance: "280 km",
      duration: "4h 30min",
      price: "45000 XOF",
      status: "active",
      stops: ["Thiès", "Louga"],
    },
    {
      id: 2,
      name: "Dakar → Thiès",
      departure: "Dakar",
      arrival: "Thiès",
      distance: "70 km",
      duration: "1h 15min",
      price: "15000 XOF",
      status: "active",
      stops: [],
    },
    {
      id: 3,
      name: "Dakar → Kaolack",
      departure: "Dakar",
      arrival: "Kaolack",
      distance: "150 km",
      duration: "2h 30min",
      price: "25000 XOF",
      status: "inactive",
      stops: ["Thiès", "Fatick"],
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
      {/* Trajets inter-villes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5" />
            Trajets Inter-villes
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
                    {route.stops.length > 0 && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs">
                          Arrêts: {route.stops.join(", ")}
                        </span>
                      </div>
                    )}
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

      {/* Paramètres de tarification inter-villes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Paramètres de tarification inter-villes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="basePriceInter">Prix de base (XOF/km)</Label>
              <Input
                id="basePriceInter"
                type="number"
                defaultValue="500"
                min="100"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="distanceDiscount">
                Remise longue distance (%)
              </Label>
              <Input
                id="distanceDiscount"
                type="number"
                defaultValue="10"
                min="0"
                max="50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stopPrice">Prix par arrêt (XOF)</Label>
              <Input
                id="stopPrice"
                type="number"
                defaultValue="2000"
                min="500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="groupDiscount">Remise groupe (%)</Label>
              <Input
                id="groupDiscount"
                type="number"
                defaultValue="15"
                min="0"
                max="50"
              />
            </div>
          </div>

          <Button className="mt-4 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Sauvegarder les paramètres
          </Button>
        </CardContent>
      </Card>

      {/* Villes desservies */}
      <Card>
        <CardHeader>
          <CardTitle>Villes desservies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              "Dakar",
              "Saint-Louis",
              "Thiès",
              "Kaolack",
              "Louga",
              "Fatick",
              "Diourbel",
              "Mbour",
            ].map((city) => (
              <Badge key={city} variant="outline" className="justify-center">
                {city}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistiques des trajets inter-villes */}
      <Card>
        <CardHeader>
          <CardTitle>Statistiques des trajets inter-villes</CardTitle>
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
              <div className="text-2xl font-bold text-orange-600">500 km</div>
              <div className="text-sm text-gray-600">Distance totale</div>
            </div>

            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                28333 XOF
              </div>
              <div className="text-sm text-gray-600">Prix moyen</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
