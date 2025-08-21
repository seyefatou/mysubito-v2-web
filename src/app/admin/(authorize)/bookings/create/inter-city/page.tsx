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
import { ArrowLeft, Route, Save, X } from "lucide-react";

export default function CreateInterCityPage() {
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
    destination: "",
    passengers: 1,
    totalPrice: 0,

    // Informations spécifiques inter-ville
    typeCourse: "one_way",
    isReturnTrip: false,
    returnDate: "",
    returnTime: "",
    siegeBebe: false,
    animalCompagnie: false,
    adresseSupplement: false,
    smallBags: 0,
    largeBags: 0,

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
            <Route className="w-6 h-6 text-green-600" />
            Nouvelle Réservation - Trajet Inter-Ville
          </h1>
          <p className="text-gray-600 mt-2">
            Créez une nouvelle réservation de trajet inter-villes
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
              Détails du trajet et de la prise en charge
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
                <Label htmlFor="pickupLocation">
                  Lieu de Prise en Charge *
                </Label>
                <Input
                  id="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={(e) =>
                    handleInputChange("pickupLocation", e.target.value)
                  }
                  placeholder="Ville de départ"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destination *</Label>
                <Input
                  id="destination"
                  value={formData.destination}
                  onChange={(e) =>
                    handleInputChange("destination", e.target.value)
                  }
                  placeholder="Ville d'arrivée"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Type de Trajet */}
        <Card>
          <CardHeader>
            <CardTitle>Type de Trajet</CardTitle>
            <CardDescription>Configuration du type de trajet</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="typeCourse">Type de Trajet</Label>
                <Select
                  value={formData.typeCourse}
                  onValueChange={(value) =>
                    handleInputChange("typeCourse", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one_way">Aller simple</SelectItem>
                    <SelectItem value="round_trip">Aller-retour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Trajet Retour</Label>
                <Select
                  value={formData.isReturnTrip.toString()}
                  onValueChange={(value) =>
                    handleInputChange("isReturnTrip", value === "true")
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
            </div>

            {formData.isReturnTrip && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="returnDate">Date de Retour</Label>
                  <Input
                    id="returnDate"
                    type="date"
                    value={formData.returnDate}
                    onChange={(e) =>
                      handleInputChange("returnDate", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="returnTime">Heure de Retour</Label>
                  <Input
                    id="returnTime"
                    type="time"
                    value={formData.returnTime}
                    onChange={(e) =>
                      handleInputChange("returnTime", e.target.value)
                    }
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bagages et Options */}
        <Card>
          <CardHeader>
            <CardTitle>Bagages et Options</CardTitle>
            <CardDescription>
              Gestion des bagages et options spéciales
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="smallBags">Petits Bagages</Label>
                <Input
                  id="smallBags"
                  type="number"
                  min="0"
                  value={formData.smallBags}
                  onChange={(e) =>
                    handleInputChange("smallBags", parseInt(e.target.value))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="largeBags">Gros Bagages</Label>
                <Input
                  id="largeBags"
                  type="number"
                  min="0"
                  value={formData.largeBags}
                  onChange={(e) =>
                    handleInputChange("largeBags", parseInt(e.target.value))
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Siège Bébé</Label>
                <Select
                  value={formData.siegeBebe.toString()}
                  onValueChange={(value) =>
                    handleInputChange("siegeBebe", value === "true")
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
              <div className="space-y-2">
                <Label>Animal de Compagnie</Label>
                <Select
                  value={formData.animalCompagnie.toString()}
                  onValueChange={(value) =>
                    handleInputChange("animalCompagnie", value === "true")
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
              <div className="space-y-2">
                <Label>Adresse Supplémentaire</Label>
                <Select
                  value={formData.adresseSupplement.toString()}
                  onValueChange={(value) =>
                    handleInputChange("adresseSupplement", value === "true")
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
                placeholder="15000"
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
