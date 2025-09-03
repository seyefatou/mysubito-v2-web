"use client";

import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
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
import { ArrowLeft, Plane, Save, X } from "lucide-react";
import { cartographieService, type Ville } from "@/lib/catographieService";
import {
  trajetAeroportService,
  type TrajetAeroport,
} from "@/lib/trajetAeroportService";
import { createAirportBookingByAdmin } from "@/lib/bookingCreateService";
import { formatPrice } from "@/lib/formatPrice";
import { SimpleSearchSelect } from "@/components/ui/simple-search-select";

export default function CreateAirportShuttlePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Villes et trajets
  const [cities, setCities] = useState<Ville[]>([]);
  const [villeDepartId, setVilleDepartId] = useState<number | "">("");
  const [villeArriveeId, setVilleArriveeId] = useState<number | "">("");
  const [trajets, setTrajets] = useState<TrajetAeroport[]>([]);
  const [trajetAeroportId, setTrajetAeroportId] = useState<number | "">("");

  const [formData, setFormData] = useState({
    // Informations client
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",

    // Informations de réservation
    pickupDateAller: "",
    pickupTimeAller: "",
    pickupLocation: "",
    destination: "",
    passengers: 1,
    totalPrice: 0,

    // Informations spécifiques aéroport
    flightNumber: "",
    serviceType: "airport_to_city" as
      | "airport_to_city"
      | "city_to_airport"
      | "round_trip",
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

  // Charger les villes au montage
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
        setError(errorMsg);
        toast.error(errorMsg, {
          description: "Erreur lors du chargement des données",
        });
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Recharger les trajets quand les villes changent
  useEffect(() => {
    (async () => {
      if (!villeDepartId || !villeArriveeId) {
        setTrajets([]);
        setTrajetAeroportId("");
        return;
      }
      try {
        setLoading(true);
        const res = await trajetAeroportService.getTrajets({
          villeDepartId: Number(villeDepartId),
          villeArriveeId: Number(villeArriveeId),
          pageSize: 200,
        });
        const list = res?.data?.list || [];
        setTrajets(list);
        setTrajetAeroportId(list.length > 0 ? Number(list[0].id) : "");

        // Déterminer automatiquement le type de service selon les villes
        if (villeDepartId && villeArriveeId) {
          const villeDepart = cities.find((v) => v.id === villeDepartId);
          const villeArrivee = cities.find((v) => v.id === villeArriveeId);

          if (villeDepart && villeArrivee) {
            let newServiceType:
              | "airport_to_city"
              | "city_to_airport"
              | "round_trip";

            if (villeDepart.isAeroport && !villeArrivee.isAeroport) {
              newServiceType = "airport_to_city";
            } else if (!villeDepart.isAeroport && villeArrivee.isAeroport) {
              newServiceType = "city_to_airport";
            } else {
              // Si les deux sont des aéroports ou des villes, c'est un aller-retour
              newServiceType = "round_trip";
            }

            setFormData((prev) => ({ ...prev, serviceType: newServiceType }));
          }
        }

        // Toast de succès ou d'information
        if (list.length < 0) {
          toast.info("Aucun trajet trouvé", {
            description: "Vérifiez les villes sélectionnées",
          });
        }
      } catch (e) {
        console.error("Erreur chargement des trajets", e);
        const errorMsg = "Impossible de charger les trajets aéroport";
        setError(errorMsg);
        toast.error(errorMsg, {
          description: "Erreur lors du chargement des données",
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [villeDepartId, villeArriveeId, cities]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      // Validation des champs requis
      if (
        !formData.clientName ||
        !formData.clientAddress ||
        !formData.pickupDateAller ||
        !formData.pickupTimeAller ||
        !formData.passengers ||
        !trajetAeroportId
      ) {
        setError(
          "Veuillez remplir tous les champs requis, y compris les villes et le trajet."
        );
        setSubmitting(false);
        return;
      }

      // Vérifier que le type de service a été déterminé
      if (!formData.serviceType) {
        setError(
          "Le type de service n'a pas pu être déterminé. Veuillez vérifier la sélection des villes."
        );
        setSubmitting(false);
        return;
      }

      const payload = {
        clientName: formData.clientName,
        clientEmail: formData.clientEmail || undefined,
        clientPhone: formData.clientPhone,
        clientAddress: formData.clientAddress,
        pickupDateAller: formData.pickupDateAller,
        pickupTimeAller: formData.pickupTimeAller,
        passengers: Number(formData.passengers),
        paymentMethod: formData.paymentMethod || undefined,
        serviceType: "airport_shuttle" as const, // Type principal de la réservation
        airportServiceType: formData.serviceType, // Type spécifique à l'aéroport
        flightNumber: formData.flightNumber || undefined,
        siegeBebes: Number(formData.siegeBebes) || 0,
        animalDeCompagnie: !!formData.animalDeCompagnie,
        adresseSupplement: Number(formData.adresseSupplement) || 0,
        smallBags: Number(formData.smallBags) || 0,
        largeBags: Number(formData.largeBags) || 0,
        specialRequests: formData.specialRequests || undefined,
        trajetAeroportId: Number(trajetAeroportId),
        isOneWay: true,
      };

      const resp = await createAirportBookingByAdmin(payload);
      if (resp?.status && resp.status >= 200 && resp.status < 300) {
        router.push("/admin/bookings");
        return;
      }
      // fallback: certains backends renvoient 200/201 via message uniquement
      if (resp?.status === 200 || resp?.status === 201) {
        router.push("/admin/bookings");
        return;
      }

      const errorMsg = resp?.message || "Création échouée";
      setError(errorMsg);
      toast.error("Erreur lors de la création", {
        description: errorMsg,
      });
    } catch (error) {
      console.error("Erreur lors de la création:", error);
      const errorMsg = "Erreur lors de la création de la réservation";
      setError(errorMsg);
      toast.error(errorMsg, {
        description: "Vérifiez vos données et réessayez",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formatPays = (pays: string) => {
    if (pays === "Sénégal") return "SN";
    if (pays === "Côte d'Ivoire") return "CI";
    return pays;
  };

  const handleCancel = () => {
    router.push("/admin/bookings");
  };

  // Fonction pour calculer le prix total automatiquement
  const calculateTotalPrice = useCallback(() => {
    if (!trajetAeroportId) return 0;

    const selectedTrajet = trajets.find((t) => t.id === trajetAeroportId);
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
    trajetAeroportId,
    trajets,
    formData.serviceType,
    formData.adresseSupplement,
    formData.siegeBebes,
    formData.animalDeCompagnie,
  ]);

  // Mettre à jour le prix total automatiquement
  useEffect(() => {
    const calculatedPrice = calculateTotalPrice();
    if (calculatedPrice > 0) {
      handleInputChange("totalPrice", calculatedPrice);
    }
  }, [
    trajetAeroportId,
    formData.serviceType,
    formData.adresseSupplement,
    formData.siegeBebes,
    formData.animalDeCompagnie,
    calculateTotalPrice,
  ]);

  // Déterminer automatiquement le serviceType selon les villes sélectionnées
  useEffect(() => {
    if (villeDepartId && villeArriveeId) {
      const villeDepart = cities.find((v) => v.id === villeDepartId);
      const villeArrivee = cities.find((v) => v.id === villeArriveeId);

      if (villeDepart && villeArrivee) {
        let newServiceType = "";

        if (villeDepart.isAeroport) {
          newServiceType = "airport_to_city";
        } else if (villeArrivee.isAeroport) {
          newServiceType = "city_to_airport";
        }

        if (newServiceType && newServiceType !== formData.serviceType) {
          handleInputChange("serviceType", newServiceType);
        }
      }
    }
  }, [villeDepartId, villeArriveeId, cities, formData.serviceType]);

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
            <Plane className="w-6 h-6 text-blue-600" />
            Nouvelle Réservation - Navette Aéroport
          </h1>
          <p className="text-gray-600 mt-2">
            Créez une nouvelle réservation de navette aéroport
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Colonne principale - Formulaire */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 rounded-md border border-red-200 bg-red-50 text-red-700">
                {error}
              </div>
            )}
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
                    <Label htmlFor="clientPhone">Téléphone</Label>
                    <Input
                      id="clientPhone"
                      value={formData.clientPhone}
                      onChange={(e) =>
                        handleInputChange("clientPhone", e.target.value)
                      }
                      placeholder="+221 77 123 45 67"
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

            {/* Villes et Trajet */}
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
                        label:
                          v.name +
                          " - " +
                          formatPays(v.pays) +
                          (v.isAeroport ? " ✈️" : ""),
                      }))}
                      value={villeDepartId === "" ? "" : String(villeDepartId)}
                      onValueChange={(val: string) =>
                        setVilleDepartId(Number(val))
                      }
                      placeholder="Sélectionner la ville de départ"
                    />
                    {villeDepartId &&
                      cities.find((v) => v.id === villeDepartId)
                        ?.isAeroport && (
                        <div className="flex items-center gap-1 text-xs text-blue-600">
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019 9"
                            />
                          </svg>
                          Ville aéroport - Service: Aéroport → Ville
                        </div>
                      )}
                  </div>
                  <div className="space-y-2">
                    <Label>Ville d&apos;Arrivée *</Label>
                    <SimpleSearchSelect
                      options={cities.map((v) => ({
                        value: String(v.id),
                        label:
                          v.name +
                          " - " +
                          formatPays(v.pays) +
                          (v.isAeroport ? " ✈️" : ""),
                      }))}
                      value={
                        villeArriveeId === "" ? "" : String(villeArriveeId)
                      }
                      onValueChange={(val: string) =>
                        setVilleArriveeId(Number(val))
                      }
                      placeholder="Sélectionner la ville d'arrivée"
                    />
                    {villeArriveeId &&
                      cities.find((v) => v.id === villeArriveeId)
                        ?.isAeroport && (
                        <div className="flex items-center gap-1 text-xs text-blue-600">
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019 9"
                            />
                          </svg>
                          Ville aéroport - Service: Ville → Aéroport
                        </div>
                      )}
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
                              trajetAeroportId === trajet.id
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                            onClick={() =>
                              setTrajetAeroportId(Number(trajet.id))
                            }
                          >
                            {/* Indicateur de sélection */}
                            {trajetAeroportId === trajet.id && (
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
                                  {trajet.vehicule?.model} (
                                  {trajet.vehicule?.categorie})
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
                                  trajetAeroportId === trajet.id
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setTrajetAeroportId(Number(trajet.id));
                                }}
                              >
                                {trajetAeroportId === trajet.id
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
                </div>
                {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <Label htmlFor="destination">Destination *</Label>
                    <Input
                      id="destination"
                      value={formData.destination}
                      onChange={(e) =>
                        handleInputChange("destination", e.target.value)
                      }
                      placeholder="Aéroport ou adresse d'arrivée"
                      required
                    />
                  </div>
                </div> */}
              </CardContent>
            </Card>

            {/* Informations Aéroport */}
            <Card>
              <CardHeader>
                <CardTitle>Informations Aéroport</CardTitle>
                <CardDescription>
                  Détails spécifiques au transport aéroport
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="flightNumber">Numéro de Vol</Label>
                    <Input
                      id="flightNumber"
                      value={formData.flightNumber}
                      onChange={(e) =>
                        handleInputChange("flightNumber", e.target.value)
                      }
                      placeholder="AF1234"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Type de Service</Label>
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-blue-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="text-sm font-medium text-blue-800">
                          {formData.serviceType === "airport_to_city" &&
                            "Aéroport → Ville"}
                          {formData.serviceType === "city_to_airport" &&
                            "Ville → Aéroport"}
                          {formData.serviceType === "round_trip" &&
                            "Aller-retour"}
                          {!formData.serviceType &&
                            "Déterminé automatiquement selon les villes"}
                        </span>
                        <p className="text-xs text-blue-600 mt-1">
                          Type principal: Navette Aéroport
                        </p>
                      </div>
                      <p className="text-xs text-blue-600 mt-1">
                        Le type de service est automatiquement déterminé selon
                        les villes sélectionnées
                      </p>
                    </div>
                  </div>
                </div>
                {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                </div> */}
              </CardContent>
            </Card>

            {/* Options et Suppléments */}
            <Card>
              <CardHeader>
                <CardTitle>Options et Suppléments</CardTitle>
                <CardDescription>
                  Services additionnels et options spéciales
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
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
                      placeholder="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="siegeBebes">Sièges Bébé</Label>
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
                      placeholder="1"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Animal de Compagnie</Label>
                    <Select
                      value={formData.animalDeCompagnie.toString()}
                      onValueChange={(value) =>
                        handleInputChange("animalDeCompagnie", value === "true")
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
                    value={calculateTotalPrice()}
                    readOnly
                    className="bg-gray-50 cursor-not-allowed"
                    placeholder="Calculé automatiquement"
                  />
                  <p className="text-xs text-gray-500">
                    Le prix est calculé automatiquement selon le trajet et les
                    options sélectionnées
                  </p>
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
                disabled={submitting}
                className="flex items-center gap-2"
              >
                {submitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {submitting ? "Création..." : "Créer la Réservation"}
              </Button>
            </div>
          </form>
        </div>

        {/* Colonne de résumé */}
        <div className="lg:col-span-4">
          <div className="sticky top-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-blue-600"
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
                        {formData.serviceType === "airport_to_city" &&
                          "Aéroport → Ville"}
                        {formData.serviceType === "city_to_airport" &&
                          "Ville → Aéroport"}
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
                {trajetAeroportId && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Véhicule</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">ID Trajet:</span>
                        <span className="font-medium">#{trajetAeroportId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix de base:</span>
                        <span className="font-medium text-green-600">
                          {formatPrice(
                            trajets.find((t) => t.id === trajetAeroportId)
                              ?.prixAllerSimple || 0
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Informations Aéroport */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Aéroport</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Numéro de vol:</span>
                      <span className="font-medium">
                        {formData.flightNumber || "Non renseigné"}
                      </span>
                    </div>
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
                {trajetAeroportId && (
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
                              ? trajets.find((t) => t.id === trajetAeroportId)
                                  ?.prixAllerRetour || 0
                              : trajets.find((t) => t.id === trajetAeroportId)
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
                                    (t) => t.id === trajetAeroportId
                                  )?.prixAdresseSupplementaire || 0)
                              )}
                            </span>
                          </div>
                        )}
                      {formData.siegeBebes &&
                        formData.siegeBebes > 0 &&
                        trajets.find((t) => t.id === trajetAeroportId)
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
                                    (t) => t.id === trajetAeroportId
                                  )?.prixSiegeBebe || 0)
                              )}
                            </span>
                          </div>
                        )}
                      {formData.animalDeCompagnie &&
                        trajets.find((t) => t.id === trajetAeroportId)
                          ?.prixAnimalCompagnie && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Animal de compagnie:
                            </span>
                            <span className="font-medium text-orange-600">
                              +
                              {formatPrice(
                                trajets.find((t) => t.id === trajetAeroportId)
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
