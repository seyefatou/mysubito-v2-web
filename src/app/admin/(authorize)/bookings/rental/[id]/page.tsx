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
  Car,
  CreditCard,
  Key,
  Navigation,
  FileText,
  CarFront,
  Fuel,
  Settings,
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
import { EditBookingButton } from "@/components/EditBookingButton";
import { formatPrice } from "@/lib/formatPrice";

export default function RentalBookingDetailPage() {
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

          if (foundBooking && foundBooking.serviceType === "rental") {
            setBooking(foundBooking);
            toast.success("Détails de la location de véhicule chargés", {
              description: "Tous les détails de la réservation sont affichés",
            });
          } else {
            setError("Réservation de location non trouvée");
            toast.error("Réservation non trouvée", {
              description:
                "La réservation demandée n&apos;existe pas ou n&apos;est pas une location de véhicule",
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
    toast.info("Retour à la vue d&apos;ensemble", {
      description: "Retour à la vue d&apos;ensemble de la réservation",
    });
    router.push(`/admin/bookings/${bookingId}`);
  };

  const handleBackToList = () => {
    toast.info("Retour à la liste", {
      description: "Retour à la gestion des réservations",
    });
    router.push("/admin/bookings");
  };

  const handleEdit = () => {
    toast.info("Édition de la réservation", {
      description: "Redirection vers le formulaire d&apos;édition",
    });
    // Ici vous pourriez rediriger vers une page d&apos;édition
    // router.push(`/admin/bookings/${bookingId}/edit`);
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
              Chargement des détails de la location de véhicule...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !booking || booking.serviceType !== "rental") {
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
            {error || "Réservation de location non trouvée"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête avec navigation */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la vue d&apos;ensemble
            </Button>
            <Button variant="outline" onClick={handleBackToList}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la liste
            </Button>
          </div>
          <EditBookingButton bookingId={bookingId} serviceType="rental" />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Location de Véhicule #{booking.bookingCode}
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
              className="border-purple-200 text-purple-700"
            >
              Location
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne principale - Détails de la location */}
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

          {/* Détails de la location */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="w-5 h-5" />
                Détails de la Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Date de retrait
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(booking.pickupDate).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Heure de retrait
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {booking.pickupTime}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Lieu de retrait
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

          {/* Informations du véhicule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CarFront className="w-5 h-5" />
                Informations du Véhicule
              </CardTitle>
              <CardDescription>
                Les détails du véhicule seront affichés ici
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                <Car className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Informations du véhicule à venir</p>
                <p className="text-sm">Modèle, marque, couleur, etc.</p>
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
                <Key className="w-4 h-4 mr-2" />
                Gérer les clés
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Générer la facture
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Gérer le véhicule
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
