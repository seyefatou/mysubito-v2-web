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
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { fetchBookings, type Booking } from "@/lib/bookingsService";
import { formatPrice } from "@/lib/formatPrice";

export default function BookingOverviewPage() {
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

          if (foundBooking) {
            setBooking(foundBooking);
            toast.success("Réservation chargée", {
              description: "Vue d'ensemble de la réservation affichée",
            });
          } else {
            setError("Réservation non trouvée");
            toast.error("Réservation non trouvée", {
              description: "La réservation demandée n'existe pas",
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
    toast.info("Retour à la liste", {
      description: "Retour à la gestion des réservations",
    });
    router.push("/admin/bookings");
  };

  const handleEdit = () => {
    toast.info("Édition de la réservation", {
      description: "Redirection vers le formulaire d'édition",
    });
    // Ici vous pourriez rediriger vers une page d'édition
    // router.push(`/admin/bookings/${bookingId}/edit`);
  };

  const handleViewDetails = () => {
    if (!booking) return;

    let detailRoute = "";
    switch (booking.serviceType) {
      case "airport_shuttle":
        detailRoute = `/admin/bookings/airport/${booking.id}`;
        break;
      case "inter_city":
        detailRoute = `/admin/bookings/inter-city/${booking.id}`;
        break;
      case "rental":
        detailRoute = `/admin/bookings/rental/${booking.id}`;
        break;
      default:
        detailRoute = `/admin/bookings/${booking.id}`;
    }

    toast.info("Ouverture des détails complets", {
      description: `Affichage des détails complets de la réservation ${booking.bookingCode}`,
    });
    router.push(detailRoute);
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

  const getServiceTypeText = (serviceType: string) => {
    switch (serviceType) {
      case "airport_shuttle":
        return "Navette Aéroport";
      case "inter_city":
        return "Inter-Ville";
      case "rental":
        return "Location de Véhicule";
      default:
        return serviceType;
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case "airport_shuttle":
        return <Plane className="w-5 h-5" />;
      case "inter_city":
        return <Car className="w-5 h-5" />;
      case "rental":
        return <Car className="w-5 h-5" />;
      default:
        return <Car className="w-5 h-5" />;
    }
  };

  const getServiceSummary = (booking: Booking) => {
    switch (booking.serviceType) {
      case "airport_shuttle":
        if (booking.airportShuttle) {
          return {
            title: "Navette Aéroport",
            details: [
              `Vol: ${booking.airportShuttle.flightNumber || "Non spécifié"}`,
              `Type: ${booking.airportShuttle.serviceType}`,
              `Bagages: ${booking.airportShuttle.smallBags} petit(s) / ${booking.airportShuttle.largeBags} grand(s)`,
              `Sièges bébé: ${booking.airportShuttle.siegeBebes || 0}`,
              `Animal: ${booking.airportShuttle.animalDeCompagnie ? "Oui" : "Non"}`,
            ],
          };
        }
        break;
      case "inter_city":
        if (booking.interCityBooking) {
          return {
            title: "Trajet Inter-Ville",
            details: [
              `Type de course: ${booking.interCityBooking.typeCourse}`,
              `Aller-retour: ${booking.interCityBooking.isReturnTrip ? "Oui" : "Non"}`,
              `Siège bébé: ${booking.interCityBooking.siegeBebe ? "Oui" : "Non"}`,
              `Animal: ${booking.interCityBooking.animalCompagnie ? "Oui" : "Non"}`,
              `Adresse supplémentaire: ${booking.interCityBooking.adresseSupplement ? "Oui" : "Non"}`,
            ],
          };
        }
        break;
      case "rental":
        return {
          title: "Location de Véhicule",
          details: [
            `Durée: ${booking.pickupDate} - ${booking.pickupTime}`,
            `Lieu de retrait: ${booking.pickupLocation}`,
          ],
        };
    }
    return {
      title: getServiceTypeText(booking.serviceType),
      details: ["Informations du service non disponibles"],
    };
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement de la réservation...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center py-8">
          <div className="mb-4">
            <Button variant="outline" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Erreur</h2>
          <p className="text-gray-600">{error || "Réservation non trouvée"}</p>
        </div>
      </div>
    );
  }

  const serviceSummary = getServiceSummary(booking);

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête avec navigation */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux réservations
          </Button>
          <div className="flex items-center gap-3">
            <Button onClick={handleEdit}>
              <Edit className="w-4 h-4 mr-2" />
              Modifier
            </Button>
            <Button onClick={handleViewDetails} variant="default">
              <ExternalLink className="w-4 h-4 mr-2" />
              Voir les détails complets
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Réservation #{booking.bookingCode}
            </h1>
            <p className="text-gray-600">
              Vue d&apos;ensemble de la réservation de {booking.clientName}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={getStatusColor(booking.status)}>
              {getStatusText(booking.status)}
            </Badge>
            <Badge variant="outline" className="border-blue-200 text-blue-700">
              {getServiceTypeText(booking.serviceType)}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale - Informations de la réservation */}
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
                <Calendar className="w-5 h-5" />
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

          {/* Résumé du service */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getServiceIcon(booking.serviceType)}
                {serviceSummary.title}
              </CardTitle>
              <CardDescription>
                Cliquez sur &quot;Voir les détails complets&quot; pour plus
                d&apos;informations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {serviceSummary.details.map((detail, index) => (
                  <p key={index} className="text-gray-700 text-sm">
                    • {detail}
                  </p>
                ))}
              </div>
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
                    {booking.paymentStatus}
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
                    {formatPrice(Number(booking.totalPrice))}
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
              {booking.driverId ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Car className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">
                      Chauffeur #{booking.driverId}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="bg-green-50 text-green-700 border-green-200"
                  >
                    Assigné
                  </Badge>
                </div>
              ) : (
                <div className="text-center py-4">
                  <Car className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">
                    Aucun chauffeur assigné
                  </p>
                  <Button size="sm" variant="outline" className="mt-2">
                    Assigner un chauffeur
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions rapides */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Edit className="w-4 h-4 mr-2" />
                Modifier la réservation
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Phone className="w-4 h-4 mr-2" />
                Contacter le client
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Car className="w-4 h-4 mr-2" />
                Gérer le chauffeur
              </Button>
              <Button
                onClick={handleViewDetails}
                className="w-full justify-start"
                variant="default"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Voir les détails complets
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
