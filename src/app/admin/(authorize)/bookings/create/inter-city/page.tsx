"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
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
import { ArrowLeft, Route, Save, X, Loader2 } from "lucide-react";
import { cartographieService, type Ville } from "@/lib/catographieService";
import {
  trajetInterVilleService,
  type TrajetInterVille,
} from "@/lib/trajetInterVilleService";
import { formatPrice } from "@/lib/formatPrice";
import { SimpleSearchSelect } from "@/components/ui/simple-search-select";
import { createInterCityBookingByAdmin } from "@/lib/interCityBookingCreateService";

export default function CreateInterCityPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Villes et trajets - Même logique que la création navette aéroport
  const [cities, setCities] = useState<Ville[]>([]);
  const [villeDepartId, setVilleDepartId] = useState<number | null>(null);
  const [villeArriveeId, setVilleArriveeId] = useState<number | null>(null);
  const [trajets, setTrajets] = useState<TrajetInterVille[]>([]);
  const [trajetInterVilleId, setTrajetInterVilleId] = useState<number | null>(
    null
  );

  const [formData, setFormData] = useState({
    // Informations client
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",

    // Informations de réservation
    pickupDateAller: "",
    pickupTimeAller: "",
    departureCity: "",
    arrivalCity: "",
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

  // Charger les villes au montage - Même logique que la création navette aéroport
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await cartographieService.getVilles({ pageSize: 200 });
        if (mounted) {
          const villesList = res?.data?.list || [];
          setCities(villesList);
        }
      } catch (e) {
        console.error("Erreur chargement des villes", e);
        const errorMsg = "Impossible de charger les villes";
        toast.error(errorMsg, {
          description: "Erreur lors du chargement des données",
        });
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Recharger les trajets quand les villes changent - Même logique que la création navette aéroport
  useEffect(() => {
    (async () => {
      if (!villeDepartId || !villeArriveeId) {
        setTrajets([]);
        setTrajetInterVilleId(null);
        return;
      }
      try {
        setLoading(true);
        const res = await trajetInterVilleService.getTrajets({
          villeDepartId: Number(villeDepartId),
          villeArriveeId: Number(villeArriveeId),
          pageSize: 200,
        });
        const list = res?.data?.list || [];
        setTrajets(list);

        // Sélectionner le premier trajet disponible
        if (list.length > 0) {
          setTrajetInterVilleId(Number(list[0].id));
        }

        // Toast de succès ou d'information
        if (list.length < 0) {
          toast.info("Aucun trajet trouvé", {
            description: "Vérifiez les villes sélectionnées",
          });
        }
      } catch (e) {
        console.error("Erreur chargement des trajets", e);
        const errorMsg = "Impossible de charger les trajets inter-villes";
        toast.error(errorMsg, {
          description: "Erreur lors du chargement des données",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [villeDepartId, villeArriveeId]);

  // Fonction pour calculer le prix total automatiquement - Même logique que la création navette aéroport
  const calculateTotalPrice = useCallback(() => {
    if (!trajetInterVilleId) return 0;

    const selectedTrajet = trajets.find((t) => t.id === trajetInterVilleId);
    if (!selectedTrajet) return 0;

    let totalPrice = 0;

    // Prix de base selon le type de service
    if (formData.serviceType === "round_trip") {
      totalPrice = selectedTrajet.prixAllerRetour;
    } else {
      totalPrice = selectedTrajet.prixAllerSimple;
    }

    // Supplément adresse
    if (formData.adresseSupplement && formData.adresseSupplement > 0) {
      totalPrice +=
        formData.adresseSupplement * selectedTrajet.prixAdresseSupplementaire;
    }

    // Supplément siège bébé
    if (
      formData.siegeBebes &&
      formData.siegeBebes > 0 &&
      selectedTrajet.prixSiegeBebe
    ) {
      totalPrice += formData.siegeBebes * selectedTrajet.prixSiegeBebe;
    }

    // Supplément animal de compagnie
    if (formData.animalDeCompagnie && selectedTrajet.prixAnimalCompagnie) {
      totalPrice += selectedTrajet.prixAnimalCompagnie;
    }

    return totalPrice;
  }, [
    trajetInterVilleId,
    trajets,
    formData.serviceType,
    formData.adresseSupplement,
    formData.siegeBebes,
    formData.animalDeCompagnie,
  ]);

  // Mettre à jour le prix total automatiquement - Même logique que la création navette aéroport
  useEffect(() => {
    const calculatedPrice = calculateTotalPrice();
    if (calculatedPrice > 0) {
      handleInputChange("totalPrice", calculatedPrice);
    }
  }, [
    trajetInterVilleId,
    formData.serviceType,
    formData.adresseSupplement,
    formData.siegeBebes,
    formData.animalDeCompagnie,
    calculateTotalPrice,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Debug: Afficher les valeurs de tous les champs

    // Validation des champs requis - Même logique que la création navette aéroport
    if (
      !formData.clientName ||
      !formData.clientPhone ||
      !formData.clientAddress ||
      !formData.pickupDateAller ||
      !formData.pickupTimeAller ||
      !formData.departureCity ||
      !formData.arrivalCity ||
      !formData.passengers ||
      !formData.serviceType ||
      !trajetInterVilleId ||
      !villeDepartId ||
      !villeArriveeId
    ) {
      // Debug: Identifier exactement quels champs sont manquants
      const missingFields = [] as string[];
      if (!formData.clientName) missingFields.push("Nom du client");
      if (!formData.clientPhone) missingFields.push("Téléphone");
      if (!formData.clientAddress) missingFields.push("Adresse");
      if (!formData.pickupDateAller)
        missingFields.push("Date de prise en charge");
      if (!formData.pickupTimeAller)
        missingFields.push("Heure de prise en charge");
      if (!formData.passengers) missingFields.push("Nombre de passagers");
      if (!formData.serviceType) missingFields.push("Type de service");
      if (!trajetInterVilleId) missingFields.push("Trajet sélectionné");
      if (!villeDepartId) missingFields.push("Ville de départ");
      if (!villeArriveeId) missingFields.push("Ville d'arrivée");

      toast.error(
        `Veuillez remplir tous les champs requis: ${missingFields.join(", ")}`
      );
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        clientName: formData.clientName,
        clientEmail: formData.clientEmail || undefined,
        clientPhone: formData.clientPhone,
        clientAddress: formData.clientAddress,
        pickupDateAller: formData.pickupDateAller,
        pickupTimeAller: formData.pickupTimeAller,
        departureCity: formData.departureCity,
        arrivalCity: formData.arrivalCity,
        passengers: Number(formData.passengers),
        paymentMethod: formData.paymentMethod || undefined,
        serviceType: formData.serviceType,
        siegeBebes: Number(formData.siegeBebes) || 0,
        animalDeCompagnie: !!formData.animalDeCompagnie,
        // l'API attend un booléen pour adresseSupplement
        adresseSupplement: Number(formData.adresseSupplement) || 0,
        smallBags: Number(formData.smallBags) || 0,
        largeBags: Number(formData.largeBags) || 0,
        specialRequests: formData.specialRequests || undefined,
        // l'API attend trajetInterVilleId (number)
        trajetInterVilleId:
          typeof trajetInterVilleId === "number"
            ? trajetInterVilleId
            : Number(trajetInterVilleId),
      } as const;

      const resp = await createInterCityBookingByAdmin(payload);

      if (resp.success && (resp.status === 200 || resp.status === 201)) {
        router.push("/admin/bookings");
        return;
      }

      toast.error("Erreur lors de la création", {
        description: resp.message || resp.error || "Veuillez réessayer",
      });
    } catch (err) {
      const errorMsg = "Erreur lors de la création de la réservation";
      toast.error(errorMsg, {
        description: "Vérifiez votre connexion et réessayez",
      });
      console.error("Erreur:", err);
    } finally {
      setSubmitting(false);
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale - Formulaire */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit}>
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
                        handleInputChange(
                          "passengers",
                          parseInt(e.target.value)
                        )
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

            {/* Configuration du Trajet */}
            <Card>
              <CardHeader>
                <CardTitle>Configuration du Trajet</CardTitle>
                <CardDescription>
                  Sélectionnez les villes de départ et d&apos;arrivée pour
                  déterminer le trajet et le véhicule
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Ville de Départ *</Label>
                    <SimpleSearchSelect
                      options={cities.map((v) => ({
                        value: String(v.id),
                        label: v.name,
                      }))}
                      value={
                        villeDepartId === null ? "" : String(villeDepartId)
                      }
                      onValueChange={(val: string) =>
                        setVilleDepartId(Number(val))
                      }
                      placeholder="Sélectionner la ville de départ"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Ville d&apos;Arrivée *</Label>
                    <SimpleSearchSelect
                      options={cities.map((v) => ({
                        value: String(v.id),
                        label: v.name,
                      }))}
                      value={
                        villeArriveeId === null ? "" : String(villeArriveeId)
                      }
                      onValueChange={(val: string) =>
                        setVilleArriveeId(Number(val))
                      }
                      placeholder="Sélectionner la ville d'arrivée"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Méthode de Paiement</Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={(val) =>
                        handleInputChange("paymentMethod", val)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir une méthode" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Espèces</SelectItem>
                        <SelectItem value="card">Carte</SelectItem>
                        <SelectItem value="mobile_money">
                          Mobile Money
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Véhicules Disponibles */}
                  {trajets.length > 0 && (
                    <div className="space-y-3">
                      <Label>Véhicules Disponibles *</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {trajets.map((trajet) => (
                          <div
                            key={trajet.id}
                            className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                              trajetInterVilleId === Number(trajet.id)
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                            onClick={() =>
                              setTrajetInterVilleId(Number(trajet.id))
                            }
                          >
                            {/* Indicateur de sélection */}
                            {trajetInterVilleId === Number(trajet.id) && (
                              <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                                <svg
                                  className="w-3 h-3 text-white"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </div>
                            )}

                            <div className="space-y-3">
                              {/* En-tête du véhicule */}
                              <div className="text-center">
                                <div className="text-lg font-semibold text-gray-900">
                                  {trajet.vehicule?.model || "Modèle inconnu"} (
                                  {trajet.vehicule?.categorie ||
                                    "Catégorie inconnue"}
                                  )
                                </div>
                                <div className="text-sm text-gray-500">
                                  {trajet.statut === "ACTIVE" ? (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                      Disponible
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                      {trajet.statut}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Détails du véhicule */}
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Marque:</span>
                                  <span className="font-medium">
                                    {trajet.vehicule?.marque || "N/A"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Places:</span>
                                  <span className="font-medium">
                                    {trajet.vehicule?.nombrePlace || "N/A"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">
                                    Transmission:
                                  </span>
                                  <span className="font-medium">
                                    {trajet.vehicule?.transmission || "N/A"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">
                                    Climatisation:
                                  </span>
                                  <span className="font-medium">
                                    {trajet.vehicule?.climatisation
                                      ? "Oui"
                                      : "Non"}
                                  </span>
                                </div>
                              </div>

                              {/* Prix */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">
                                    Aller simple:
                                  </span>
                                  <span className="font-semibold text-gray-900">
                                    {formatPrice(trajet.prixAllerSimple)}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">
                                    Aller-retour:
                                  </span>
                                  <span className="font-semibold text-gray-900">
                                    {formatPrice(trajet.prixAllerRetour)}
                                  </span>
                                </div>
                              </div>

                              {/* Suppléments */}
                              <div className="space-y-1 text-xs text-gray-500">
                                {trajet.prixAdresseSupplementaire > 0 && (
                                  <div>
                                    Supplément adresse:{" "}
                                    {formatPrice(
                                      trajet.prixAdresseSupplementaire
                                    )}
                                  </div>
                                )}
                                {trajet.prixSiegeBebe &&
                                  trajet.prixSiegeBebe > 0 && (
                                    <div>
                                      Siège bébé:{" "}
                                      {formatPrice(trajet.prixSiegeBebe)}
                                    </div>
                                  )}
                                {trajet.prixAnimalCompagnie &&
                                  trajet.prixAnimalCompagnie > 0 && (
                                    <div>
                                      Animal:{" "}
                                      {formatPrice(trajet.prixAnimalCompagnie)}
                                    </div>
                                  )}
                              </div>

                              {/* Bouton de sélection */}
                              <button
                                type="button"
                                className={`w-full py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                                  trajetInterVilleId === Number(trajet.id)
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setTrajetInterVilleId(Number(trajet.id));
                                }}
                              >
                                {trajetInterVilleId === Number(trajet.id)
                                  ? "Sélectionné"
                                  : "Sélectionner"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Message si aucun trajet disponible */}
                  {villeDepartId &&
                    villeArriveeId &&
                    trajets.length === 0 &&
                    !loading && (
                      <div className="p-4 border border-orange-200 bg-orange-50 rounded-md">
                        <div className="flex items-center gap-2 text-orange-800">
                          <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="font-medium">
                            Aucun trajet disponible
                          </span>
                        </div>
                        <p className="text-orange-700 text-sm mt-1">
                          Aucun véhicule n&apos;est disponible pour ce trajet.
                          Veuillez essayer une autre combinaison de villes.
                        </p>
                      </div>
                    )}

                  {/* Message de chargement */}
                  {loading && (
                    <div className="p-4 border border-blue-200 bg-blue-50 rounded-md">
                      <div className="flex items-center gap-2 text-blue-800">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>Chargement des véhicules disponibles...</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Détails de Réservation */}
            <Card>
              <CardHeader>
                <CardTitle>Détails de Réservation</CardTitle>
                <CardDescription>
                  Détails du trajet et de la prise en charge
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pickupDateAller">
                      Date de Prise en Charge *
                    </Label>
                    <Input
                      id="pickupDateAller"
                      type="date"
                      value={formData.pickupDateAller}
                      onChange={(e) =>
                        handleInputChange("pickupDateAller", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pickupTimeAller">
                      Heure de Prise en Charge *
                    </Label>
                    <Input
                      id="pickupTimeAller"
                      type="time"
                      value={formData.pickupTimeAller}
                      onChange={(e) =>
                        handleInputChange("pickupTimeAller", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="departureCity">
                      Lieu de Prise en Charge *
                    </Label>
                    <Input
                      id="departureCity"
                      value={formData.departureCity}
                      onChange={(e) =>
                        handleInputChange("departureCity", e.target.value)
                      }
                      placeholder="Adresse précise de prise en charge"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="arrivalCity">Destination *</Label>
                    <Input
                      id="arrivalCity"
                      value={formData.arrivalCity}
                      onChange={(e) =>
                        handleInputChange("arrivalCity", e.target.value)
                      }
                      placeholder="Adresse précise de arrivalCity"
                      required
                    />
                  </div>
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
                        <SelectItem value="round_trip">Aller-retour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="adresseSupplement">
                      Adresse supplémentaire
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
                disabled={submitting || !trajetInterVilleId}
                className="flex items-center gap-2"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {submitting ? "Création..." : "Créer la Réservation"}
              </Button>
            </div>
          </form>
        </div>

        {/* Colonne de résumé */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Résumé de la Réservation
                </CardTitle>
                <CardDescription>
                  Aperçu des informations saisies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Informations Client */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Client</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Nom:</span>
                      <span className="font-medium">
                        {formData.clientName || "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium">
                        {formData.clientEmail || "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Téléphone:</span>
                      <span className="font-medium">
                        {formData.clientPhone || "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Adresse:</span>
                      <span className="font-medium">
                        {formData.clientAddress || "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Passagers:</span>
                      <span className="font-medium">
                        {formData.passengers || "Non renseigné"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Informations de Réservation */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Réservation</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">
                        {formData.pickupDateAller || "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Heure:</span>
                      <span className="font-medium">
                        {formData.pickupTimeAller || "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">
                        {formData.serviceType === "one_way" && "Aller simple"}
                        {formData.serviceType === "round_trip" &&
                          "Aller-retour"}
                        {!formData.serviceType && "Non renseigné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Méthode de paiement:
                      </span>
                      <span className="font-medium">
                        {formData.paymentMethod === "cash" && "Espèces"}
                        {formData.paymentMethod === "card" && "Carte"}
                        {formData.paymentMethod === "mobile_money" &&
                          "Mobile Money"}
                        {!formData.paymentMethod && "Non renseigné"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Villes */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Trajet</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Départ:</span>
                      <span className="font-medium">
                        {cities.find((v) => v.id === villeDepartId)?.name ||
                          "Non sélectionné"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Arrivée:</span>
                      <span className="font-medium">
                        {cities.find((v) => v.id === villeArriveeId)?.name ||
                          "Non sélectionné"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Véhicule Sélectionné */}
                {trajetInterVilleId && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Véhicule</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">ID Trajet:</span>
                        <span className="font-medium">
                          #{trajetInterVilleId}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix de base:</span>
                        <span className="font-medium text-green-600">
                          {formatPrice(
                            trajets.find((t) => t.id === trajetInterVilleId)
                              ?.prixAllerSimple || 0
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bagages */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Bagages</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Petits bagages:</span>
                      <span className="font-medium">
                        {formData.smallBags || "0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gros bagages:</span>
                      <span className="font-medium">
                        {formData.largeBags || "0"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Options et Suppléments */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Options</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Adresse supplémentaire:
                      </span>
                      <span className="font-medium">
                        {formData.adresseSupplement || "0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sièges bébé:</span>
                      <span className="font-medium">
                        {formData.siegeBebes || "0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Animal de compagnie:
                      </span>
                      <span className="font-medium">
                        {formData.animalDeCompagnie ? "Oui" : "Non"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Demandes spéciales:</span>
                      <span className="font-medium">
                        {formData.specialRequests || "Aucune"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Détail du Calcul */}
                {trajetInterVilleId && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">
                      Détail du Calcul
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix de base:</span>
                        <span className="font-medium">
                          {formatPrice(
                            formData.serviceType === "round_trip"
                              ? trajets.find((t) => t.id === trajetInterVilleId)
                                  ?.prixAllerRetour || 0
                              : trajets.find((t) => t.id === trajetInterVilleId)
                                  ?.prixAllerSimple || 0
                          )}
                        </span>
                      </div>
                      {formData.adresseSupplement &&
                        formData.adresseSupplement > 0 && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Supplément adresse ({formData.adresseSupplement}
                              x):
                            </span>
                            <span className="font-medium text-orange-600">
                              +
                              {formatPrice(
                                formData.adresseSupplement *
                                  (trajets.find(
                                    (t) => t.id === trajetInterVilleId
                                  )?.prixAdresseSupplementaire || 0)
                              )}
                            </span>
                          </div>
                        )}
                      {formData.siegeBebes &&
                        formData.siegeBebes > 0 &&
                        trajets.find((t) => t.id === trajetInterVilleId)
                          ?.prixSiegeBebe && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Sièges bébé ({formData.siegeBebes}x):
                            </span>
                            <span className="font-medium text-orange-600">
                              +
                              {formatPrice(
                                formData.siegeBebes *
                                  (trajets.find(
                                    (t) => t.id === trajetInterVilleId
                                  )?.prixSiegeBebe || 0)
                              )}
                            </span>
                          </div>
                        )}
                      {formData.animalDeCompagnie &&
                        trajets.find((t) => t.id === trajetInterVilleId)
                          ?.prixAnimalCompagnie && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Animal de compagnie:
                            </span>
                            <span className="font-medium text-orange-600">
                              +
                              {formatPrice(
                                trajets.find((t) => t.id === trajetInterVilleId)
                                  ?.prixAnimalCompagnie || 0
                              )}
                            </span>
                          </div>
                        )}
                    </div>
                  </div>
                )}

                {/* Prix Total */}
                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">
                      Prix Total:
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      {formatPrice(calculateTotalPrice())}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 text-center">
                    Prix calculé automatiquement
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
