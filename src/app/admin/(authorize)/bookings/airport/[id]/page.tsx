"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Edit,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Clock,
  User,
  Plane,
  Car,
  CreditCard,
  Package,
  Baby,
  PawPrint,
  Navigation,
  FileText,
  AlertCircle,
  Route,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditBookingButton } from "@/components/EditBookingButton";
import { DriverAssignmentButton } from "@/components/DriverAssignmentButton";
import { InvoiceGenerator } from "@/components/InvoiceGenerator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  fetchAirportShuttleDetail,
  type AirportShuttleDetail,
} from "@/lib/airportShuttleService";
import { formatPriceSimple } from "@/lib/formatPriceSimple";
import { Driver } from "@/lib/driverService";
import { Booking } from "@/lib/bookingsService";

export default function AirportShuttleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [airportShuttleDetail, setAirportShuttleDetail] =
    useState<AirportShuttleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const bookingId = params.id as string;

  useEffect(() => {
    const loadAirportShuttleDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        // Charger les détails de la navette aéroport depuis l'endpoint spécifique
        const response = await fetchAirportShuttleDetail(bookingId);

        if (response.success) {
          setAirportShuttleDetail(response.data || null);
        } else {
          setError("Réservation de navette aéroport non trouvée");
        }
      } catch (err) {
        const errorMsg = "Erreur lors du chargement de la réservation";
        setError(errorMsg);
        toast.error(errorMsg, {
          description: "Vérifiez votre connexion et réessayez",
        });
        console.error("Erreur:", err);
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) {
      loadAirportShuttleDetail();
    }
  }, [bookingId]);

  const handleBack = () => {
    router.push(`/admin/bookings/${bookingId}`);
  };

  const handleBackToList = () => {
    router.push("/admin/bookings");
  };

  // Fonction pour gérer l'assignation de chauffeur
  const handleAssignDriver = async (
    bookingId: number,
    driverId: number,
    driverDetails?: Driver
  ) => {
    try {
      // Mise à jour locale de la réservation
      if (airportShuttleDetail) {
        const updatedDetail = {
          ...airportShuttleDetail,
          airportShuttle: {
            ...airportShuttleDetail.airportShuttle,
            driverId,
            driver: driverDetails || undefined,
          },
        };
        setAirportShuttleDetail(updatedDetail);
      }

      toast.success("Chauffeur assigné avec succès");
    } catch (error) {
      console.error("Erreur lors de l'assignation du chauffeur:", error);
      toast.error("Erreur lors de l'assignation du chauffeur");
    }
  };

  // Fonction pour recharger les données
  const handleRefresh = async () => {
    try {
      setLoading(true);
      const response = await fetchAirportShuttleDetail(bookingId);
      if (response.success) {
        setAirportShuttleDetail(response.data || null);
      }
    } catch (error) {
      console.error("Erreur lors du rechargement:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "deleted":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-orange-100 text-orange-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmé";
      case "pending":
        return "En attente";
      case "rejected":
        return "Rejeté";
      case "deleted":
        return "Supprimé";
      case "cancelled":
        return "Annulé";
      case "completed":
        return "Terminé";
      default:
        return status;
    }
  };

  const getServiceTypeText = (oneWay: boolean) => {
    switch (oneWay) {
      case true:
        return "Aller simple";
      case false:
        return "Aller-Retour";
      default:
        return oneWay;
    }
  };

  const getPaymentStatusText = (paymentStatus: string) => {
    switch (paymentStatus) {
      case "paid":
        return "Payé";
      case "pending":
        return "En attente";
      case "refunded":
        return "Remboursé";
      default:
        return paymentStatus;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">
              Chargement des détails de la navette aéroport...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !airportShuttleDetail) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center py-8">
          <div className="mb-4 flex gap-3 justify-center">
            <Button variant="outline" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la vue d&apos;ensemble
            </Button>
            <Button variant="outline" onClick={handleBackToList}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la liste
            </Button>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Erreur</h2>
          <p className="text-gray-600">
            {error || "Réservation de navette aéroport non trouvée"}
          </p>
        </div>
      </div>
    );
  }

  const airportShuttle = airportShuttleDetail.airportShuttle;
  const booking = airportShuttleDetail;

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête avec navigation */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleBackToList}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la liste
            </Button>
          </div>
          <EditBookingButton
            bookingId={bookingId}
            serviceType="airport_to_city"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Navette Aéroport #{booking.bookingCode}
            </h1>
            <p className="text-gray-600">
              Détails complets de la réservation de {booking.clientName}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={getStatusColor(booking.status)}>
              {getStatusText(booking.status)}
            </Badge>
            <Badge variant="outline" className="border-blue-200 text-blue-700">
              Navette Aéroport
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale - Détails de la navette aéroport */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations client */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Informations Client
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Nom complet
                  </label>
                  <p className="text-gray-900">{booking.clientName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Téléphone
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {booking.clientPhone}
                  </p>
                </div>
                {booking.clientEmail && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Email
                    </label>
                    <p className="text-gray-900 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {booking.clientEmail}
                    </p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Adresse
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {booking.clientAddress}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Détails du voyage */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plane className="w-5 h-5" />
                Détails du Voyage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Date de prise en charge
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(booking.pickupDate).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Heure de prise en charge
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {booking.pickupTime}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Lieu de prise en charge
                  </label>
                  <p className="text-gray-900">{booking.pickupLocation}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Nombre de passagers
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {booking.passengers} passager(s)
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Trajet
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Route className="w-4 h-4" />
                    {airportShuttle.trajetAeroport?.villeDepart?.name} -{" "}
                    {airportShuttle.trajetAeroport?.villeArrivee?.name}
                  </p>
                  <p className="text-gray-900 flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-500">
                      Vehicule :
                    </span>
                    <Car className="w-4 h-4" />
                    {airportShuttle.trajetAeroport?.vehicule?.categorie}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Détails spécifiques aéroport */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plane className="w-5 h-5" />
                Détails Aéroport
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {airportShuttle.flightNumber && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Numéro de vol
                    </label>
                    <p className="text-gray-900 font-mono text-lg">
                      {airportShuttle.flightNumber}
                    </p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Type de service
                  </label>
                  <Badge variant="outline" className="m-1">
                    {getServiceTypeText(airportShuttle.isOneWay)}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Adresse supplémentaire
                  </label>
                  <p className="text-gray-900">
                    {airportShuttle.adresseSupplement
                      ? `${airportShuttle.adresseSupplement} km`
                      : "Aucune"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Sièges bébé
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Baby className="w-4 h-4" />
                    {airportShuttle.siegeBebes || 0}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Animal de compagnie
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <PawPrint className="w-4 h-4" />
                    {airportShuttle.animalDeCompagnie ? "Oui" : "Non"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Bagages
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    {airportShuttle.smallBags} petit(s) /{" "}
                    {airportShuttle.largeBags} grand(s)
                  </p>
                </div>
              </div>
              {airportShuttle.specialRequests && (
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Commentaires du client
                  </label>
                  <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-gray-900 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      {airportShuttle.specialRequests}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Informations de paiement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Informations de Paiement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Statut du paiement
                  </label>
                  <Badge variant="outline" className="mt-1">
                    {getPaymentStatusText(booking.paymentStatus)}
                  </Badge>
                </div>
                {booking.paymentMethod && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Méthode de paiement
                    </label>
                    <p className="text-gray-900">{booking.paymentMethod}</p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Prix total
                  </label>
                  <p className="text-2xl font-bold text-green-600">
                    {formatPriceSimple(Number(booking.totalPrice))}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Colonne latérale - Informations système et actions */}
        <div className="space-y-6">
          {/* Informations système */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informations Système</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  ID de la réservation
                </label>
                <p className="text-gray-900 font-mono">{booking.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Code de réservation
                </label>
                <p className="text-gray-900 font-mono">{booking.bookingCode}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  ID navette aéroport
                </label>
                <p className="text-gray-900 font-mono">{airportShuttle.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Date de création
                </label>
                <p className="text-gray-900">
                  {new Date(booking.createdAt).toLocaleDateString("fr-FR")}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Dernière mise à jour
                </label>
                <p className="text-gray-900">
                  {new Date(booking.updatedAt).toLocaleDateString("fr-FR")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Chauffeur assigné */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Chauffeur</CardTitle>
            </CardHeader>
            <CardContent>
              <DriverAssignmentButton
                bookingId={parseInt(bookingId)}
                driverId={booking.airportShuttle.driverId}
                booking={
                  booking as unknown as import("@/lib/bookingsService").Booking
                }
                onAssignDriver={handleAssignDriver}
                onRefresh={handleRefresh}
                size="default"
                variant="outline"
                serviceType="airport_shuttle"
              />
            </CardContent>
          </Card>

          {/* Actions rapides */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() =>
                  router.push(`/admin/bookings/airport/${bookingId}/edit`)
                }
                variant="outline"
                className="w-full justify-start"
              >
                <Edit className="w-4 h-4 mr-2" />
                Modifier la réservation
              </Button>
              <Button
                disabled
                variant="outline"
                className="w-full justify-start"
              >
                <Phone className="w-4 h-4 mr-2" />
                Contacter le client
              </Button>
              <InvoiceGenerator
                booking={booking as Booking}
                variant="outline"
                size="default"
                className="w-full justify-start"
              />
              <Button
                disabled
                variant="outline"
                className="w-full justify-start"
              >
                <Navigation className="w-4 h-4 mr-2" />
                Suivre le trajet
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
