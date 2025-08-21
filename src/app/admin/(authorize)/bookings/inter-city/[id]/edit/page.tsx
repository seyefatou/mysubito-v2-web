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
import { cartographieService, type Ville } from "@/lib/catographieService";
import {
  trajetInterVilleService,
  type TrajetInterVille,
} from "@/lib/trajetInterVilleService";
import { formatPrice } from "@/lib/formatPrice";
import { SimpleSearchSelect } from "@/components/ui/simple-search-select";
import { Separator } from "@/components/ui/separator";

export default function EditInterCityPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bookingId = params.id as string;

  // Villes et trajets
  const [cities, setCities] = useState<Ville[]>([]);
  const [villeDepartId, setVilleDepartId] = useState<number | "">("");
  const [villeArriveeId, setVilleArriveeId] = useState<number | "">("");
  const [trajets, setTrajets] = useState<TrajetInterVille[]>([]);
  const [trajetInterVilleId, setTrajetInterVilleId] = useState<number | "">("");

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

    // Informations spécifiques inter-villes
    serviceType: "one_way" as "one_way" | "round_trip",
    paymentMethod: "cash" as string,
    adresseSupplement: 0,
    siegeBebes: 0,
    animalDeCompagnie: false,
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

  // Charger les villes et trajets au montage
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        // TODO: Charger les détails de la réservation existante
        // const response = await fetchInterCityDetail(bookingId);

        // Charger les villes
        const villesRes = await cartographieService.getVilles({
          pageSize: 200,
        });
        if (mounted && villesRes?.data?.list) {
          setCities(villesRes.data.list);
        }

        // Charger les trajets inter-villes
        const trajetsRes = await trajetInterVilleService.getTrajetsInterVille({
          pageSize: 200,
        });
        if (mounted && trajetsRes?.data?.list) {
          setTrajets(trajetsRes.data.list);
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

  // Mettre à jour les trajets quand les villes changent
  useEffect(() => {
    if (villeDepartId && villeArriveeId) {
      const filteredTrajets = trajets.filter(
        (trajet) =>
          trajet.villeDepartId === villeDepartId &&
          trajet.villeArriveeId === villeArriveeId
      );
      if (filteredTrajets.length > 0) {
        setTrajetInterVilleId(filteredTrajets[0].id);
        // Mettre à jour le prix
        setFormData((prev) => ({
          ...prev,
          totalPrice: filteredTrajets[0].prix,
        }));
      }
    }
  }, [villeDepartId, villeArriveeId, trajets]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      // TODO: Implémenter la logique de mise à jour
      toast.success("Réservation mise à jour avec succès", {
        description: "Les modifications ont été enregistrées",
      });

      // Rediriger vers la page de détails
      router.push(`/admin/bookings/inter-city/${bookingId}`);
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
    router.push(`/admin/bookings/inter-city/${bookingId}`);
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
            Modifier la Réservation Inter-Villes
          </h1>
          <p className="text-gray-600">
            Modifiez les informations de la réservation inter-villes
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
                </div>
              </CardContent>
            </Card>

            {/* Détails du voyage */}
            <Card>
              <CardHeader>
                <CardTitle>Détails du Voyage</CardTitle>
                <CardDescription>
                  Modifiez les informations du trajet
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pickupDate">
                      Date de prise en charge *
                    </Label>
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
                  <div>
                    <Label htmlFor="pickupTime">
                      Heure de prise en charge *
                    </Label>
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
                  <div>
                    <Label htmlFor="pickupLocation">
                      Lieu de prise en charge *
                    </Label>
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
                    <Label htmlFor="destination">Destination *</Label>
                    <Input
                      id="destination"
                      value={formData.destination}
                      onChange={(e) =>
                        handleInputChange("destination", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="passengers">Nombre de passagers *</Label>
                    <Input
                      id="passengers"
                      type="number"
                      min="1"
                      value={formData.passengers}
                      onChange={(e) =>
                        handleInputChange(
                          "passengers",
                          parseInt(e.target.value)
                        )
                      }
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sélection des villes et trajets */}
            <Card>
              <CardHeader>
                <CardTitle>Trajet et Prix</CardTitle>
                <CardDescription>
                  Sélectionnez les villes et le trajet pour calculer le prix
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Ville de départ</Label>
                    <SimpleSearchSelect
                      placeholder="Sélectionner une ville de départ"
                      options={cities.map((city) => ({
                        value: city.id.toString(),
                        label: city.nom,
                      }))}
                      value={villeDepartId.toString()}
                      onValueChange={(value) =>
                        setVilleDepartId(parseInt(value))
                      }
                    />
                  </div>
                  <div>
                    <Label>Ville d&apos;arrivée</Label>
                    <SimpleSearchSelect
                      placeholder="Sélectionner une ville d'arrivée"
                      options={cities.map((city) => ({
                        value: city.id.toString(),
                        label: city.nom,
                      }))}
                      value={villeArriveeId.toString()}
                      onValueChange={(value) =>
                        setVilleArriveeId(parseInt(value))
                      }
                    />
                  </div>
                </div>

                {villeDepartId && villeArriveeId && (
                  <div>
                    <Label>Trajet sélectionné</Label>
                    <Select
                      value={trajetInterVilleId.toString()}
                      onValueChange={(value) =>
                        setTrajetInterVilleId(parseInt(value))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un trajet" />
                      </SelectTrigger>
                      <SelectContent>
                        {trajets
                          .filter(
                            (trajet) =>
                              trajet.villeDepartId === villeDepartId &&
                              trajet.villeArriveeId === villeArriveeId
                          )
                          .map((trajet) => (
                            <SelectItem
                              key={trajet.id}
                              value={trajet.id.toString()}
                            >
                              {trajet.villeDepart.nom} →{" "}
                              {trajet.villeArrivee.nom} -{" "}
                              {formatPrice(trajet.prix)}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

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

            {/* Détails spécifiques inter-villes */}
            <Card>
              <CardHeader>
                <CardTitle>Détails Inter-Villes</CardTitle>
                <CardDescription>
                  Informations spécifiques au service inter-villes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="serviceType">Type de service</Label>
                    <Select
                      value={formData.serviceType}
                      onValueChange={(value) =>
                        handleInputChange("serviceType", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="one_way">Aller simple</SelectItem>
                        <SelectItem value="round_trip">Aller-Retour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="adresseSupplement">
                      Distance supplémentaire (km)
                    </Label>
                    <Input
                      id="adresseSupplement"
                      type="number"
                      min="0"
                      value={formData.adresseSupplement}
                      onChange={(e) =>
                        handleInputChange(
                          "adresseSupplement",
                          parseInt(e.target.value)
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="siegeBebes">Sièges bébé</Label>
                    <Input
                      id="siegeBebes"
                      type="number"
                      min="0"
                      value={formData.siegeBebes}
                      onChange={(e) =>
                        handleInputChange(
                          "siegeBebes",
                          parseInt(e.target.value)
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="smallBags">Petits bagages</Label>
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
                  <div>
                    <Label htmlFor="largeBags">Gros bagages</Label>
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

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="animalDeCompagnie"
                    checked={formData.animalDeCompagnie}
                    onChange={(e) =>
                      handleInputChange("animalDeCompagnie", e.target.checked)
                    }
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="animalDeCompagnie">Animal de compagnie</Label>
                </div>

                <div>
                  <Label htmlFor="specialRequests">Demandes spéciales</Label>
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
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">
                    {formData.pickupDate
                      ? new Date(formData.pickupDate).toLocaleDateString(
                          "fr-FR"
                        )
                      : "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Heure:</span>
                  <span className="font-medium">
                    {formData.pickupTime || "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Passagers:</span>
                  <span className="font-medium">{formData.passengers}</span>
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
