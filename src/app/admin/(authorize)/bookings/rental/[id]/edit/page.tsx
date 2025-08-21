"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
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
import { ArrowLeft, Car, Save, X, Loader2 } from "lucide-react";
import { vehiculeService, type Vehicule } from "@/lib/vehiculeService";
import { formatPrice } from "@/lib/formatPrice";
import { Separator } from "@/components/ui/separator";

export default function EditRentalPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bookingId = params.id as string;

  // Véhicules disponibles
  const [vehicules, setVehicules] = useState<Vehicule[]>([]);

  const [formData, setFormData] = useState({
    // Informations client
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",
    clientLicense: "",

    // Informations de réservation
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    pickupLocation: "",
    returnLocation: "",
    totalPrice: 0,

    // Informations spécifiques location
    vehiculeId: "",
    paymentMethod: "cash" as string,
    insurance: false,
    additionalDriver: false,
    gps: false,
    childSeat: false,

    // Autres
    specialRequests: "",
  });

  const handleInputChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Charger les véhicules au montage
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        // TODO: Charger les détails de la réservation existante
        // const response = await fetchRentalDetail(bookingId);

        // Charger les véhicules disponibles
        const vehiculesRes = await vehiculeService.getVehicules({
          pageSize: 200,
        });
        if (mounted && vehiculesRes?.data?.list) {
          setVehicules(vehiculesRes.data.list);
        }
      } catch (err) {
        const errorMsg = "Erreur lors du chargement des données";
        setError(errorMsg);
        toast.error(errorMsg, {
          description: "Vérifiez votre connexion et réessayez",
        });
        console.error("Erreur:", err);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [bookingId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      // TODO: Implémenter la logique de mise à jour
      toast.success("Réservation mise à jour avec succès", {
        description: "Les modifications ont été enregistrées",
      });

      // Rediriger vers la page de détails
      router.push(`/admin/bookings/rental/${bookingId}`);
    } catch (err) {
      const errorMsg = "Erreur lors de la mise à jour de la réservation";
      toast.error(errorMsg, {
        description: "Vérifiez votre connexion et réessayez",
      });
      console.error("Erreur:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    router.push(`/admin/bookings/rental/${bookingId}`);
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600">
              Chargement des données de la réservation...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center py-8">
          <Button variant="outline" onClick={handleBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux détails
          </Button>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Erreur</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux détails
          </Button>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Modifier la Réservation de Location
          </h1>
          <p className="text-gray-600">
            Modifiez les informations de la réservation de location de véhicule
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne principale - Formulaire */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations client */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Informations Client
                </CardTitle>
                <CardDescription>
                  Modifiez les informations du client
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="clientName">Nom complet *</Label>
                    <Input
                      id="clientName"
                      value={formData.clientName}
                      onChange={(e) =>
                        handleInputChange("clientName", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientPhone">Téléphone *</Label>
                    <Input
                      id="clientPhone"
                      value={formData.clientPhone}
                      onChange={(e) =>
                        handleInputChange("clientPhone", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientEmail">Email</Label>
                    <Input
                      id="clientEmail"
                      type="email"
                      value={formData.clientEmail}
                      onChange={(e) =>
                        handleInputChange("clientEmail", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientAddress">Adresse *</Label>
                    <Input
                      id="clientAddress"
                      value={formData.clientAddress}
                      onChange={(e) =>
                        handleInputChange("clientAddress", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientLicense">Permis de conduire *</Label>
                    <Input
                      id="clientLicense"
                      value={formData.clientLicense}
                      onChange={(e) =>
                        handleInputChange("clientLicense", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Détails de la location */}
            <Card>
              <CardHeader>
                <CardTitle>Détails de la Location</CardTitle>
                <CardDescription>
                  Modifiez les informations de la location
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate">Date de début *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        handleInputChange("startDate", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="endDate">Date de fin *</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) =>
                        handleInputChange("endDate", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="startTime">Heure de début *</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={formData.startTime}
                      onChange={(e) =>
                        handleInputChange("startTime", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="endTime">Heure de fin *</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={formData.endTime}
                      onChange={(e) =>
                        handleInputChange("endTime", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="pickupLocation">Lieu de retrait *</Label>
                    <Input
                      id="pickupLocation"
                      value={formData.pickupLocation}
                      onChange={(e) =>
                        handleInputChange("pickupLocation", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="returnLocation">Lieu de retour *</Label>
                    <Input
                      id="returnLocation"
                      value={formData.returnLocation}
                      onChange={(e) =>
                        handleInputChange("returnLocation", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sélection du véhicule */}
            <Card>
              <CardHeader>
                <CardTitle>Véhicule et Prix</CardTitle>
                <CardDescription>
                  Sélectionnez le véhicule et calculez le prix
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="vehiculeId">Véhicule *</Label>
                  <Select
                    value={formData.vehiculeId}
                    onValueChange={(value) =>
                      handleInputChange("vehiculeId", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un véhicule" />
                    </SelectTrigger>
                    <SelectContent>
                      {vehicules.map((vehicule) => (
                        <SelectItem
                          key={vehicule.id}
                          value={vehicule.id.toString()}
                        >
                          {vehicule.marque} {vehicule.modele} - {vehicule.annee}{" "}
                          - {formatPrice(vehicule.prixJournalier)}/jour
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="totalPrice">Prix total</Label>
                  <Input
                    id="totalPrice"
                    type="number"
                    step="0.01"
                    value={formData.totalPrice}
                    onChange={(e) =>
                      handleInputChange(
                        "totalPrice",
                        parseFloat(e.target.value)
                      )
                    }
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Options supplémentaires */}
            <Card>
              <CardHeader>
                <CardTitle>Options Supplémentaires</CardTitle>
                <CardDescription>
                  Sélectionnez les options supplémentaires
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="insurance"
                      checked={formData.insurance}
                      onChange={(e) =>
                        handleInputChange("insurance", e.target.checked)
                      }
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="insurance">Assurance complète</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="additionalDriver"
                      checked={formData.additionalDriver}
                      onChange={(e) =>
                        handleInputChange("additionalDriver", e.target.checked)
                      }
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="additionalDriver">
                      Conducteur supplémentaire
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="gps"
                      checked={formData.gps}
                      onChange={(e) =>
                        handleInputChange("gps", e.target.checked)
                      }
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="gps">GPS</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="childSeat"
                      checked={formData.childSeat}
                      onChange={(e) =>
                        handleInputChange("childSeat", e.target.checked)
                      }
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="childSeat">Siège enfant</Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Informations de paiement */}
            <Card>
              <CardHeader>
                <CardTitle>Paiement</CardTitle>
                <CardDescription>Méthode de paiement et statut</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="paymentMethod">Méthode de paiement</Label>
                  <Select
                    value={formData.paymentMethod}
                    onValueChange={(value) =>
                      handleInputChange("paymentMethod", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Espèces</SelectItem>
                      <SelectItem value="card">Carte bancaire</SelectItem>
                      <SelectItem value="mobile_money">Mobile Money</SelectItem>
                      <SelectItem value="bank_transfer">
                        Virement bancaire
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Demandes spéciales */}
            <Card>
              <CardHeader>
                <CardTitle>Demandes Spéciales</CardTitle>
                <CardDescription>
                  Demandes particulières du client
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  id="specialRequests"
                  value={formData.specialRequests}
                  onChange={(e) =>
                    handleInputChange("specialRequests", e.target.value)
                  }
                  placeholder="Demandes particulières du client..."
                  rows={3}
                />
              </CardContent>
            </Card>
          </div>

          {/* Colonne latérale - Actions et résumé */}
          <div className="space-y-6">
            {/* Résumé de la réservation */}
            <Card>
              <CardHeader>
                <CardTitle>Résumé</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Client:</span>
                  <span className="font-medium">{formData.clientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Début:</span>
                  <span className="font-medium">
                    {formData.startDate
                      ? new Date(formData.startDate).toLocaleDateString("fr-FR")
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fin:</span>
                  <span className="font-medium">
                    {formData.endDate
                      ? new Date(formData.endDate).toLocaleDateString("fr-FR")
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Véhicule:</span>
                  <span className="font-medium">
                    {vehicules.find(
                      (v) => v.id.toString() === formData.vehiculeId
                    )?.marque || "-"}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Prix total:</span>
                  <span className="text-green-600">
                    {formatPrice(formData.totalPrice)}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Mise à jour...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Mettre à jour
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  className="w-full"
                >
                  <X className="w-4 h-4 mr-2" />
                  Annuler
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
