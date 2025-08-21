"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  fetchBookings,
  updateBookingStatus,
  type Booking,
  type BookingsFilters,
} from "@/lib/bookingsService";
import ServiceTypeDropdown from "./components/ServiceTypeDropdown";
import StatusChangeDropdown from "./components/StatusChangeDropdown";
import { BookingRowActions } from "@/components/BookingRowActions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Calendar,
  MapPin,
  Car,
  User,
  Phone,
  Clock,
  Edit,
  Eye,
} from "lucide-react";
import { formatPrice } from "@/lib/formatPrice";

// Types importés depuis le service

export default function BookingsPage() {
  const router = useRouter();

  // État pour les données des réservations
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    confirmed: 0,
    pending: 0,
    totalRevenue: 0,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [vehicleFilter, setVehicleFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("");
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [statusUpdateError, setStatusUpdateError] = useState<string | null>(
    null
  );
  const [assigningDriver, setAssigningDriver] = useState<number | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filtrage des réservations
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.clientPhone.includes(searchTerm) ||
      booking.pickupLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.clientAddress.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;
    const matchesVehicle =
      vehicleFilter === "all" || booking.serviceType === vehicleFilter;
    const matchesDate = !dateFilter || booking.pickupDate === dateFilter;

    return matchesSearch && matchesStatus && matchesVehicle && matchesDate;
  });

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBookings = filteredBookings.slice(startIndex, endIndex);

  // Fonction pour obtenir un résumé concis des détails du service
  const getServiceDetailsSummary = (booking: Booking) => {
    switch (booking.serviceType) {
      case "airport_shuttle":
        if (booking.airportShuttle) {
          const details = [];
          if (booking.airportShuttle.flightNumber) {
            details.push(`✈️ Vol ${booking.airportShuttle.flightNumber}`);
          }
          if (booking.airportShuttle.siegeBebes > 0) {
            details.push(`🍼 ${booking.airportShuttle.siegeBebes} bébé`);
          }
          if (booking.airportShuttle.animalDeCompagnie) {
            details.push(`🐾 Animal`);
          }
          if (
            booking.airportShuttle.smallBags > 0 ||
            booking.airportShuttle.largeBags > 0
          ) {
            details.push(
              `🧳 ${booking.airportShuttle.smallBags + booking.airportShuttle.largeBags} bagages`
            );
          }
          return details;
        }
        break;
      case "inter_city":
        if (booking.interCityBooking) {
          const details = [];
          if (booking.interCityBooking.isReturnTrip) {
            details.push(`🔄 Aller-retour`);
          }
          if (booking.interCityBooking.siegeBebe) {
            details.push(`🍼 Siège bébé`);
          }
          if (booking.interCityBooking.animalCompagnie) {
            details.push(`🐾 Animal`);
          }
          if (booking.interCityBooking.adresseSupplement) {
            details.push(`📍 Adresse +`);
          }
          return details;
        }
        break;
      case "rental":
        return [`🚗 Location`, `📍 ${booking.pickupLocation}`];
    }
    return [];
  };

  // Fonction pour charger les réservations depuis l'API
  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const filters: BookingsFilters = {
        search: searchTerm,
        status: statusFilter === "all" ? undefined : statusFilter,
        serviceType: vehicleFilter === "all" ? undefined : vehicleFilter,
        date: dateFilter || undefined,
        page: currentPage,
        limit: itemsPerPage,
      };

      const response = await fetchBookings(filters);

      if (response.success) {
        setBookings(response.data.bookings);
        setStats(response.data.stats);
        // Mettre à jour la pagination si nécessaire
        if (response.data.pagination.totalPages < currentPage) {
          setCurrentPage(response.data.pagination.totalPages);
        }
      } else {
        const errorMsg = "Erreur lors du chargement des réservations";
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      const errorMsg = "Erreur de connexion au serveur";
      setError(errorMsg);
      toast.error(errorMsg, {
        description: "Vérifiez votre connexion internet",
      });
      console.error("Erreur lors du chargement des réservations:", err);
    } finally {
      setLoading(false);
    }
  }, [
    searchTerm,
    statusFilter,
    vehicleFilter,
    dateFilter,
    currentPage,
    itemsPerPage,
  ]);

  // Charger les données au montage du composant et lors des changements de filtres
  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  // S'assurer que la page actuelle est valide
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  // Fonction pour changer de page
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Fonction pour aller à la première page
  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  // Fonction pour aller à la dernière page
  const goToLastPage = () => {
    setCurrentPage(totalPages);
  };

  // Fonction pour obtenir la couleur du badge selon le statut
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

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  // Fonction pour changer le statut d'une réservation
  const handleStatusChange = async (
    bookingId: number,
    newStatus:
      | "pending"
      | "confirmed"
      | "rejected"
      | "deleted"
      | "cancelled"
      | "completed"
  ) => {
    try {
      // Réinitialiser les erreurs précédentes
      setStatusUpdateError(null);

      // Indiquer que la mise à jour est en cours
      setUpdatingStatus(bookingId);

      // Appeler l'API pour mettre à jour le statut
      const response = await updateBookingStatus(bookingId, newStatus);

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const result = await response.json();

      if (result.status === 200) {
        // Mise à jour locale après confirmation de l'API
        setBookings((prevBookings) =>
          prevBookings.map((booking) =>
            booking.id === bookingId
              ? { ...booking, status: newStatus }
              : booking
          )
        );

        // Mettre à jour les statistiques
        setStats((prevStats) => {
          const oldStatus = bookings.find((b) => b.id === bookingId)?.status;
          const newStats = { ...prevStats };

          // Décrémenter l'ancien statut
          if (oldStatus === "pending") {
            newStats.pending = Math.max(0, newStats.pending - 1);
          } else if (oldStatus === "confirmed") {
            newStats.confirmed = Math.max(0, newStats.confirmed - 1);
          }

          // Incrémenter le nouveau statut
          if (newStatus === "pending") {
            newStats.pending += 1;
          } else if (newStatus === "confirmed") {
            newStats.confirmed += 1;
          }

          return newStats;
        });

        // Message de succès
        console.log(
          `Statut de la réservation ${bookingId} changé vers ${newStatus}`
        );
      } else {
        throw new Error(
          result.message || "Erreur lors de la mise à jour du statut"
        );
      }
    } catch (error) {
      console.error("Erreur lors du changement de statut:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Erreur inconnue";

      setStatusUpdateError(
        `Erreur lors de la mise à jour du statut: ${errorMessage}`
      );
    } finally {
      // Toujours réinitialiser l'état de chargement
      setUpdatingStatus(null);
    }
  };

  // Fonction pour assigner un chauffeur à une réservation
  const handleAssignDriver = async (bookingId: number) => {
    try {
      setAssigningDriver(bookingId);

      // Pour l'instant, on simule l'assignation d'un chauffeur
      // Ici vous pourriez ouvrir un modal pour sélectionner le chauffeur
      const driverId = Math.floor(Math.random() * 100) + 1; // ID temporaire

      // Mise à jour locale de la réservation
      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === bookingId ? { ...booking, driverId } : booking
        )
      );
    } catch (error) {
      console.error("Erreur lors de l'assignation du chauffeur:", error);
    } finally {
      setAssigningDriver(null);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête de la page */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Gestion des Réservations
        </h1>
        <p className="text-gray-600">
          Gérez toutes les réservations de transport de vos clients
        </p>
      </div>

      {/* Barre d'actions et filtres */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-lg">Filtres et Recherche</CardTitle>
              <CardDescription>
                Recherchez et filtrez les réservations selon vos besoins
              </CardDescription>
            </div>
            <ServiceTypeDropdown />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filtre par statut */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="confirmed">Confirmé</SelectItem>
                <SelectItem value="rejected">Rejeté</SelectItem>
                <SelectItem value="deleted">Supprimé</SelectItem>
                <SelectItem value="cancelled">Annulé</SelectItem>
                <SelectItem value="completed">Terminé</SelectItem>
              </SelectContent>
            </Select>

            {/* Filtre par type de service */}
            <Select value={vehicleFilter} onValueChange={setVehicleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Type de service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les services</SelectItem>
                <SelectItem value="airport_shuttle">
                  Navette aéroport
                </SelectItem>
                <SelectItem value="inter_city">Inter-ville</SelectItem>
                <SelectItem value="rental">Location</SelectItem>
              </SelectContent>
            </Select>

            {/* Filtre par date */}
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="col-span-1"
            />

            {/* Bouton de réinitialisation */}
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
                setVehicleFilter("all");
                setDateFilter("");
                setCurrentPage(1);

                // Toast de confirmation
                toast.success("Filtres réinitialisés", {
                  description: "Tous les filtres ont été remis à zéro",
                });
              }}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Réinitialiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Affichage des erreurs de mise à jour de statut */}
      {statusUpdateError && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <div className="flex items-center gap-2 text-red-800">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            <span className="font-medium">Erreur de mise à jour du statut</span>
          </div>
          <p className="text-red-700 text-sm mt-1">{statusUpdateError}</p>
          <button
            onClick={() => setStatusUpdateError(null)}
            className="text-red-600 hover:text-red-800 text-sm mt-2 underline"
          >
            Fermer
          </button>
        </div>
      )}

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Réservations
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {bookings.length}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Confirmées</p>
                <p className="text-2xl font-bold text-green-600">
                  {bookings.filter((b) => b.status === "confirmed").length}
                </p>
              </div>
              <Badge className="bg-green-100 text-green-800">Confirmé</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">En Attente</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {bookings.filter((b) => b.status === "pending").length}
                </p>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800">
                En attente
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Chiffre d&apos;affaires
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatPrice(Number(stats.totalRevenue))}
                </p>
              </div>
              <Car className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tableau des réservations */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des Réservations</CardTitle>
          <CardDescription>
            {loading
              ? "Chargement..."
              : `${filteredBookings.length} réservation(s) trouvée(s)`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Affichage des erreurs */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Indicateur de chargement */}
          {loading && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-blue-800">Chargement des réservations...</p>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Code
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Client
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Adresse
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Date & Heure
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Service
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Chauffeur
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Statut
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Prix
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900 font-mono">
                          {booking.bookingCode}
                        </p>
                        <p className="text-xs text-gray-500">
                          ID: {booking.id}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {booking.clientName}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {booking.clientPhone}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {booking.pickupLocation}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {booking.clientAddress}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatDate(booking.pickupDate)}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {booking.pickupTime}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-900">
                            {booking.serviceType === "airport_shuttle"
                              ? "Navette aéroport"
                              : booking.serviceType === "inter_city"
                                ? "Inter-ville"
                                : "Location"}
                          </p>
                        </div>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {booking.passengers} passager(s)
                        </p>
                        {/* Détails spécifiques au service */}
                        {(() => {
                          const serviceDetails =
                            getServiceDetailsSummary(booking);
                          if (serviceDetails.length > 0) {
                            return (
                              <div className="mt-2 space-y-1">
                                {serviceDetails.map((detail, index) => (
                                  <p
                                    key={index}
                                    className="text-xs text-gray-600"
                                  >
                                    {detail}
                                  </p>
                                ))}
                              </div>
                            );
                          }
                          return null;
                        })()}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="space-y-2">
                        {booking.driverId ? (
                          <div className="space-y-2">
                            <div>
                              <p className="font-medium text-gray-900">
                                Chauffeur #{booking.driverId}
                              </p>
                              <p className="text-xs text-gray-500">Assigné</p>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-xs text-blue-600 hover:text-blue-700"
                              onClick={() => handleAssignDriver(booking.id)}
                              disabled={assigningDriver === booking.id}
                            >
                              {assigningDriver === booking.id ? (
                                <>
                                  <div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-1" />
                                  Changement...
                                </>
                              ) : (
                                "Changer"
                              )}
                            </Button>
                          </div>
                        ) : (
                          <div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-blue-600 border-blue-600 hover:bg-blue-50"
                              onClick={() => handleAssignDriver(booking.id)}
                              disabled={assigningDriver === booking.id}
                            >
                              {assigningDriver === booking.id ? (
                                <>
                                  <div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-2" />
                                  Assignation...
                                </>
                              ) : (
                                "Assigner un chauffeur"
                              )}
                            </Button>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="space-y-2">
                        <StatusChangeDropdown
                          currentStatus={booking.status}
                          onStatusChange={(newStatus) =>
                            handleStatusChange(
                              booking.id,
                              newStatus as
                                | "pending"
                                | "confirmed"
                                | "rejected"
                                | "deleted"
                                | "cancelled"
                                | "completed"
                            )
                          }
                          bookingCode={booking.bookingCode}
                          clientName={booking.clientName}
                          isUpdating={updatingStatus === booking.id}
                        />
                        <div className="text-xs text-gray-500">
                          Paiement:{" "}
                          {booking.paymentStatus === "paid"
                            ? "Payé"
                            : booking.paymentStatus === "pending"
                              ? "En attente"
                              : "Remboursé"}
                        </div>
                        {/* Détails supplémentaires selon le statut */}
                        {booking.status === "confirmed" && (
                          <div className="text-xs text-green-600 font-medium">
                            ✅ Prêt pour le départ
                          </div>
                        )}
                        {booking.status === "pending" && (
                          <div className="text-xs text-yellow-600 font-medium">
                            ⏳ En attente de confirmation
                          </div>
                        )}
                        {booking.status === "completed" && (
                          <div className="text-xs text-blue-600 font-medium">
                            🎯 Service terminé
                          </div>
                        )}
                        {booking.status === "rejected" && (
                          <div className="text-xs text-red-600 font-medium">
                            ❌ Réservation rejetée
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {formatPrice(Number(booking.totalPrice))}
                        </p>
                        {/* Détails des bagages et services supplémentaires */}
                        {booking.serviceType === "airport_shuttle" &&
                          booking.airportShuttle && (
                            <div className="mt-1 space-y-1">
                              {(booking.airportShuttle.smallBags > 0 ||
                                booking.airportShuttle.largeBags > 0) && (
                                <p className="text-xs text-gray-600">
                                  🧳 {booking.airportShuttle.smallBags} petit(s)
                                  / {booking.airportShuttle.largeBags} grand(s)
                                </p>
                              )}
                              {booking.airportShuttle.adresseSupplement &&
                                booking.airportShuttle.adresseSupplement >
                                  0 && (
                                  <p className="text-xs text-orange-600">
                                    📍 +
                                    {booking.airportShuttle.adresseSupplement}{" "}
                                    km
                                  </p>
                                )}
                            </div>
                          )}
                        {booking.serviceType === "inter_city" &&
                          booking.interCityBooking && (
                            <div className="mt-1 space-y-1">
                              {(booking.interCityBooking.smallBags > 0 ||
                                booking.interCityBooking.largeBags > 0) && (
                                <p className="text-xs text-gray-600">
                                  🧳 {booking.interCityBooking.smallBags}{" "}
                                  petit(s) /{" "}
                                  {booking.interCityBooking.largeBags} grand(s)
                                </p>
                              )}
                              {booking.interCityBooking.adresseSupplement && (
                                <p className="text-xs text-orange-600">
                                  📍 Adresse supplémentaire
                                </p>
                              )}
                            </div>
                          )}
                        {booking.serviceType === "rental" && (
                          <div className="mt-1">
                            <p className="text-xs text-purple-600">
                              🚗 Location véhicule
                            </p>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <BookingRowActions
                        booking={booking}
                        onView={(route) => router.push(route)}
                        onEdit={(route) => router.push(route)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredBookings.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">
                Aucune réservation trouvée avec les critères sélectionnés.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-2">
                <div className="text-sm text-gray-700">
                  Affichage de {startIndex + 1} à{" "}
                  {Math.min(endIndex, filteredBookings.length)} sur{" "}
                  {filteredBookings.length} réservation(s)
                </div>

                {/* Nombre d'éléments par page */}
                <Select
                  value={itemsPerPage.toString()}
                  onValueChange={(value) => {
                    const newItemsPerPage = parseInt(value);
                    setItemsPerPage(newItemsPerPage);
                    // Recalculer la page actuelle pour éviter d'être sur une page inexistante
                    const maxPage = Math.ceil(
                      filteredBookings.length / newItemsPerPage
                    );
                    setCurrentPage(Math.min(currentPage, maxPage));
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Par page" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 par page</SelectItem>
                    <SelectItem value="10">10 par page</SelectItem>
                    <SelectItem value="50">50 par page</SelectItem>
                    <SelectItem value="100">100 par page</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToFirstPage}
                  disabled={currentPage === 1}
                >
                  Première
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Précédent
                </Button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNumber = index + 1;
                    // Afficher seulement quelques pages autour de la page actuelle
                    if (
                      pageNumber === 1 ||
                      pageNumber === totalPages ||
                      (pageNumber >= currentPage - 1 &&
                        pageNumber <= currentPage + 1)
                    ) {
                      return (
                        <Button
                          key={pageNumber}
                          variant={
                            currentPage === pageNumber ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => handlePageChange(pageNumber)}
                          className="w-8 h-8 p-0"
                        >
                          {pageNumber}
                        </Button>
                      );
                    } else if (
                      pageNumber === currentPage - 2 ||
                      pageNumber === currentPage + 2
                    ) {
                      return (
                        <span key={pageNumber} className="px-2 text-gray-500">
                          ...
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Suivant
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToLastPage}
                  disabled={currentPage === totalPages}
                >
                  Dernière
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
