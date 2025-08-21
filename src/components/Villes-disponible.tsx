"use client";

import React, { useEffect, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Import des styles Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Types
interface Ville {
  id: number;
  name: string;
  description: string;
  image: string[];
  isAeroport: boolean;
  statut: string;
  pays: string;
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
  villeDepart: Ville;
  villeArrivee: Ville;
  vehicule: Vehicule;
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

export default function VillesDisponible() {
  const router = useRouter();
  const [trajets, setTrajets] = useState<TrajetInterVille[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTrajets();
  }, []);

  const fetchTrajets = async () => {
    try {
      const response = await fetch("https://api.mysubito.net/v1/trajet-inter-ville");
      const result = await response.json();
      
      if (result.status === 200 && result.data?.list) {
        // Filtrer uniquement les trajets actifs et sans doublons
        const activeTrajects = result.data.list.filter((trajet: TrajetInterVille) => 
          trajet.statut === "ACTIVE"
        );
        
        // Créer une map pour éviter les doublons basés sur villeDepart-villeArrivee
        const uniqueTrajects = new Map();
        activeTrajects.forEach((trajet: TrajetInterVille) => {
          const key = `${trajet.villeDepart.name}-${trajet.villeArrivee.name}`;
          if (!uniqueTrajects.has(key)) {
            uniqueTrajects.set(key, trajet);
          }
        });
        
        setTrajets(Array.from(uniqueTrajects.values()));
      }
    } catch (err) {
      setError("Erreur lors du chargement des trajets");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Générer une note aléatoire entre 4.80 et 4.99
  const generateRating = () => {
    return (4.80 + Math.random() * 0.19).toFixed(2);
  };

  const handleVoirClick = (trajet: TrajetInterVille) => {
    // Préparer les données du trajet à transmettre
    const trajetData = {
      id: trajet.id,
      titre: `${trajet.villeDepart.name} - ${trajet.villeArrivee.name}`,
      prixAllerSimple: trajet.prixAllerSimple,
      prixAllerRetour: trajet.prixAllerRetour,
      villeDepart: trajet.villeDepart,
      villeArrivee: trajet.villeArrivee,
      image: trajet.villeArrivee.image?.[0] || trajet.villeDepart.image?.[0] || "/assets/images/header.jpg"
    };

    // Encoder les données pour l'URL
    const queryParams = new URLSearchParams({
      trajet: JSON.stringify(trajetData)
    });

    // Rediriger vers la page de détails
    router.push(`/inter_villes/detail_trajet_inter_villes?${queryParams.toString()}`);
  };

  if (loading) {
    return (
      <div className="relative w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] py-24">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto"></div>
          <p className="mt-4">Chargement des destinations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] py-24">
        <div className="text-center text-white">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (trajets.length === 0) {
    return (
      <div className="relative w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] py-24">
        <div className="text-center text-white">
          <p>Aucun trajet disponible pour le moment.</p>
        </div>
      </div>
    );
  }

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
            ville qui correspond à votre besoin et profitez d&apos;un service fiable,
            ponctuel et adapté à vos exigences.
          </p>
        </div>
      </div>
      
      {/* Section Swiper avec espace en bas */}
      <div className="relative mt-1 pb-20">
        {/* Conteneur principal */}
        <div className="relative">
          {/* Zone des cartes */}
          <div className="w-full mx-auto">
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
                reverseDirection: false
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
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 25,
                },
                1024: { 
                  slidesPerView: 5,
                  spaceBetween: 20,
                },
                1440: {
                  slidesPerView: 5,
                  spaceBetween: 30,
                }
              }}
            >
              {trajets.map((trajet) => (
                <SwiperSlide key={trajet.id}>
                  <div className="transition-all duration-300 bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl">
                    <div className="relative h-48 w-full">
                      <Image
                        src={trajet.villeArrivee.image[0] || trajet.villeDepart.image[0] || "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=600&fit=crop"}
                        alt= {`${trajet.villeDepart.name} - ${trajet.villeArrivee.name}`} 
                        fill
                        className="object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/assets/images/default-city.jpg";
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-sm px-3 py-1 rounded-full shadow font-semibold flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        {generateRating()}
                      </div>
                      <div className="absolute top-3 right-3">
                        <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="p-4 bg-white">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        {trajet.villeDepart.name.toUpperCase()} - {trajet.villeArrivee.name.toUpperCase()}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span className="text-base font-medium text-gray-700">
                          {new Intl.NumberFormat('fr-FR').format(trajet.prixAllerSimple)} XOF
                        </span>
                        <button 
                          onClick={() => handleVoirClick(trajet)}
                          className="bg-[#f24c74] text-white px-4 py-1.5 rounded-full text-sm shadow hover:bg-[#e73c66] transition flex items-center gap-1"
                        >
                          <span>Voir</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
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