"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

// Import des styles Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
  titre: string;
  prixAllerSimple: number;
  prixAllerRetour: number;
  vehicule: {
    marque: string;
    model: string;
    nombrePlace: number;
    climatisation: boolean;
  };
  villeDepart: Ville;
  villeArrivee: Ville;
}

// Icône avion
const AirplaneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 flex-shrink-0 text-white"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3z" />
  </svg>
);

export default function VillesDispo() {
  const router = useRouter();
  const [trajets, setTrajets] = useState<TrajetTransformed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState(0);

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

  const fetchTrajets = async () => {
    try {
      setLoading(true);
      setError(null);

      // Utilisation du proxy Next.js pour éviter les problèmes CORS
      console.log("🚀 Appel API via proxy Next.js...");

      const response = await fetch(
        "https://api.mysubito.net/v1/trajet-aeroport",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("📡 Status de la réponse:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Erreur de réponse:", errorText);
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const result = await response.json();
      console.log("✅ Données reçues:", result);

      if (result.status === 200 && result.data && result.data.list) {
        // Transformer les données de l'API au format attendu par le composant
        const transformedData: TrajetTransformed[] = result.data.list.map(
          (trajet: TrajetAPI) => {
            return {
              id: trajet.id,
              image: trajet.villeDepart.image?.[0] || "",
              titre: `${trajet.villeDepart.name} - ${trajet.villeArrivee.name}`,
              prixAllerSimple: trajet.prixAllerSimple,
              prixAllerRetour: trajet.prixAllerRetour,
              vehicule: {
                marque: trajet.vehicule.marque,
                model: trajet.vehicule.model,
                nombrePlace: trajet.vehicule.nombrePlace,
                climatisation: trajet.vehicule.climatisation,
              },
              villeDepart: trajet.villeDepart,
              villeArrivee: trajet.villeArrivee,
            };
          }
        );

        setTrajets(transformedData);
        console.log(`✅ ${transformedData.length} trajets chargés`);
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
    // Encoder les données du trajet pour l'URL - INCLURE L'ID
    const trajetData = {
      id: trajet.id, // ⚠️ AJOUT IMPORTANT: Transmission de l'ID
      titre: trajet.titre,
      prixAllerSimple: trajet.prixAllerSimple,
      prixAllerRetour: trajet.prixAllerRetour,
      villeDepart: trajet.villeDepart,
      villeArrivee: trajet.villeArrivee,
      image: trajet.image,
    };

    const queryParams = new URLSearchParams({
      trajet: JSON.stringify(trajetData),
    });

    // Naviguer vers la page de détail du trajet
    router.push(`/transfert-aeroport/trajet-detail?${queryParams.toString()}`);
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
    <div className="transition-all duration-300 bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl">
      <div className="relative h-48 w-full">
        {trajet.image ? (
          <Image
            src={trajet.image}
            alt={trajet.titre}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>
      <div className="p-4 bg-white">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          {trajet.titre}
        </h3>
        <div className="flex items-center justify-between">
          <div className="text-sm">
            <span className="text-gray-500">À partir de</span>
            <p className="font-bold text-[#f24c74]">
              {trajet.prixAllerSimple.toLocaleString("fr-FR")} FCFA
            </p>
          </div>
          <button
            onClick={() => handleViewTrajet(trajet)}
            className="bg-[#f24c74] text-white px-4 py-1.5 rounded-full text-sm shadow hover:bg-[#e73c66] transition flex items-center gap-1"
          >
            <span>Voir</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
        {/* Info véhicule */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>
            {trajet.vehicule.marque} {trajet.vehicule.model}
          </span>
          <span className="flex items-center gap-1">
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            {trajet.vehicule.nombrePlace} places
          </span>
          {trajet.vehicule.climatisation && (
            <span className="text-blue-500">❄️ Clim</span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative w-full bg-gradient-to-r from-[#f24c74] to-[#f67773]">
      <style jsx global>{`
        .villes-swiper {
          padding: 0 60px;
        }

        .villes-swiper .swiper-wrapper {
          transition-timing-function: linear;
        }

        .villes-swiper .swiper-slide {
          transition: all 0.3s ease;
          opacity: 0.6;
          transform: scale(0.85);
        }

        .villes-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
        }

        .villes-swiper .swiper-slide-prev,
        .villes-swiper .swiper-slide-next {
          opacity: 0.8;
          transform: scale(0.9);
        }

        .villes-swiper .swiper-button-prev,
        .villes-swiper .swiper-button-next {
          color: #f24c74;
          background: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .villes-swiper .swiper-button-prev:after,
        .villes-swiper .swiper-button-next:after {
          font-size: 20px;
          font-weight: bold;
        }

        .villes-swiper .swiper-button-prev {
          left: 0;
        }

        .villes-swiper .swiper-button-next {
          right: 0;
        }

        @media (max-width: 768px) {
          .villes-swiper {
            padding: 0 40px;
          }

          .villes-swiper .swiper-button-prev,
          .villes-swiper .swiper-button-next {
            width: 40px;
            height: 40px;
          }

          .villes-swiper .swiper-button-prev:after,
          .villes-swiper .swiper-button-next:after {
            font-size: 16px;
          }
        }
      `}</style>

      {/* Contenu */}
      <div className="relative z-9 px-6 py-24 text-center text-white md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 flex items-center justify-center gap-x-3 md:gap-x-4">
            <AirplaneIcon />
            <h2 className="text-2xl font-bold md:text-4xl">
              Villes disponibles pour vos transferts
            </h2>
          </div>
          <p className="mx-auto max-w-2xl text-base md:text-lg">
            Nous vous proposons des transferts confortables et sécurisés vers
            plusieurs villes. Que ce soit pour un déplacement professionnel, un
            voyage touristique ou un transfert aéroportuaire, choisissez la
            ville qui correspond à votre besoin et profitez d&apos;un service
            fiable, ponctuel et adapté à vos exigences.
          </p>
        </div>
      </div>

      {/* Section Cartes avec espace en bas */}
      <div className="relative mt-1 pb-20">
        {/* Conteneur principal */}
        <div className="relative">
          {/* Zone des cartes */}
          <div className="w-full mx-auto">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="text-white text-xl">
                  Chargement des trajets...
                </div>
              </div>
            ) : error ? (
              <div className="flex flex-col justify-center items-center h-64 gap-4">
                <div className="text-white text-xl">Erreur: {error}</div>
                <button
                  onClick={handleRefresh}
                  className="bg-white text-[#f24c74] px-6 py-2 rounded-full hover:bg-gray-100 transition"
                >
                  Réessayer
                </button>
              </div>
            ) : trajets.length === 0 ? (
              <div className="flex justify-center items-center h-64">
                <div className="text-white text-xl">
                  Aucun trajet disponible
                </div>
              </div>
            ) : !shouldUseCarousel ? (
              // Affichage statique centré si moins de cartes que le maximum
              <div className="flex justify-center items-center px-6">
                <div
                  className={`grid gap-4 md:gap-6 ${
                    trajets.length === 1
                      ? "grid-cols-1 max-w-sm"
                      : trajets.length === 2
                        ? "grid-cols-1 sm:grid-cols-2 max-w-2xl"
                        : trajets.length === 3
                          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl"
                          : trajets.length === 4
                            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl"
                            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 max-w-7xl"
                  }`}
                >
                  {trajets.map((trajet) => (
                    <TrajetCard key={trajet.id} trajet={trajet} />
                  ))}
                </div>
              </div>
            ) : (
              // Carousel Swiper si plus de cartes que le maximum
              <Swiper
                className="villes-swiper"
                modules={[Autoplay, Pagination, Navigation]}
                centeredSlides={true}
                loop={true}
                watchSlidesProgress={true}
                simulateTouch={true}
                grabCursor={true}
                allowSlideNext={true}
                allowSlidePrev={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                  stopOnLastSlide: false,
                  reverseDirection: false,
                }}
                navigation={true}
                spaceBetween={30}
                slidesPerView={3}
                speed={800}
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                  },
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 25,
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                  },
                  1440: {
                    slidesPerView: 5,
                    spaceBetween: 30,
                  },
                }}
              >
                {trajets.map((trajet) => (
                  <SwiperSlide key={trajet.id}>
                    <TrajetCard trajet={trajet} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>
      </div>

      {/* Vague en bas */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[40px] w-full md:h-[60px]"
        >
          <path
            d="M0,40 L200,40 C260,40 280,50 300,70 C320,90 330,100 350,100 L1090,100 C1110,100 1120,90 1140,70 C1160,50 1180,40 1240,40 L1440,40 L1440,120 L0,120 Z"
            fill="#000000FF"
          ></path>
        </svg>
      </div>
    </div>
  );
}
