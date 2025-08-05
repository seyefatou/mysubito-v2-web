"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Map, Plus, Settings, Trash2, Edit } from "lucide-react";
import { toast } from "sonner";

export default function CartographieTab() {
  const [loading, setLoading] = useState(false);
  const [zones] = useState([
    {
      id: 1,
      name: "Zone Dakar Centre",
      type: "Ville",
      status: "active",
      coordinates: "14.7167° N, 17.4677° W",
      radius: "15 km",
    },
    {
      id: 2,
      name: "Zone Aéroport AIBD",
      type: "Aéroport",
      status: "active",
      coordinates: "14.7397° N, 17.4902° W",
      radius: "10 km",
    },
    {
      id: 3,
      name: "Zone Saint-Louis",
      type: "Ville",
      status: "inactive",
      coordinates: "16.0333° N, 16.5000° W",
      radius: "20 km",
    },
  ]);

  const handleZoneAction = (action: string, zoneId: number) => {
    setLoading(true);
    setTimeout(() => {
      toast.success(`Zone ${action} avec succès`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Zones de couverture */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="w-5 h-5" />
            Zones de couverture
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {zones.map((zone) => (
              <div
                key={zone.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium">{zone.name}</h3>
                    <Badge
                      variant={
                        zone.status === "active" ? "default" : "secondary"
                      }
                    >
                      {zone.status === "active" ? "Actif" : "Inactif"}
                    </Badge>
                    <Badge variant="outline">{zone.type}</Badge>
                  </div>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>Coordonnées: {zone.coordinates}</p>
                    <p>Rayon: {zone.radius}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleZoneAction("modifiée", zone.id)}
                    disabled={loading}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleZoneAction("supprimée", zone.id)}
                    disabled={loading}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            <Button className="w-full flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Ajouter une nouvelle zone
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Paramètres de carte */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Paramètres de carte
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="defaultZoom">Zoom par défaut</Label>
              <Input
                id="defaultZoom"
                type="number"
                defaultValue="12"
                min="1"
                max="20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="centerLat">Latitude centrale</Label>
              <Input
                id="centerLat"
                type="number"
                defaultValue="14.7167"
                step="0.0001"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="centerLng">Longitude centrale</Label>
              <Input
                id="centerLng"
                type="number"
                defaultValue="-17.4677"
                step="0.0001"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mapStyle">Style de carte</Label>
              <select className="w-full p-2 border rounded-md">
                <option value="streets">Rues</option>
                <option value="satellite">Satellite</option>
                <option value="hybrid">Hybride</option>
                <option value="terrain">Terrain</option>
              </select>
            </div>
          </div>

          <Button className="mt-4 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Sauvegarder les paramètres
          </Button>
        </CardContent>
      </Card>

      {/* Statistiques de couverture */}
      <Card>
        <CardHeader>
          <CardTitle>Statistiques de couverture</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">3</div>
              <div className="text-sm text-gray-600">Zones configurées</div>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">2</div>
              <div className="text-sm text-gray-600">Zones actives</div>
            </div>

            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">45 km</div>
              <div className="text-sm text-gray-600">Rayon total</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
