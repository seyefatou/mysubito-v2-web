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
  CreditCard,
  Package,
  Baby,
  PawPrint,
  Navigation,
  FileText,
  Route,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DriverAssignmentButton } from "@/components/DriverAssignmentButton";
import { InvoiceGenerator } from "@/components/InvoiceGenerator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fetchBookings, type Booking } from "@/lib/bookingsService";
import { EditBookingButton } from "@/components/EditBookingButton";
import { formatPriceSimple } from "@/lib/formatPriceSimple";
import { Driver } from "@/lib/driverService";

export default function InterCityBookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const bookingId = params.id as string;

  useEffect(() => {
    const loadBooking = async () => {
      try {
        setLoading(true);
        setError(null);

        // Charger toutes les réservations pour trouver celle-ci
        const response = await fetchBookings({});

        if (response.success) {
          const foundBooking = response.data.bookings.find(
            (b) => b.id === parseInt(bookingId)
          );

          if (foundBooking && foundBooking.serviceType === "intercity") {
            setBooking(foundBooking);
          } else {
            setError("Réservation inter-ville non trouvée");
            toast.error("Réservation non trouvée", {
              description:
                "La réservation demandée n&apos;existe pas ou n&apos;est pas un trajet inter-ville",
            });
          }
        } else {
          throw new Error("Erreur lors du chargement");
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
      loadBooking();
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
      if (booking) {
        const updatedBooking = {
          ...booking,
          driverId,
          interCityBooking: {
            ...booking.interCityBooking!,
            driverId,
            driver: driverDetails || undefined,
          },
        };
        setBooking(updatedBooking);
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
      const response = await fetchBookings({});
      if (response.success) {
        const foundBooking = response.data.bookings.find(
          (b) => b.id === parseInt(bookingId)
        );
        if (foundBooking && foundBooking.serviceType === "intercity") {
          setBooking(foundBooking);
        }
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

  const getTypeCourseText = (typeCourse: string) => {
    switch (typeCourse) {
      case "one_way":
        return "Aller simple";
      case "round_trip":
        return "Aller-retour";
      default:
        return typeCourse;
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
              Chargement des détails du trajet inter-ville...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !booking || !booking.interCityBooking) {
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
            {error || "Réservation inter-ville non trouvée"}
          </p>
        </div>
      </div>
    );
  }

  const interCityBooking = booking.interCityBooking;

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
          <EditBookingButton bookingId={bookingId} serviceType="intercity" />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Trajet Inter-Ville #{booking.bookingCode}
            </h1>
            <p className="text-gray-600">
              Détails complets de la réservation de {booking.clientName}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={getStatusColor(booking.status)}>
              {getStatusText(booking.status)}
            </Badge>
            <Badge
              variant="outline"
              className="border-green-200 text-green-700"
            >
              Inter-Ville
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale - Détails du trajet inter-ville */}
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
                <Route className="w-5 h-5" />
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
            </CardContent>
          </Card>

          {/* Détails spécifiques inter-ville */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Détails Inter-Ville
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Type de course
                  </label>
                  <Badge variant="outline" className="mt-1">
                    {getTypeCourseText(interCityBooking.typeCourse)}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Aller-retour
                  </label>
                  <p className="text-gray-900">
                    {interCityBooking.isReturnTrip ? "Oui" : "Non"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Siège bébé
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Baby className="w-4 h-4" />
                    {interCityBooking.siegeBebe ? "Oui" : "Non"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Animal de compagnie
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <PawPrint className="w-4 h-4" />
                    {interCityBooking.animalCompagnie ? "Oui" : "Non"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Adresse supplémentaire
                  </label>
                  <p className="text-gray-900">
                    {interCityBooking.adresseSupplement ? "Oui" : "Non"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Bagages
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    {interCityBooking.smallBags} petit(s) /{" "}
                    {interCityBooking.largeBags} grand(s)
                  </p>
                </div>
              </div>
              {interCityBooking.specialRequests && (
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Demandes spéciales
                  </label>
                  <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-gray-900 flex items-start gap-2">
                      <FileText className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      {interCityBooking.specialRequests}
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
                  ID trajet inter-ville
                </label>
                <p className="text-gray-900 font-mono">
                  {interCityBooking.trajetInterVilleId}
                </p>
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
                driverId={booking.driverId}
                booking={booking}
                onAssignDriver={handleAssignDriver}
                onRefresh={handleRefresh}
                size="default"
                variant="outline"
                serviceType="intercity"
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
                  router.push(`/admin/bookings/inter-city/${bookingId}/edit`)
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
                booking={booking}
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
