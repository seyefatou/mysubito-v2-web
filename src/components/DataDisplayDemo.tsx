"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/formatPrice";

// Données de démonstration basées sur l\'objet retourné par l\'API
const demoData = {
  id: 4,
  bookingCode: "BKG-9522D6BC",
  serviceType: "airport_shuttle",
  customerId: null,
  clientName: "Nafi Mbaye",
  clientEmail: null,
  clientPhone: "+221770009876",
  clientAddress: "mariste 2",
  pickupDate: "2025-08-22T00:00:00.000Z",
  pickupTime: "06:20",
  pickupLocation: "mariste 2",
  passengers: 1,
  totalPrice: "50000",
  status: "pending",
  paymentStatus: "pending",
  paymentMethod: "cash",
  createdAt: "2025-08-21T00:16:30.284Z",
  updatedAt: "2025-08-21T00:16:30.284Z",
  airportShuttle: {
    id: 4,
    bookingId: 4,
    flightNumber: "AF234",
    serviceType: "city_to_airport",
    adresseSupplement: "0",
    siegeBebes: 0,
    animalDeCompagnie: false,
    driverId: null,
    smallBags: 0,
    largeBags: 0,
    specialRequests: null,
    createdAt: "2025-08-21T00:16:30.287Z",
    updatedAt: "2025-08-21T00:16:30.287Z",
    trajetAeroportId: 4,
    driver: null,
    trajetAeroport: {
      id: 4,
      villeDepartId: 4,
      villeArriveeId: 3,
      vehiculeId: 2,
      prixAllerSimple: 50000,
      prixAllerRetour: 60000,
      statut: "ACTIVE",
      prixAdresseSupplementaire: 5000,
      prixSiegeBebe: 5000,
      prixAnimalCompagnie: 5000,
      createdAt: "2025-08-20T17:39:54.878Z",
      updatedAt: "2025-08-20T17:39:54.878Z",
      villeDepart: {
        id: 4,
        name: "Mbour",
        description: "Ville tourisme",
        image: [
          "http://localhost:3000/uploads/villes/ville-1755523169740-424410114.jpeg",
        ],
        isAeroport: false,
        statut: "ACTIVE",
        pays: "Sénégal",
        createdAt: "2025-08-18T13:19:19.869Z",
        updatedAt: "2025-08-18T13:19:29.749Z",
      },
      villeArrivee: {
        id: 3,
        name: "AIBD",
        description: "Description",
        image: [],
        isAeroport: true,
        statut: "ACTIVE",
        pays: "Sénégal",
        createdAt: "2025-08-18T12:46:35.857Z",
        updatedAt: "2025-08-18T13:19:29.749Z",
      },
      vehicule: {
        id: 2,
        marque: "Mushibusi",
        model: "Expander",
        transmission: "AUTO",
        nombrePlace: 4,
        petitBagage: 5,
        grandBagage: 5,
        statut: "ACTIVE",
        ordre: 2,
        image: [],
        categorie: "Monospace",
        climatisation: true,
        createdAt: "2025-08-18T16:01:37.365Z",
        updatedAt: "2025-08-18T16:01:37.365Z",
      },
    },
  },
};

export function DataDisplayDemo() {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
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
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Démonstration des Données API</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Informations de base */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Informations de Base</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Code de réservation:
                </span>
                <p className="font-mono text-lg">{demoData.bookingCode}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Statut:
                </span>
                <Badge className={`ml-2 ${getStatusColor(demoData.status)}`}>
                  {getStatusText(demoData.status)}
                </Badge>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Prix total:
                </span>
                <p className="text-2xl font-bold text-green-600">
                  {formatPrice(Number(demoData.totalPrice))}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Méthode de paiement:
                </span>
                <p className="capitalize">{demoData.paymentMethod}</p>
              </div>
            </div>
          </div>

          {/* Informations client */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Informations Client</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">Nom:</span>
                <p className="text-lg">{demoData.clientName}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Téléphone:
                </span>
                <p className="text-lg">{demoData.clientPhone}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Email:
                </span>
                <p className="text-lg">
                  {demoData.clientEmail || "Non renseigné"}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Adresse:
                </span>
                <p className="text-lg">{demoData.clientAddress}</p>
              </div>
            </div>
          </div>

          {/* Détails du voyage */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Détails du Voyage</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Date de prise en charge:
                </span>
                <p className="text-lg">{formatDate(demoData.pickupDate)}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Heure:
                </span>
                <p className="text-lg">{demoData.pickupTime}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Lieu de prise en charge:
                </span>
                <p className="text-lg">{demoData.pickupLocation}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Passagers:
                </span>
                <p className="text-lg">{demoData.passengers}</p>
              </div>
            </div>
          </div>

          {/* Détails aéroport */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Détails Aéroport</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Numéro de vol:
                </span>
                <p className="font-mono text-lg">
                  {demoData.airportShuttle.flightNumber}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Type de service:
                </span>
                <Badge variant="outline" className="ml-2">
                  {demoData.airportShuttle.serviceType === "city_to_airport"
                    ? "Ville → Aéroport"
                    : "Aéroport → Ville"}
                </Badge>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Sièges bébé:
                </span>
                <p className="text-lg">{demoData.airportShuttle.siegeBebes}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Animal de compagnie:
                </span>
                <Badge
                  variant="outline"
                  className={`ml-2 ${demoData.airportShuttle.animalDeCompagnie ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}
                >
                  {demoData.airportShuttle.animalDeCompagnie ? "Oui" : "Non"}
                </Badge>
              </div>
            </div>
          </div>

          {/* Trajet */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Trajet</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Ville de départ:
                </span>
                <p className="text-lg">
                  {demoData.airportShuttle.trajetAeroport.villeDepart.name}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Ville d&apos;arrivée:
                </span>
                <p className="text-lg">
                  {demoData.airportShuttle.trajetAeroport.villeArrivee.name}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Prix aller simple:
                </span>
                <p className="text-lg font-semibold">
                  {formatPrice(
                    demoData.airportShuttle.trajetAeroport.prixAllerSimple
                  )}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Prix aller-retour:
                </span>
                <p className="text-lg font-semibold">
                  {formatPrice(
                    demoData.airportShuttle.trajetAeroport.prixAllerRetour
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Véhicule */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Véhicule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Marque/Modèle:
                </span>
                <p className="text-lg">
                  {demoData.airportShuttle.trajetAeroport.vehicule.marque}{" "}
                  {demoData.airportShuttle.trajetAeroport.vehicule.model}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Catégorie:
                </span>
                <Badge variant="outline" className="ml-2">
                  {demoData.airportShuttle.trajetAeroport.vehicule.categorie}
                </Badge>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Places:
                </span>
                <p className="text-lg">
                  {demoData.airportShuttle.trajetAeroport.vehicule.nombrePlace}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-500">
                  Transmission:
                </span>
                <p className="text-lg">
                  {demoData.airportShuttle.trajetAeroport.vehicule.transmission}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
