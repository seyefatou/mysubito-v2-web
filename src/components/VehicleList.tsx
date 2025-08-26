import React from "react";
import { useRouter } from "next/navigation";
import { Users, Briefcase, Star } from "lucide-react";
import Image from "next/image";

interface VehicleListProps {
  categoryName?: string;
  searchData?: {
    departure: string;
    arrival: string;
    departureDate: Date | null;
    returnDate?: Date | null;
    tripType: "one_way" | "round_trip";
    tripDirection: "aeroport" | "inter_city";
    fromAirport: boolean;
  };
}

// Structure complète d'un véhicule
interface Vehicle {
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
  // Propriétés affichées dans la liste
  name: string;
  categoryId: string;
  capacity: number;
  luggage: number;
  features: string[];
  rating: number;
  price: string;
  basePrice: number; // Prix numérique pour les calculs
}

// Données complètes des véhicules
const vehicles: Vehicle[] = [
  {
    id: 1,
    marque: "Mercedes",
    model: "Classe E",
    transmission: "Automatique",
    nombrePlace: 4,
    petitBagage: 2,
    grandBagage: 3,
    statut: "ACTIVE",
    ordre: 1,
    image: ["/assets/images/mercedes-e.jpg"],
    categorie: "Standard",
    climatisation: true,
    // Propriétés pour l'affichage
    name: "Mercedes Classe E",
    categoryId: "sedan",
    capacity: 4,
    luggage: 3,
    features: ["Climatisation", "GPS", "Sièges cuir", "WiFi"],
    rating: 4.8,
    price: "À partir de 85€",
    basePrice: 25000,
  },
  {
    id: 2,
    marque: "BMW",
    model: "Série 5",
    transmission: "Automatique",
    nombrePlace: 4,
    petitBagage: 2,
    grandBagage: 3,
    statut: "ACTIVE",
    ordre: 2,
    image: ["/assets/images/bmw-5.jpg"],
    categorie: "Standard",
    climatisation: true,
    name: "BMW Série 5",
    categoryId: "sedan",
    capacity: 4,
    luggage: 3,
    features: ["Climatisation", "GPS", "Sièges cuir", "Système audio premium"],
    rating: 4.9,
    price: "À partir de 90€",
    basePrice: 27000,
  },
  {
    id: 3,
    marque: "Audi",
    model: "Q7",
    transmission: "Automatique",
    nombrePlace: 7,
    petitBagage: 3,
    grandBagage: 5,
    statut: "ACTIVE",
    ordre: 3,
    image: ["/assets/images/audi-q7.jpg"],
    categorie: "Monospace",
    climatisation: true,
    name: "Audi Q7",
    categoryId: "monospace",
    capacity: 7,
    luggage: 5,
    features: [
      "Climatisation 3 zones",
      "GPS",
      "Sièges cuir",
      "Toit panoramique",
    ],
    rating: 4.7,
    price: "À partir de 120€",
    basePrice: 35000,
  },
  {
    id: 4,
    marque: "Mercedes",
    model: "GLE",
    transmission: "Automatique",
    nombrePlace: 5,
    petitBagage: 2,
    grandBagage: 4,
    statut: "ACTIVE",
    ordre: 4,
    image: ["/assets/images/mercedes-gle.jpg"],
    categorie: "Monospace",
    climatisation: true,
    name: "Mercedes GLE",
    categoryId: "monospace",
    capacity: 5,
    luggage: 4,
    features: ["Climatisation", "GPS", "Sièges chauffants", "Caméra 360°"],
    rating: 4.8,
    price: "À partir de 115€",
    basePrice: 33000,
  },
  {
    id: 5,
    marque: "Mercedes",
    model: "Vito",
    transmission: "Manuelle",
    nombrePlace: 8,
    petitBagage: 4,
    grandBagage: 6,
    statut: "ACTIVE",
    ordre: 5,
    image: ["/assets/images/mercedes-vito.jpg"],
    categorie: "Minivan",
    climatisation: true,
    name: "Mercedes Vito",
    categoryId: "minivan",
    capacity: 8,
    luggage: 6,
    features: [
      "Climatisation",
      "GPS",
      "Espace bagages XL",
      "Portes coulissantes",
    ],
    rating: 4.6,
    price: "À partir de 95€",
    basePrice: 30000,
  },
  {
    id: 6,
    marque: "Mercedes",
    model: "Classe V",
    transmission: "Automatique",
    nombrePlace: 7,
    petitBagage: 5,
    grandBagage: 7,
    statut: "ACTIVE",
    ordre: 6,
    image: ["/assets/images/mercedes-v.jpg"],
    categorie: "Van",
    climatisation: true,
    name: "Mercedes Classe V",
    categoryId: "van",
    capacity: 7,
    luggage: 7,
    features: ["Climatisation", "GPS", "Sièges modulables", "Table pliante"],
    rating: 4.9,
    price: "À partir de 130€",
    basePrice: 40000,
  },
  {
    id: 7,
    marque: "Ford",
    model: "Transit",
    transmission: "Manuelle",
    nombrePlace: 3,
    petitBagage: 0,
    grandBagage: 15,
    statut: "ACTIVE",
    ordre: 7,
    image: ["/assets/images/ford-transit.jpg"],
    categorie: "Utilitaire",
    climatisation: true,
    name: "Ford Transit",
    categoryId: "utility",
    capacity: 3,
    luggage: 15,
    features: [
      "Volume de chargement XXL",
      "GPS",
      "Hayon électrique",
      "Climatisation",
    ],
    rating: 4.4,
    price: "À partir de 75€",
    basePrice: 20000,
  },
  {
    id: 8,
    marque: "Mercedes",
    model: "Sprinter",
    transmission: "Manuelle",
    nombrePlace: 3,
    petitBagage: 0,
    grandBagage: 20,
    statut: "ACTIVE",
    ordre: 8,
    image: ["/assets/images/mercedes-sprinter.jpg"],
    categorie: "Utilitaire",
    climatisation: true,
    name: "Mercedes Sprinter",
    categoryId: "utility",
    capacity: 3,
    luggage: 20,
    features: [
      "Grande capacité",
      "GPS",
      "Climatisation",
      "Facilité de chargement",
    ],
    rating: 4.5,
    price: "À partir de 85€",
    basePrice: 22000,
  },
];

export default function VehicleList({
  categoryName,
  searchData,
}: VehicleListProps) {
  const router = useRouter();

  // Fonction pour gérer le pluriel des catégories
  const getPluralCategory = (category: string) => {
    const pluralMap: { [key: string]: string } = {
      Standard: "Standards",
      Monospace: "Monospace",
      Van: "Vans",
      Minibus: "Minibus",
    };

    return pluralMap[category] || `${category}s`;
  };

  const title = categoryName
    ? `Nos ${getPluralCategory(categoryName)} disponibles`
    : "Nos Véhicules disponibles";

  const filteredVehicles = categoryName
    ? vehicles.filter(
        (v) => v.categorie === categoryName && v.statut === "ACTIVE"
      )
    : vehicles.filter((v) => v.statut === "ACTIVE");

  // Fonction pour gérer la réservation
  const handleReservation = (vehicle: Vehicle) => {
    // Préparer les données du trajet
    const tripInfo = {
      type: searchData?.tripType || "one_way",
      departure: searchData?.departure || "",
      arrival: searchData?.arrival || "",
      departureDate: searchData?.departureDate?.toISOString() || "",
      returnDate: searchData?.returnDate?.toISOString() || "",
      basePrice:
        vehicle.basePrice * (searchData?.tripType === "round_trip" ? 2 : 1),
      fromAirport: searchData?.fromAirport || false, // Ajout de la propriété fromAirport
    };

    // Préparer les données du véhicule
    const vehicleData = {
      id: vehicle.id,
      marque: vehicle.marque,
      model: vehicle.model,
      transmission: vehicle.transmission,
      nombrePlace: vehicle.nombrePlace,
      petitBagage: vehicle.petitBagage,
      grandBagage: vehicle.grandBagage,
      statut: vehicle.statut,
      ordre: vehicle.ordre,
      image: vehicle.image,
      categorie: vehicle.categorie,
      climatisation: vehicle.climatisation,
    };

    // Encoder les données pour l'URL
    const queryParams = new URLSearchParams({
      vehicle: JSON.stringify(vehicleData),
      trip: JSON.stringify(tripInfo),
    });

    // Naviguer vers la page de finalisation
    router.push(`/inter_villes/reservation?${queryParams.toString()}`);
  };

  if (categoryName && filteredVehicles.length === 0) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-gray-600">
            Aucun véhicule disponible dans cette catégorie pour le moment.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="vehicules-section"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF5E]"
    >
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
        </div>

        {/* Grille de véhicules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image du véhicule */}
              <div className="relative h-48 bg-gray-200">
                <Image
                  src={vehicle.image[0]}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/images/vehicle-placeholder.jpg";
                  }}
                  width={100}
                  height={100}
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold">
                    {vehicle.rating}
                  </span>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {vehicle.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {vehicle.categorie}
                </p>

                {/* Caractéristiques */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {vehicle.capacity} places
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {vehicle.luggage} bagages
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.features.slice(0, 3).map((feature, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                  {vehicle.features.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{vehicle.features.length - 3}
                    </span>
                  )}
                </div>

                {/* Prix et bouton */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-lg font-bold text-[#f24c74]">
                    {vehicle.price}
                  </span>
                  <button
                    onClick={() => handleReservation(vehicle)}
                    className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Réserver
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
