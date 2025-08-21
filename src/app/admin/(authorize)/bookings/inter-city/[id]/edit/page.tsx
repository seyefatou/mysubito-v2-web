"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Loader2, Save, X, Car } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SimpleSearchSelect } from "@/components/ui/simple-search-select";

import { cartographieService, type Ville } from "@/lib/catographieService";
import {
  trajetInterVilleService,
  type TrajetInterVille,
} from "@/lib/trajetInterVilleService";
import {
  fetchInterCityDetail,
  updateInterCity,
  type InterCityDetail,
  type InterCityUpdateData,
} from "@/lib/interCityService";
import { formatPrice } from "@/lib/formatPrice";

export default function EditInterCityBookingPage() {
  const params = useParams();
  const router = useRouter();

  const bookingId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Villes et trajets
  const [cities, setCities] = useState<Ville[]>([]);
  const [villeDepartId, setVilleDepartId] = useState<number | null>(null);
  const [villeArriveeId, setVilleArriveeId] = useState<number | null>(null);
  const [trajets, setTrajets] = useState<TrajetInterVille[]>([]);
  const [trajetInterVilleId, setTrajetInterVilleId] = useState<number | null>(
    null
  );

  const [originalData, setOriginalData] = useState<InterCityDetail | null>(
    null
  );

  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",
    pickupDate: "",
    pickupTime: "",
    pickupLocation: "",
    passengers: 1,
    paymentMethod: "cash" as string,

    serviceType: "one_way" as "one_way" | "round_trip",
    adresseSupplement: 0,
    siegeBebes: 0,
    animalDeCompagnie: false,
    smallBags: 0,
    largeBags: 0,
    specialRequests: "",

    totalPrice: 0,
  });

  const handleInputChange = (
    field: string,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Charger villes + détails
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const [villesRes, detailRes] = await Promise.all([
          cartographieService.getVilles({ pageSize: 200 }),
          fetchInterCityDetail(bookingId),
        ]);

        if (!mounted) return;

        const villesList = villesRes?.data?.list || [];
        setCities(villesList);

        if (!detailRes.success || !detailRes.data) {
          setError(detailRes.message || "Réservation inter‑ville non trouvée");
          return;
        }

        const data = detailRes.data;
        setOriginalData(data);

        // Normaliser le serviceType attendu par l'API: one_way | round_trip
        const rawServiceType = (data.interCityBooking?.serviceType ||
          data.serviceType) as string;
        const normalizedServiceType =
          rawServiceType === "round_trip" ? "round_trip" : "one_way";

        // Préremplir formulaire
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
          passengers: data.passengers || 1,
          paymentMethod: data.paymentMethod || "cash",

          serviceType: normalizedServiceType,
          adresseSupplement:
            Number(data.interCityBooking.adresseSupplement) || 0,
          siegeBebes: Number(data.interCityBooking.siegeBebes) || 0,
          animalDeCompagnie: !!data.interCityBooking.animalDeCompagnie,
          smallBags: Number(data.interCityBooking.smallBags) || 0,
          largeBags: Number(data.interCityBooking.largeBags) || 0,
          specialRequests: data.interCityBooking.specialRequests || "",

          totalPrice: Number(data.totalPrice) || 0,
        });

        // Villes / trajet actuels
        if (data.interCityBooking.trajetInterVille?.villeDepart?.id) {
          setVilleDepartId(
            Number(data.interCityBooking.trajetInterVille.villeDepart.id)
          );
        }
        if (data.interCityBooking.trajetInterVille?.villeArrivee?.id) {
          setVilleArriveeId(
            Number(data.interCityBooking.trajetInterVille.villeArrivee.id)
          );
        }
        if (data.interCityBooking.trajetInterVilleId) {
          setTrajetInterVilleId(
            Number(data.interCityBooking.trajetInterVilleId)
          );
        } else if (mounted) {
          // Seulement afficher l'erreur si le composant est toujours monté
          setError("Réservation non trouvée");
        }
      } catch (e) {
        console.error(e);
        setError("Erreur lors du chargement des données");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [bookingId]);

  // Charger les trajets quand les villes changent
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

        // Rétablir trajet sélectionné si toujours présent sinon 1er
        if (
          trajetInterVilleId &&
          list.some((t) => t.id === trajetInterVilleId)
        ) {
          // keep current
        } else {
          setTrajetInterVilleId(list.length > 0 ? Number(list[0].id) : null);
        }
      } catch (e) {
        console.error("Erreur chargement des trajets", e);
        toast.error("Impossible de charger les trajets inter‑villes");
      } finally {
        setLoading(false);
      }
    })();
  }, [villeDepartId, villeArriveeId, trajetInterVilleId]);

  const selectedTrajet = useMemo(() => {
    if (!trajetInterVilleId) return undefined;
    return trajets.find((t) => t.id === trajetInterVilleId);
  }, [trajetInterVilleId, trajets]);

  const calculateTotalPrice = useCallback(() => {
    if (!selectedTrajet) return 0;

    let total =
      formData.serviceType === "round_trip"
        ? selectedTrajet.prixAllerRetour
        : selectedTrajet.prixAllerSimple;

    if (formData.adresseSupplement && formData.adresseSupplement > 0) {
      total +=
        formData.adresseSupplement *
        (selectedTrajet.prixAdresseSupplementaire || 0);
    }
    if (
      formData.siegeBebes &&
      formData.siegeBebes > 0 &&
      selectedTrajet.prixSiegeBebe
    ) {
      total += formData.siegeBebes * selectedTrajet.prixSiegeBebe;
    }
    if (formData.animalDeCompagnie && selectedTrajet.prixAnimalCompagnie) {
      total += selectedTrajet.prixAnimalCompagnie;
    }

    return total;
  }, [
    selectedTrajet,
    formData.serviceType,
    formData.adresseSupplement,
    formData.siegeBebes,
    formData.animalDeCompagnie,
  ]);

  useEffect(() => {
    const price = calculateTotalPrice();
    if (price >= 0) {
      setFormData((prev) => ({ ...prev, totalPrice: price }));
    }
  }, [
    selectedTrajet,
    formData.serviceType,
    formData.adresseSupplement,
    formData.siegeBebes,
    formData.animalDeCompagnie,
    calculateTotalPrice,
  ]);

  const handleBack = () =>
    router.push(`/admin/bookings/inter-city/${bookingId}`);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.clientName ||
      !formData.clientPhone ||
      !formData.clientAddress ||
      !formData.pickupDate ||
      !formData.pickupTime ||
      !formData.passengers ||
      !formData.serviceType ||
      !trajetInterVilleId ||
      !villeDepartId ||
      !villeArriveeId
    ) {
      toast.error(
        "Veuillez remplir tous les champs requis, y compris les villes et le trajet."
      );
      return;
    }

    try {
      setSubmitting(true);

      const updateData: InterCityUpdateData = {
        clientName: formData.clientName,
        clientEmail: formData.clientEmail || undefined,
        clientPhone: formData.clientPhone,
        clientAddress: formData.clientAddress,

        pickupDate: formData.pickupDate,
        pickupTime: formData.pickupTime,
        pickupLocation: formData.pickupLocation,
        passengers: formData.passengers,
        totalPrice: formData.totalPrice,
        paymentMethod: formData.paymentMethod,

        serviceType: formData.serviceType,
        // API attend un booléen pour adresseSupplement
        adresseSupplement:
          !!formData.adresseSupplement &&
          Number(formData.adresseSupplement) > 0,
        siegeBebes: formData.siegeBebes,
        animalDeCompagnie: formData.animalDeCompagnie,
        smallBags: formData.smallBags,
        largeBags: formData.largeBags,
        specialRequests: formData.specialRequests || undefined,

        interCityTrajetId:
          typeof trajetInterVilleId === "number" && trajetInterVilleId > 0
            ? trajetInterVilleId
            : undefined,
      };

      // Debug

      const resp = await updateInterCity(bookingId, updateData);
      if (resp.success) {
        router.push(`/admin/bookings/inter-city/${bookingId}`);
        return;
      }

      toast.error("Erreur lors de la mise à jour", {
        description: resp.message || "Vérifiez les données et réessayez",
      });
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la mise à jour de la réservation");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-green-600" />
            <p className="text-gray-600">
              Chargement des données de la réservation…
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
            <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux détails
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
      {/* En‑tête */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux détails
          </Button>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Modifier la Réservation #{originalData.bookingCode}
          </h1>
          <p className="text-gray-600">
            Modifiez les informations de la réservation inter‑villes
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-6">
            {/* Client */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" /> Informations Client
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

            {/* Détails de réservation */}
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

            {/* Configuration du trajet */}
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

                {/* Cartes véhicules */}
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

                {/* Messages */}
                {villeDepartId &&
                  villeArriveeId &&
                  trajets.length === 0 &&
                  !loading && (
                    <div className="p-4 border border-orange-200 bg-orange-50 rounded-md">
                      <div className="text-orange-800 text-sm">
                        Aucun trajet disponible pour ces villes. Essayez une
                        autre combinaison.
                      </div>
                    </div>
                  )}
                {loading && (
                  <div className="p-4 border border-blue-200 bg-blue-50 rounded-md">
                    <div className="flex items-center gap-2 text-blue-800">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <span>Chargement des véhicules disponibles...</span>
                    </div>
                  </div>
                )}

                {/* Total */}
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
                    Le prix inclut automatiquement les suppléments éventuels.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Détails inter‑villes */}
            <Card>
              <CardHeader>
                <CardTitle>Détails Inter‑Villes</CardTitle>
                <CardDescription>
                  Informations spécifiques au service inter‑villes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Type de service</Label>
                    <Select
                      value={formData.serviceType}
                      onValueChange={(v) => handleInputChange("serviceType", v)}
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
                          parseInt(e.target.value || "0", 10)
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
                          parseInt(e.target.value || "0", 10)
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
                        handleInputChange(
                          "smallBags",
                          parseInt(e.target.value || "0", 10)
                        )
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
                        handleInputChange(
                          "largeBags",
                          parseInt(e.target.value || "0", 10)
                        )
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
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Colonne latérale */}
          <div className="space-y-6">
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

                {/* Détail du Calcul */}
                {selectedTrajet && (
                  <div className="space-y-3 pt-2 border-t">
                    <h4 className="font-medium text-gray-900">
                      Détail du Calcul
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix de base:</span>
                        <span className="font-medium">
                          {formatPrice(
                            formData.serviceType === "round_trip"
                              ? selectedTrajet.prixAllerRetour || 0
                              : selectedTrajet.prixAllerSimple || 0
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
                                  (selectedTrajet.prixAdresseSupplementaire ||
                                    0)
                              )}
                            </span>
                          </div>
                        )}
                      {formData.siegeBebes &&
                        formData.siegeBebes > 0 &&
                        selectedTrajet.prixSiegeBebe && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Sièges bébé ({formData.siegeBebes}x):
                            </span>
                            <span className="font-medium text-orange-600">
                              +
                              {formatPrice(
                                formData.siegeBebes *
                                  (selectedTrajet.prixSiegeBebe || 0)
                              )}
                            </span>
                          </div>
                        )}
                      {formData.animalDeCompagnie &&
                        selectedTrajet.prixAnimalCompagnie && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Animal de compagnie:
                            </span>
                            <span className="font-medium text-orange-600">
                              +
                              {formatPrice(
                                selectedTrajet.prixAnimalCompagnie || 0
                              )}
                            </span>
                          </div>
                        )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Mise à
                      jour…
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" /> Mettre à jour
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  className="w-full"
                >
                  <X className="w-4 h-4 mr-2" /> Annuler
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
