"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Car, Save, X } from "lucide-react";

export default function CreateRentalPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    // Informations client
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",

    // Informations de réservation
    pickupDate: "",
    pickupTime: "",
    pickupLocation: "",
    returnDate: "",
    returnTime: "",
    returnLocation: "",
    passengers: 1,
    totalPrice: 0,

    // Informations spécifiques location
    rentalType: "daily",
    vehicleCategory: "standard",
    insurance: false,
    driverLicense: "",
    driverName: "",
    driverPhone: "",

    // Autres
    specialRequests: "",
  });

  const handleInputChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      router.push("/admin/bookings");
    } catch (error) {
      console.error("Erreur lors de la création:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push("/admin/bookings");
  };

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="outline"
          size="sm"
          onClick={handleCancel}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Car className="w-6 h-6 text-purple-600" />
            Nouvelle Réservation - Location de Véhicule
          </h1>
          <p className="text-gray-600 mt-2">
            Créez une nouvelle réservation de location de véhicule
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informations Client */}
        <Card>
          <CardHeader>
            <CardTitle>Informations Client</CardTitle>
            <CardDescription>
              Renseignez les informations du client
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="clientName">Nom du Client *</Label>
                <Input
                  id="clientName"
                  value={formData.clientName}
                  onChange={(e) =>
                    handleInputChange("clientName", e.target.value)
                  }
                  placeholder="Nom complet du client"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientEmail">Email</Label>
                <Input
                  id="clientEmail"
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) =>
                    handleInputChange("clientEmail", e.target.value)
                  }
                  placeholder="email@exemple.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientPhone">Téléphone *</Label>
                <Input
                  id="clientPhone"
                  value={formData.clientPhone}
                  onChange={(e) =>
                    handleInputChange("clientPhone", e.target.value)
                  }
                  placeholder="+221 77 123 45 67"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="passengers">Nombre de Passagers *</Label>
                <Input
                  id="passengers"
                  type="number"
                  min="1"
                  value={formData.passengers}
                  onChange={(e) =>
                    handleInputChange("passengers", parseInt(e.target.value))
                  }
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientAddress">Adresse du Client</Label>
              <Input
                id="clientAddress"
                value={formData.clientAddress}
                onChange={(e) =>
                  handleInputChange("clientAddress", e.target.value)
                }
                placeholder="Adresse complète du client"
              />
            </div>
          </CardContent>
        </Card>

        {/* Informations de Réservation */}
        <Card>
          <CardHeader>
            <CardTitle>Informations de Réservation</CardTitle>
            <CardDescription>
              Détails de la location et des horaires
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupDate">Date de Prise en Charge *</Label>
                <Input
                  id="pickupDate"
                  type="date"
                  value={formData.pickupDate}
                  onChange={(e) =>
                    handleInputChange("pickupDate", e.target.value)
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pickupTime">Heure de Prise en Charge *</Label>
                <Input
                  id="pickupTime"
                  type="time"
                  value={formData.pickupTime}
                  onChange={(e) =>
                    handleInputChange("pickupTime", e.target.value)
                  }
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="returnDate">Date de Retour *</Label>
                <Input
                  id="returnDate"
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) =>
                    handleInputChange("returnDate", e.target.value)
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="returnTime">Heure de Retour *</Label>
                <Input
                  id="returnTime"
                  type="time"
                  value={formData.returnTime}
                  onChange={(e) =>
                    handleInputChange("returnTime", e.target.value)
                  }
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupLocation">
                  Lieu de Prise en Charge *
                </Label>
                <Input
                  id="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={(e) =>
                    handleInputChange("pickupLocation", e.target.value)
                  }
                  placeholder="Adresse de départ"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="returnLocation">Lieu de Retour *</Label>
                <Input
                  id="returnLocation"
                  value={formData.returnLocation}
                  onChange={(e) =>
                    handleInputChange("returnLocation", e.target.value)
                  }
                  placeholder="Adresse de retour"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Configuration du Véhicule */}
        <Card>
          <CardHeader>
            <CardTitle>Configuration du Véhicule</CardTitle>
            <CardDescription>
              Sélection du type de location et catégorie de véhicule
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rentalType">Type de Location</Label>
                <Select
                  value={formData.rentalType}
                  onValueChange={(value) =>
                    handleInputChange("rentalType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">À l&apos;heure</SelectItem>
                    <SelectItem value="daily">À la journée</SelectItem>
                    <SelectItem value="weekly">À la semaine</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleCategory">Catégorie de Véhicule</Label>
                <Select
                  value={formData.vehicleCategory}
                  onValueChange={(value) =>
                    handleInputChange("vehicleCategory", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="economy">Économique</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="monospace">Monospace</SelectItem>
                    <SelectItem value="luxury">Luxe</SelectItem>
                    <SelectItem value="van">Van</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Assurance</Label>
              <Select
                value={formData.insurance.toString()}
                onValueChange={(value) =>
                  handleInputChange("insurance", value === "true")
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="false">Non</SelectItem>
                  <SelectItem value="true">Oui</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Informations du Conducteur */}
        <Card>
          <CardHeader>
            <CardTitle>Informations du Conducteur</CardTitle>
            <CardDescription>Détails du conducteur principal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="driverName">Nom du Conducteur *</Label>
                <Input
                  id="driverName"
                  value={formData.driverName}
                  onChange={(e) =>
                    handleInputChange("driverName", e.target.value)
                  }
                  placeholder="Nom complet du conducteur"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="driverPhone">Téléphone du Conducteur *</Label>
                <Input
                  id="driverPhone"
                  value={formData.driverPhone}
                  onChange={(e) =>
                    handleInputChange("driverPhone", e.target.value)
                  }
                  placeholder="+221 77 123 45 67"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="driverLicense">
                Numéro de Permis de Conduire *
              </Label>
              <Input
                id="driverLicense"
                value={formData.driverLicense}
                onChange={(e) =>
                  handleInputChange("driverLicense", e.target.value)
                }
                placeholder="Numéro du permis de conduire"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Prix et Demandes Spéciales */}
        <Card>
          <CardHeader>
            <CardTitle>Prix et Demandes Spéciales</CardTitle>
            <CardDescription>
              Tarification et demandes particulières
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="totalPrice">Prix Total (FCFA) *</Label>
              <Input
                id="totalPrice"
                type="number"
                min="0"
                value={formData.totalPrice}
                onChange={(e) =>
                  handleInputChange("totalPrice", parseInt(e.target.value))
                }
                placeholder="25000"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialRequests">Demandes Spéciales</Label>
              <Textarea
                id="specialRequests"
                value={formData.specialRequests}
                onChange={(e) =>
                  handleInputChange("specialRequests", e.target.value)
                }
                placeholder="Demandes particulières du client..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-6 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Annuler
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {loading ? "Création..." : "Créer la Réservation"}
          </Button>
        </div>
      </form>
    </div>
  );
}
