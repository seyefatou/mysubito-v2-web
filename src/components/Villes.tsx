"use client";

import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { Icon } from "@iconify/react";

// Import des styles Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";

// Types pour l'API
interface Ville {
  id: number;
  name: string;
  description: string;
  image: string[];
  isAeroport: boolean;
  statut: string;
  pays: string;
  createdAt: string;
  updatedAt: string;
}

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

interface TrajetAPI {
  id: number;
  titre: string;
  image: string;
  type: string | null;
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
  villeArrivee: Ville;
  villeDepart: Ville;
  vehicule: Vehicule;
}

interface TrajetTransformed {
  id: number;
  image: string;
  type: string | null;
  titre: string;
  prixAllerSimple: number;
  prixAllerRetour: number;
  prixAdresseSupplementaire: number;
  prixSiegeBebe: number;
  prixAnimalCompagnie: number;
  vehicule: Vehicule;
  villeDepart: Ville;
  villeArrivee: Ville;
}

export default function Villes() {
  // const router = useRouter();
  const [trajets, setTrajets] = useState<TrajetTransformed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState(0);
  const router = useRouter();

  useEffect(() => {
    fetchTrajets();

    // Gérer la largeur de la fenêtre
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Définir la largeur initiale
    handleResize();

    // Ajouter l'écouteur d'événements
    window.addEventListener("resize", handleResize);

    // Nettoyer
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Recharger les trajets quand le pays change dans localStorage
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "selectedCountry") {
        fetchTrajets();
      }
    };

    const handleCountryChange = () => {
      fetchTrajets();
    };

    // Écouter les changements de localStorage
    window.addEventListener("storage", handleStorageChange);

    // Écouter l'événement personnalisé countryChanged
    window.addEventListener("countryChanged", handleCountryChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("countryChanged", handleCountryChange);
    };
  }, []);

  const fetchTrajets = async () => {
    try {
      setLoading(true);
      setError(null);

      // Récupérer le pays depuis localStorage
      const selectedCountry = localStorage.getItem("selectedCountry");
      let paysParam = "?pays=Sénégal"; // Pays par défaut

      if (selectedCountry && selectedCountry !== "denied") {
        try {
          // Vérifier si c'est du JSON valide
          if (selectedCountry.startsWith("{")) {
            const countryData = JSON.parse(selectedCountry);
            if (countryData.name) {
              paysParam = `?pays=${encodeURIComponent(countryData.name)}`;
            }
          } else if (selectedCountry.trim().length > 0) {
            // Si c'est une chaîne simple
            paysParam = `?pays=${encodeURIComponent(selectedCountry.trim())}`;
          }
        } catch (error) {
          console.error("Erreur lors du parsing du pays:", error);
          // Garder le pays par défaut en cas d'erreur
        }
      }

      const response = await fetch(
        `https://api.mysubito.net/v1/trajets/with-vehicules${paysParam}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Erreur de réponse:", errorText);
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const result = await response.json();

      if (result.status === 200 && result.data && result.data.trajets) {
        // Transformer les données de l'API au format attendu par le composant
        const transformedData: TrajetTransformed[] = result.data.trajets.map(
          (trajet: TrajetAPI) => {
            return {
              id: trajet.id,
              type: trajet.type,
              image:
                trajet.villeDepart.image?.[0] ||
                trajet.villeArrivee.image?.[0] ||
                "",
              titre: `${trajet.villeDepart.name} - ${trajet.villeArrivee.name}`,
              prixAllerSimple: trajet.prixAllerSimple,
              prixAllerRetour: trajet.prixAllerRetour,
              vehicule: {
                marque: trajet.vehicule.marque,
                model: trajet.vehicule.model,
                nombrePlace: trajet.vehicule.nombrePlace,
                climatisation: trajet.vehicule.climatisation,
                categorie: trajet.vehicule.categorie,
              },
              villeDepart: trajet.villeDepart,
              villeArrivee: trajet.villeArrivee,
            };
          }
        );

        setTrajets(transformedData);
      } else {
        throw new Error("Format de réponse invalide");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Une erreur est survenue";
      console.error("❌ Erreur lors de la récupération des trajets:", err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour recharger les trajets
  const handleRefresh = () => {
    fetchTrajets();
  };

  // Fonction pour naviguer vers la page de détail
  const handleViewTrajet = (trajet: TrajetTransformed) => {
    const trajetIdToUse = trajet.id;
    if (trajet.type === "aeroport") {
      const tripInfo = {
        id: trajetIdToUse,
        type: "one_way",
        departure: trajet.villeDepart.name || "",
        arrival: trajet.villeArrivee.name || "",
        departureDate: new Date(
          new Date().getTime() + 6 * 60 * 60 * 1000
        ).toISOString(),
        returnDate: "",
        basePrice: trajet.prixAllerSimple,
        roundTripPrice: trajet.prixAllerRetour,
        fromAirport: trajet.villeDepart.isAeroport,
        prixAdresseSupplementaire: trajet.prixAdresseSupplementaire,
        prixSiegeBebe: trajet.prixSiegeBebe,
        prixAnimalCompagnie: trajet.prixAnimalCompagnie,
        trajetId: trajetIdToUse,
        villeDepart: trajet.villeDepart,
        villeArrivee: trajet.villeArrivee,
      };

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

      const queryParams = new URLSearchParams({
        vehicle: JSON.stringify(vehicleData),
        trip: JSON.stringify(tripInfo),
      });

      router.push(`/transfert-aeroport/reservation?${queryParams.toString()}`);
    } else {
      // Préparer les données du trajet
      const tripInfo = {
        id: trajetIdToUse, // ⚠ IMPORTANT: Inclure l'ID du trajet
        type: "one_way",
        departure: trajet.villeDepart.name || "",
        arrival: trajet.villeArrivee.name || "",
        departureDate: new Date(
          new Date().getTime() + 6 * 60 * 60 * 1000
        ).toISOString(),
        returnDate: "",
        basePrice: trajet.prixAllerSimple, // TOUJOURS le prix aller simple
        roundTripPrice: trajet.prixAllerRetour, // Prix aller-retour spécifique
        fromAirport: trajet.villeDepart.isAeroport,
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
    }
  };

  // Déterminer le nombre maximum de cartes à afficher selon la largeur de l'écran
  const getMaxCardsVisible = () => {
    if (windowWidth < 640) return 1;
    if (windowWidth < 768) return 2;
    if (windowWidth < 1024) return 3;
    if (windowWidth < 1440) return 4;
    return 5;
  };

  const maxCardsVisible = getMaxCardsVisible();
  const shouldUseCarousel = trajets.length > maxCardsVisible;

  // Composant pour une carte de trajet
  const TrajetCard = ({ trajet }: { trajet: TrajetTransformed }) => (
    <div
      className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-102 hover:shadow-xl border border-gray-200/50 w-full max-w-[280px] sm:max-w-[300px] md:max-w-[320px]"
      onClick={() => handleViewTrajet(trajet)}
    >
      {/* Image de fond */}
      <div className="relative h-32 sm:h-36 md:h-40 w-full overflow-hidden">
        {trajet.image ? (
          <Image
            src={trajet.image}
            alt={trajet.titre}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
            <Icon
              icon="mdi:map-marker"
              className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400"
            />
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Badge prix */}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm">
          <span className="text-xs font-bold text-[#f24c74]">
            {trajet.prixAllerSimple.toLocaleString("fr-FR")} FCFA
          </span>
        </div>

        {/* Badge véhicule */}
        <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1">
          <div className="flex items-center gap-1">
            <Icon icon="mdi:car" className="w-3 h-3 text-white" />
            <span className="text-xs text-white font-medium">
              {trajet.vehicule.categorie}
            </span>
          </div>
        </div>
      </div>

      {/* Contenu de la carte */}
      <div className="p-3 sm:p-4">
        {/* Titre */}
        <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2 line-clamp-2 leading-tight truncate">
          {trajet.titre}
        </h3>

        {/* Informations rapides */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Icon icon="mdi:account-group" className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-600">
              {trajet.vehicule.nombrePlace} places
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Icon icon="mdi:car-door" className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-600">
              {trajet.vehicule.model}
            </span>
          </div>
        </div>

        {/* Services inclus */}
        <div className="flex flex-wrap items-center gap-1 mb-3">
          {trajet.vehicule.climatisation && (
            <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-md">
              <Icon icon="mdi:snowflake" className="w-3 h-3 text-blue-500" />
              <span className="text-xs text-blue-600 font-medium">
                Climatisé
              </span>
            </div>
          )}
          <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-md">
            <Icon icon="mdi:shield-check" className="w-3 h-3 text-green-500" />
            <span className="text-xs text-green-600 font-medium">Sécurisé</span>
          </div>
        </div>

        {/* Prix et bouton */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div>
            <span className="text-xs text-gray-500">Prix aller simple</span>
            <p className="text-base sm:text-lg font-bold text-[#f24c74]">
              {trajet.prixAllerSimple.toLocaleString("fr-FR")} FCFA
            </p>
          </div>
          <button
            onClick={() => handleViewTrajet(trajet)}
            className="bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white px-3 py-2 rounded-lg font-medium shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-105 flex items-center gap-1 text-xs cursor-pointer"
          >
            <span>Réserver</span>
            <Icon icon="mdi:arrow-right" className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative mt-30 w-full z-9  bg-gradient-to-br from-[#f24c74] via-[#f67773] to-[#f24c74] min-h-">
      {/* Contenu principal */}
      <div className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 md:py-20 text-center text-white">
        <div className=" mx-auto">
          {/* En-tête */}
          <div className="mb-8 sm:mb-12 md:mb-16">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2 sm:p-3">
                <Icon
                  icon="mdi:airplane"
                  className="w-6 h-6 sm:w-7 sm:h-7 text-white"
                />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                Destinations Populaires
              </h2>
            </div>
            <p className="mx-auto max-w-2xl sm:max-w-3xl text-sm sm:text-base md:text-lg opacity-90 leading-relaxed px-4">
              Découvrez nos trajets les plus populaires vers les villes
              principales. Des transferts confortables et sécurisés pour tous
              vos déplacements.
            </p>
          </div>

          {/* Section des cartes */}
          <div className="relative">
            {loading ? (
              <div className="flex justify-center items-center h-64 sm:h-80 md:h-96">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
                  <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 border-b-2 border-white mx-auto mb-3 sm:mb-4"></div>
                  <p className="text-white text-sm sm:text-base md:text-lg">
                    Chargement des destinations...
                  </p>
                </div>
              </div>
            ) : error ? (
              <div className="flex flex-col justify-center items-center h-64 sm:h-80 md:h-96 gap-4 sm:gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
                  <Icon
                    icon="mdi:alert-circle"
                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white mx-auto mb-3 sm:mb-4"
                  />
                  <p className="text-white text-sm sm:text-base md:text-lg mb-3 sm:mb-4">
                    Erreur: {error}
                  </p>
                  <button
                    onClick={handleRefresh}
                    className="bg-white text-[#f24c74] px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 text-sm sm:text-base"
                  >
                    Réessayer
                  </button>
                </div>
              </div>
            ) : trajets.length === 0 ? (
              <div className="flex justify-center items-center h-64 sm:h-80 md:h-96">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
                  <Icon
                    icon="mdi:map-marker-off"
                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white mx-auto mb-3 sm:mb-4"
                  />
                  <p className="text-white text-sm sm:text-base md:text-lg">
                    Aucune destination disponible
                  </p>
                </div>
              </div>
            ) : !shouldUseCarousel ? (
              // Affichage statique centré
              <div className="flex justify-center items-center px-2 sm:px-4 md:px-6">
                <div
                  className={`grid gap-4 sm:gap-6 md:gap-8 ${
                    trajets.length === 1
                      ? "grid-cols-1 max-w-sm sm:max-w-md"
                      : trajets.length === 2
                        ? "grid-cols-1 sm:grid-cols-2 max-w-4xl lg:max-w-5xl xl:max-w-6xl"
                        : trajets.length === 3
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl xl:max-w-6xl"
                          : trajets.length === 4
                            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl xl:max-w-7xl"
                            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 max-w-7xl"
                  }`}
                >
                  {trajets.map((trajet) => (
                    <TrajetCard key={trajet.id} trajet={trajet} />
                  ))}
                </div>
              </div>
            ) : (
              // Carousel Swiper
              <div className="relative">
                <Swiper
                  modules={[Autoplay, Pagination, Navigation]}
                  loop={false}
                  autoplay={false}
                  navigation={{
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                  }}
                  pagination={{
                    clickable: true,
                    el: ".swiper-pagination",
                    dynamicBullets: true,
                  }}
                  spaceBetween={16}
                  slidesPerView={1}
                  speed={400}
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                      spaceBetween: 16,
                    },
                    480: {
                      slidesPerView: 1,
                      spaceBetween: 20,
                    },
                    640: {
                      slidesPerView: 2,
                      spaceBetween: 24,
                    },
                    768: {
                      slidesPerView: 2,
                      spaceBetween: 28,
                    },
                    1024: {
                      slidesPerView: 3,
                      spaceBetween: 32,
                    },
                    1280: {
                      slidesPerView: 3,
                      spaceBetween: 36,
                    },
                    1440: {
                      slidesPerView: 4,
                      spaceBetween: 40,
                    },
                    1600: {
                      slidesPerView: 4,
                      spaceBetween: 44,
                    },
                  }}
                  className="villes-swiper"
                >
                  {trajets.map((trajet) => (
                    <SwiperSlide key={trajet.id}>
                      <TrajetCard trajet={trajet} />
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Navigation personnalisée */}
                <div className="swiper-button-prev !w-12 !h-12 !bg-white/20 !backdrop-blur-sm !rounded-full !text-white !border-2 !border-white/30 hover:!bg-white/30 transition-all duration-300" />
                <div className="swiper-button-next !w-12 !h-12 !bg-white/20 !backdrop-blur-sm !rounded-full !text-white !border-2 !border-white/30 hover:!bg-white/30 transition-all duration-300" />

                {/* Pagination personnalisée */}
                <div className="swiper-pagination !bottom-4" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Styles personnalisés pour Swiper */}
      <style jsx global>{`
        .villes-swiper {
          padding: 0 30px 40px 30px;
        }

        .villes-swiper .swiper-slide {
          transition: all 0.3s ease;
          opacity: 1;
          transform: scale(1);
          display: flex;
          justify-content: center;
        }

        .villes-swiper .swiper-button-prev,
        .villes-swiper .swiper-button-next {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .villes-swiper .swiper-button-prev:after,
        .villes-swiper .swiper-button-next:after {
          font-size: 14px;
          font-weight: bold;
          color: white;
        }

        .villes-swiper .swiper-button-prev:hover,
        .villes-swiper .swiper-button-next:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .villes-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.4;
          width: 8px;
          height: 8px;
          margin: 0 3px;
        }

        .villes-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
          transform: scale(1.3);
        }

        .villes-swiper .swiper-pagination {
          bottom: 10px;
        }

        @media (min-width: 640px) {
          .villes-swiper {
            padding: 0 40px 50px 40px;
          }

          .villes-swiper .swiper-button-prev,
          .villes-swiper .swiper-button-next {
            width: 45px;
            height: 45px;
          }

          .villes-swiper .swiper-button-prev:after,
          .villes-swiper .swiper-button-next:after {
            font-size: 16px;
          }

          .villes-swiper .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            margin: 0 4px;
          }

          .villes-swiper .swiper-pagination {
            bottom: 15px;
          }
        }

        @media (min-width: 1024px) {
          .villes-swiper {
            padding: 0 50px 60px 50px;
          }

          .villes-swiper .swiper-button-prev,
          .villes-swiper .swiper-button-next {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </div>
  );
}
