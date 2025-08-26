import React from "react";
import { useRouter } from "next/navigation";
import { Users, Briefcase, Star } from "lucide-react";
import Image from "next/image";

// Interfaces pour les types de données
interface Vehicule {
  id: number;
  marque: string;
  model: string;
  transmission: string;
  nombrePlace: number;
  petitBagage: number;
  grandBagage: number;
  statut: string;
  ordre: number;
  image: string[];
  categorie: string;
  climatisation: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Location {
  id: number;
  name: string;
  description?: string;
  image?: string[];
  isAeroport: boolean;
  statut: string;
  pays?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface TrajetInterVille {
  id: number;
  villeDepartId: number;
  villeArriveeId: number;
  vehiculeId: number;
  prixAllerSimple: number;
  prixAllerRetour: number;
  statut: string;
  prixAdresseSupplementaire: number;
  prixSiegeBebe: number;
  prixAnimalCompagnie: number;
  createdAt: string;
  updatedAt: string;
  villeArrivee: Location;
  villeDepart: Location;
  vehicule: Vehicule;
}

interface VehicleListProps {
  categoryName?: string;
  vehiclesList?: TrajetInterVille[]; // LISTE DES VÉHICULES DEPUIS LA RECHERCHE
  searchData?: {
    departure: string;
    arrival: string;
    departureDate: Date | null;
    returnDate?: Date | null;
    tripType: "one_way" | "round_trip";
    tripDirection: "aeroport" | "inter_city";
    fromAirport: boolean;
    trajetId?: number; // ⚠ AJOUT: ID du trajet depuis TrajetDetail
  };
}

export default function VehicleListe({
  categoryName,
  vehiclesList,
  searchData,
}: VehicleListProps) {
  const router = useRouter();

  // Fonction pour formater les prix en FCFA
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(price)
      .replace("CFA", "FCFA");
  };

  // Fonction pour gérer le pluriel des catégories
  const getPluralCategory = (category: string) => {
    const pluralMap: { [key: string]: string } = {
      Berline: "Berlines",
      Monospace: "Monospace",
      Van: "Vans",
      Minibus: "Minibus",
    };

    return pluralMap[category] || `${category}s`; // ✅ interpolation corrigée
  };

  const title = categoryName
    ? `Nos ${getPluralCategory(categoryName)} disponibles` // ✅ backticks ici aussi
    : "Nos Véhicules disponibles";

  // Fonction pour gérer la réservation
  const handleReservation = (trajet: TrajetInterVille) => {
    // ⚠ MODIFICATION: Utiliser l'ID du trajet original si disponible
    const trajetIdToUse = searchData?.trajetId || trajet.id;

    console.log("Réservation avec trajetId:", trajetIdToUse); // Debug

    // Préparer les données du trajet
    const tripInfo = {
      id: trajetIdToUse, // ⚠ IMPORTANT: Inclure l'ID du trajet
      type: searchData?.tripType || "one_way",
      departure: searchData?.departure || "",
      arrival: searchData?.arrival || "",
      departureDate: searchData?.departureDate?.toISOString() || "",
      returnDate: searchData?.returnDate?.toISOString() || "",
      basePrice: trajet.prixAllerSimple, // TOUJOURS le prix aller simple
      roundTripPrice: trajet.prixAllerRetour, // Prix aller-retour spécifique
      fromAirport: searchData?.fromAirport || false,
      // Ajouter les informations de prix supplémentaires
      prixAdresseSupplementaire: trajet.prixAdresseSupplementaire,
      prixSiegeBebe: trajet.prixSiegeBebe,
      prixAnimalCompagnie: trajet.prixAnimalCompagnie,
      trajetId: trajetIdToUse, // ⚠ REDONDANCE: pour compatibilité
      // Ajouter les infos des villes
      villeDepart: trajet.villeDepart,
      villeArrivee: trajet.villeArrivee,
    };

    // Préparer les données du véhicule
    const vehicleData = {
      id: trajet.vehicule.id,
      marque: trajet.vehicule.marque,
      model: trajet.vehicule.model,
      transmission: trajet.vehicule.transmission,
      nombrePlace: trajet.vehicule.nombrePlace,
      petitBagage: trajet.vehicule.petitBagage,
      grandBagage: trajet.vehicule.grandBagage,
      statut: trajet.vehicule.statut,
      ordre: trajet.vehicule.ordre,
      image: trajet.vehicule.image,
      categorie: trajet.vehicule.categorie,
      climatisation: trajet.vehicule.climatisation,
    };

    // Encoder les données pour l'URL
    const queryParams = new URLSearchParams({
      vehicle: JSON.stringify(vehicleData),
      trip: JSON.stringify(tripInfo),
    });

    // Naviguer vers la page de finalisation
    router.push(`/inter_villes/reservation?${queryParams.toString()}`);
  };

  // Fonction pour obtenir le label des bagages
  const getBaggageLabel = (petitBagage: number, grandBagage: number) => {
    const total = petitBagage + grandBagage;

    if (petitBagage > 0 && grandBagage > 0) {
      return `${petitBagage} petit${petitBagage > 1 ? "s" : ""}, ${grandBagage} grand${grandBagage > 1 ? "s" : ""}`;
    } else if (petitBagage > 0) {
      return `${petitBagage} petit${petitBagage > 1 ? "s" : ""}`;
    } else if (grandBagage > 0) {
      return `${grandBagage} grand${grandBagage > 1 ? "s" : ""}`;
    }

    return `${total} bagage${total > 1 ? "s" : ""}`;
  };

  // Vérifier si nous avons des véhicules
  if (!vehiclesList || vehiclesList.length === 0) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-gray-600">
            Aucun véhicule disponible pour cette recherche.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Essayez de modifier vos critères de recherche ou choisissez une
            autre catégorie de véhicule.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF5E]">
      <div className="max-w-7xl mx-auto">
        {/* Titre de la section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez notre flotte de véhicules haut de gamme, sélectionnés pour
            votre confort et votre sécurité
          </p>
          {searchData && (
            <p className="text-sm text-gray-500 mt-2">
              {searchData.departure} → {searchData.arrival} •{" "}
              {vehiclesList.length} véhicule{vehiclesList.length > 1 ? "s" : ""}{" "}
              disponible{vehiclesList.length > 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Grille de véhicules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehiclesList.map((trajet) => (
            <div
              key={trajet.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image du véhicule */}
              <div className="relative h-48 bg-gray-200">
                <Image
                  src={
                    trajet.vehicule.image &&
                    trajet.vehicule.image.length > 0 &&
                    trajet.vehicule.image[0] !== ""
                      ? trajet.vehicule.image[0]
                      : "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop"
                  }
                  alt="{${trajet.vehicule.marque} ${trajet.vehicule.model}}"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    // Éviter une boucle infinie
                    if (
                      img.src !==
                      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop"
                    ) {
                      img.src =
                        "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop";
                    }
                  }}
                  width={100}
                  height={100}
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1 shadow-md">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold">4.8</span>
                </div>
                {/* Badge de catégorie */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
                  {trajet.vehicule.categorie}
                </div>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {trajet.vehicule.marque} {trajet.vehicule.model}
                </h3>

                {/* Caractéristiques principales */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {trajet.vehicule.nombrePlace} places
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {getBaggageLabel(
                        trajet.vehicule.petitBagage,
                        trajet.vehicule.grandBagage
                      )}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {trajet.vehicule.climatisation && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Climatisation
                    </span>
                  )}
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {trajet.vehicule.transmission}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    GPS
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    WiFi
                  </span>
                </div>

                {/* Prix supplémentaires */}
                {(trajet.prixSiegeBebe > 0 ||
                  trajet.prixAnimalCompagnie > 0 ||
                  trajet.prixAdresseSupplementaire > 0) && (
                  <div className="text-xs text-gray-500 mb-4 space-y-1 bg-gray-50 p-3 rounded-lg">
                    <div className="font-semibold text-gray-600 mb-1">
                      Options disponibles :
                    </div>
                    {trajet.prixSiegeBebe > 0 && (
                      <div className="flex justify-between">
                        <span>• Siège bébé</span>
                        <span className="font-medium text-gray-700">
                          +{formatPrice(trajet.prixSiegeBebe)}
                        </span>
                      </div>
                    )}
                    {trajet.prixAnimalCompagnie > 0 && (
                      <div className="flex justify-between">
                        <span>• Animal de compagnie</span>
                        <span className="font-medium text-gray-700">
                          +{formatPrice(trajet.prixAnimalCompagnie)}
                        </span>
                      </div>
                    )}
                    {trajet.prixAdresseSupplementaire > 0 && (
                      <div className="flex justify-between">
                        <span>• Adresse supplémentaire</span>
                        <span className="font-medium text-gray-700">
                          +{formatPrice(trajet.prixAdresseSupplementaire)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Prix et bouton */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-[#f24c74]">
                        {formatPrice(
                          searchData?.tripType === "round_trip"
                            ? trajet.prixAllerRetour
                            : trajet.prixAllerSimple
                        )}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 block">
                      {searchData?.tripType === "round_trip"
                        ? "Aller-retour"
                        : "Aller simple"}
                    </span>
                  </div>
                  <button
                    onClick={() => handleReservation(trajet)}
                    className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-all transform hover:scale-105 active:scale-95 shadow-md"
                  >
                    Réserver
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message informatif si peu de résultats */}
        {vehiclesList.length === 1 && (
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Un seul véhicule disponible pour votre recherche.
              <br />
              <span className="text-sm text-gray-500">
                Essayez une autre catégorie pour voir plus d&apos;options.
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
