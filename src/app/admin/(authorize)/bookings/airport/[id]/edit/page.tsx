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
import { ArrowLeft, Plane, Save, X, Loader2 } from "lucide-react";
import { cartographieService, type Ville } from "@/lib/catographieService";
import {
  trajetAeroportService,
  type TrajetAeroport,
} from "@/lib/trajetAeroportService";
import {
  fetchAirportShuttleDetail,
  updateAirportShuttle,
  type AirportShuttleDetail,
  type AirportShuttleUpdateData,
} from "@/lib/airportShuttleService";
import { formatPrice } from "@/lib/formatPrice";
import { SimpleSearchSelect } from "@/components/ui/simple-search-select";
import { Separator } from "@/components/ui/separator";

export default function EditAirportShuttlePage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bookingId = params.id as string;

  // Villes et trajets - Même logique que la création
  const [cities, setCities] = useState<Ville[]>([]);
  const [villeDepartId, setVilleDepartId] = useState<number | null>(null);
  const [villeArriveeId, setVilleArriveeId] = useState<number | null>(null);
  const [trajets, setTrajets] = useState<TrajetAeroport[]>([]);
  const [trajetAeroportId, setTrajetAeroportId] = useState<number | null>(null);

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

  const [originalData, setOriginalData] = useState<AirportShuttleDetail | null>(
    null
  );

  const handleInputChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Charger les villes au montage - Même logique que la création
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await cartographieService.getVilles({ pageSize: 200 });
        if (mounted) {
          const villesList = res?.data?.list || [];
          setCities(villesList);

          // Toast de succès
          if (villesList.length > 0) {
            toast.success(`${villesList.length} villes chargées`, {
              description: "Villes disponibles pour la sélection",
            });
          }
        }
      } catch (e) {
        console.error("Erreur chargement des villes", e);
        const errorMsg = "Impossible de charger les villes";
        setError(errorMsg);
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

  // Charger les données existantes de la réservation
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        // Charger les détails de la réservation existante
        const response = await fetchAirportShuttleDetail(bookingId);
        console.log("Response from API:", response);

        if (response.success && response.data && mounted) {
          const data = response.data;
          console.log("Data loaded:", data);
          setOriginalData(data);

          // Remplir le formulaire avec les données existantes
          setFormData({
            clientName: data.clientName || "",
            clientEmail: data.clientEmail || "",
            clientPhone: data.clientPhone || "",
            clientAddress: data.clientAddress || "",
            pickupDate: data.pickupDate
              ? new Date(data.pickupDate).toISOString().split("T")[0]
              : "",
            pickupTime: data.pickupTime || "",
            pickupLocation: data.pickupLocation || "",
            destination:
              data.airportShuttle.trajetAeroport?.villeArrivee?.name || "",
            passengers: data.passengers || 1,
            totalPrice: Number(data.totalPrice) || 0,
            flightNumber: data.airportShuttle.flightNumber || "",
            serviceType:
              (data.airportShuttle.serviceType as
                | "airport_to_city"
                | "city_to_airport"
                | "round_trip") || "airport_to_city",
            paymentMethod: data.paymentMethod || "cash",
            adresseSupplement:
              Number(data.airportShuttle.adresseSupplement) || 0,
            siegeBebes: data.airportShuttle.siegeBebes || 0,
            animalDeCompagnie: data.airportShuttle.animalDeCompagnie || false,
            smallBags: data.airportShuttle.smallBags || 0,
            largeBags: data.airportShuttle.largeBags || 0,
            specialRequests: data.airportShuttle.specialRequests || "",
          });

          // Définir les IDs des villes et trajets
          if (data.airportShuttle.trajetAeroport?.villeDepart?.id) {
            setVilleDepartId(data.airportShuttle.trajetAeroport.villeDepart.id);
          }
          if (data.airportShuttle.trajetAeroport?.villeArrivee?.id) {
            setVilleArriveeId(
              data.airportShuttle.trajetAeroport.villeArrivee.id
            );
          }
          if (
            data.airportShuttle.trajetAeroportId &&
            data.airportShuttle.trajetAeroportId > 0
          ) {
            setTrajetAeroportId(data.airportShuttle.trajetAeroportId);
          }
        } else if (mounted) {
          // Seulement afficher l'erreur si le composant est toujours monté
          setError("Réservation non trouvée");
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

  // Recharger les trajets quand les villes changent - Même logique que la création
  useEffect(() => {
    (async () => {
      if (!villeDepartId || !villeArriveeId) {
        setTrajets([]);
        setTrajetAeroportId(null);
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

        // Si on a un trajet existant, le sélectionner, sinon prendre le premier
        if (originalData?.airportShuttle.trajetAeroportId) {
          const existingTrajet = list.find(
            (t) => t.id === originalData.airportShuttle.trajetAeroportId
          );
          setTrajetAeroportId(
            existingTrajet
              ? Number(existingTrajet.id)
              : list.length > 0
                ? Number(list[0].id)
                : null
          );
        } else {
          setTrajetAeroportId(list.length > 0 ? Number(list[0].id) : null);
        }

        // Toast de succès ou d'information
        if (list.length > 0) {
          toast.success(`${list.length} trajet(s) trouvé(s)`, {
            description: "Trajets disponibles pour la sélection",
          });
        } else {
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
  }, [villeDepartId, villeArriveeId, originalData]);

  // Fonction pour calculer le prix total automatiquement - Même logique que la création
  const calculateTotalPrice = () => {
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
  };

  // Mettre à jour le prix total automatiquement - Même logique que la création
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
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!originalData) {
      toast.error("Données originales non disponibles");
      return;
    }

    // Validation des champs requis - Même logique que la création
    if (
      !formData.clientName ||
      !formData.clientPhone ||
      !formData.clientAddress ||
      !formData.pickupDate ||
      !formData.pickupTime ||
      !formData.passengers ||
      !formData.serviceType ||
      !trajetAeroportId ||
      !villeDepartId ||
      !villeArriveeId
    ) {
      setError(
        "Veuillez remplir tous les champs requis, y compris les villes et le trajet."
      );
      return;
    }

    try {
      setSubmitting(true);

      // Préparer les données de mise à jour
      const updateData: AirportShuttleUpdateData = {
        // Informations client
        clientName: formData.clientName,
        clientEmail: formData.clientEmail || undefined,
        clientPhone: formData.clientPhone,
        clientAddress: formData.clientAddress,

        // Informations de réservation
        pickupDate: formData.pickupDate,
        pickupTime: formData.pickupTime,
        pickupLocation: formData.pickupLocation,
        passengers: formData.passengers,
        totalPrice: formData.totalPrice,
        paymentMethod: formData.paymentMethod,

        // Informations spécifiques aéroport
        flightNumber: formData.flightNumber || undefined,
        serviceType: formData.serviceType,
        adresseSupplement: formData.adresseSupplement,
        siegeBebes: formData.siegeBebes,
        animalDeCompagnie: formData.animalDeCompagnie,
        smallBags: formData.smallBags,
        largeBags: formData.largeBags,
        specialRequests: formData.specialRequests || undefined,

        // Informations de trajet
        airportShuttleTrajetId:
          typeof trajetAeroportId === "number" && trajetAeroportId > 0
            ? trajetAeroportId
            : undefined,
      };

      // Debug: Afficher les données envoyées
      console.log("Données de mise à jour:", updateData);
      console.log("trajetAeroportId:", trajetAeroportId);
      console.log("Type de trajetAeroportId:", typeof trajetAeroportId);

      // Appeler le service de mise à jour
      const response = await updateAirportShuttle(bookingId, updateData);

      if (response.success) {
        toast.success("Réservation mise à jour avec succès", {
          description: "Les modifications ont été enregistrées",
        });
        router.push(`/admin/bookings/airport/${bookingId}`);
      } else {
        toast.error("Erreur lors de la mise à jour", {
          description: response.message || "Vérifiez les données et réessayez",
        });
      }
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
    router.push(`/admin/bookings/airport/${bookingId}`);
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

  if (error || !originalData) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center py-8">
          <Button variant="outline" onClick={handleBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux détails
          </Button>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Erreur</h2>
          <p className="text-gray-600">
            {error || "Impossible de charger les données de la réservation"}
          </p>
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
            Modifier la Réservation #{originalData.bookingCode}
          </h1>
          <p className="text-gray-600">
            Modifiez les informations de la réservation de navette aéroport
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
                  <Plane className="w-5 h-5" />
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
                        label: v.name + (v.isAeroport ? " ✈️" : ""),
                      }))}
                      value={
                        villeDepartId === null ? "" : String(villeDepartId)
                      }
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
                        label: v.name + (v.isAeroport ? " ✈️" : ""),
                      }))}
                      value={
                        villeArriveeId === null ? "" : String(villeArriveeId)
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
                              trajetAeroportId === Number(trajet.id)
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                            onClick={() =>
                              setTrajetAeroportId(Number(trajet.id))
                            }
                          >
                            {/* Indicateur de sélection */}
                            {trajetAeroportId === Number(trajet.id) && (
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
                                  trajetAeroportId === Number(trajet.id)
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setTrajetAeroportId(Number(trajet.id));
                                }}
                              >
                                {trajetAeroportId === Number(trajet.id)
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

                {/* Prix total calculé automatiquement */}
                <div className="p-4 bg-green-50 border border-green-200 rounded-md">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-green-800">
                      Prix total calculé automatiquement:
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      {formatPrice(formData.totalPrice)}
                    </span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Le prix inclut automatiquement les suppléments pour adresse,
                    sièges bébé et animal de compagnie
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Détails spécifiques aéroport */}
            <Card>
              <CardHeader>
                <CardTitle>Détails Aéroport</CardTitle>
                <CardDescription>
                  Informations spécifiques au service aéroport
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="flightNumber">Numéro de vol</Label>
                    <Input
                      id="flightNumber"
                      value={formData.flightNumber}
                      onChange={(e) =>
                        handleInputChange("flightNumber", e.target.value)
                      }
                      placeholder="Ex: AF1234"
                    />
                  </div>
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
                        <SelectItem value="airport_to_city">
                          Aéroport → Ville
                        </SelectItem>
                        <SelectItem value="city_to_airport">
                          Ville → Aéroport
                        </SelectItem>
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
