"use client";

import { Icon } from "@iconify/react/dist/iconify.js";
// import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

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
  villeArrivee: Ville;
  villeDepart: Ville;
  vehicule: {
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
  };
}

interface TrajetsApiResponse {
  message: string;
  status: number;
  data: {
    list: TrajetInterVille[];
    active: number;
    total: number;
    page: number;
    pageSize: number;
  };
}

// Images par défaut pour les villes
const defaultImages = [
  "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1539650116574-75c0c6d73c2e?w=400&h=300&fit=crop",
];

export default function Villes() {
  const router = useRouter();
  const [trajets, setTrajets] = useState<TrajetInterVille[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [windowWidth, setWindowWidth] = useState(0);

  // Fonction pour rediriger vers la page de recherche avec les paramètres du trajet
  const handleReserver = (trajet: TrajetInterVille) => {
    // Créer les paramètres de recherche pour la page de transfert aéroport
    const searchParams = new URLSearchParams();

    // Ajouter les IDs des villes
    searchParams.append("villeDepartId", trajet.villeDepart.id.toString());
    searchParams.append("villeArriveeId", trajet.villeArrivee.id.toString());

    // Ajouter une date par défaut (aujourd'hui + 1 jour)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(12, 0, 0, 0); // 12:00 par défaut

    searchParams.append("departureDate", tomorrow.toISOString());

    // Ajouter la catégorie de véhicule par défaut (berline)
    searchParams.append("vehicleCategory", "sedan");

    // Ajouter le paramètre pays depuis localStorage
    const selectedCountry = localStorage.getItem("selectedCountry");
    if (selectedCountry && selectedCountry !== "denied") {
      try {
        if (selectedCountry.startsWith("{")) {
          const countryData = JSON.parse(selectedCountry);
          if (countryData.name) {
            searchParams.append("pays", countryData.name);
            console.log(
              "🌍 Pays ajouté aux paramètres de redirection:",
              countryData.name
            );
          }
        }
      } catch (error) {
        console.error("Erreur lors du parsing du pays:", error);
      }
    }

    // Rediriger vers la page de recherche avec les paramètres
    router.push(`/transfert-aeroport?${searchParams.toString()}`);
  };

  // Charger les trajets inter-villes depuis l'API
  useEffect(() => {
    const fetchTrajets = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Récupérer le pays depuis localStorage
        const selectedCountry = localStorage.getItem("selectedCountry");
        let paysParam = "";

        if (selectedCountry && selectedCountry !== "denied") {
          try {
            // Vérifier si c'est du JSON valide
            if (selectedCountry.startsWith("{")) {
              const countryData = JSON.parse(selectedCountry);
              if (countryData.name) {
                paysParam = `&pays=${encodeURIComponent(countryData.name)}`;
                console.log(
                  "🌍 Pays récupéré du localStorage pour Villes:",
                  countryData.name
                );
              }
            }
          } catch (error) {
            console.error("Erreur lors du parsing du pays:", error);
          }
        }

        // Utiliser le pays par défaut si aucun pays n'est sélectionné
        if (!paysParam) {
          paysParam = "&pays=Sénégal";
          console.log(
            "🔄 Aucun pays sélectionné, utilisation du défaut: Sénégal"
          );
        }

        const response = await axios.get<TrajetsApiResponse>(
          `https://api.mysubito.net/v1/trajet-inter-ville?page=1&pageSize=10${paysParam}`
        );

        if (response.data.status === 200) {
          // Filtrer seulement les trajets actifs
          const trajetsActifs = response.data.data.list.filter(
            (trajet) => trajet.statut === "ACTIVE"
          );
          setTrajets(trajetsActifs);
          setCurrentIndex(0);
          console.log(
            `✅ ${trajetsActifs.length} trajets chargés pour le pays`
          );
        } else {
          setError("Erreur lors du chargement des trajets");
        }
      } catch (err) {
        console.error("Erreur lors du chargement des trajets:", err);
        setError("Impossible de charger les trajets");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrajets();
  }, []);

  // Recharger les trajets quand le pays change dans localStorage
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "selectedCountry") {
        console.log(
          "🌍 Pays changé dans localStorage, rechargement des trajets..."
        );
        // Recharger les trajets avec le nouveau pays
        const fetchTrajets = async () => {
          try {
            setIsLoading(true);
            setError(null);

            const selectedCountry = localStorage.getItem("selectedCountry");
            let paysParam = "";

            if (selectedCountry && selectedCountry !== "denied") {
              try {
                if (selectedCountry.startsWith("{")) {
                  const countryData = JSON.parse(selectedCountry);
                  if (countryData.name) {
                    paysParam = `&pays=${encodeURIComponent(countryData.name)}`;
                  }
                }
              } catch (error) {
                console.error("Erreur lors du parsing du pays:", error);
              }
            }

            if (!paysParam) {
              paysParam = "&pays=Sénégal";
            }

            const response = await axios.get<TrajetsApiResponse>(
              `https://api.mysubito.net/v1/trajet-inter-ville?page=1&pageSize=10${paysParam}`
            );

            if (response.data.status === 200) {
              const trajetsActifs = response.data.data.list.filter(
                (trajet) => trajet.statut === "ACTIVE"
              );
              setTrajets(trajetsActifs);
              setCurrentIndex(0);
            }
          } catch (err) {
            console.error("Erreur lors du rechargement des trajets:", err);
            setError("Impossible de recharger les trajets");
          } finally {
            setIsLoading(false);
          }
        };

        fetchTrajets();
      }
    };

    const handleCountryChange = () => {
      console.log(
        "🌍 Événement countryChanged détecté, rechargement des trajets..."
      );
      // Même logique que handleStorageChange
      const fetchTrajets = async () => {
        try {
          setIsLoading(true);
          setError(null);

          const selectedCountry = localStorage.getItem("selectedCountry");
          let paysParam = "";

          if (selectedCountry && selectedCountry !== "denied") {
            try {
              if (selectedCountry.startsWith("{")) {
                const countryData = JSON.parse(selectedCountry);
                if (countryData.name) {
                  paysParam = `&pays=${encodeURIComponent(countryData.name)}`;
                }
              }
            } catch (error) {
              console.error("Erreur lors du parsing du pays:", error);
            }
          }

          if (!paysParam) {
            paysParam = "&pays=Sénégal";
          }

          const response = await axios.get<TrajetsApiResponse>(
            `https://api.mysubito.net/v1/trajet-inter-ville?page=1&pageSize=10${paysParam}`
          );

          if (response.data.status === 200) {
            const trajetsActifs = response.data.data.list.filter(
              (trajet) => trajet.statut === "ACTIVE"
            );
            setTrajets(trajetsActifs);
            setCurrentIndex(0);
          }
        } catch (err) {
          console.error("Erreur lors du rechargement des trajets:", err);
          setError("Impossible de recharger les trajets");
        } finally {
          setIsLoading(false);
        }
      };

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

  // Gérer le redimensionnement de la fenêtre
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Initialiser la largeur
    setWindowWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || trajets.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trajets.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, trajets.length]);

  const nextSlide = () => {
    if (trajets.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % trajets.length);
  };

  const prevSlide = () => {
    if (trajets.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + trajets.length) % trajets.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const getVisibleSlides = () => {
    if (trajets.length === 0) return [];

    const slides = [];
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + trajets.length) % trajets.length;
      slides.push({
        trajet: trajets[index],
        position: i,
        index: index,
        uniqueKey: `${trajets[index].id}-${i}-${index}-${currentIndex}`,
      });
    }
    return slides;
  };

  const getSlideStyle = (position: number) => {
    // Responsive spacing based on screen size
    const isMobile = windowWidth < 640;
    const isTablet = windowWidth >= 640 && windowWidth < 1024;

    let baseTransform;
    if (isMobile) {
      baseTransform = position * 240; // Medium spacing for mobile
    } else if (isTablet) {
      baseTransform = position * 300; // Larger spacing for tablet
    } else {
      baseTransform = position * 320; // Full spacing for desktop
    }

    if (position === 0) {
      // Slide central
      return {
        transform: `translateX(${baseTransform}px) scale(1)`,
        zIndex: 3,
        filter: "blur(0px)",
        opacity: 1,
      };
    } else if (Math.abs(position) === 1) {
      // Slides adjacents
      return {
        transform: `translateX(${baseTransform}px) scale(0.95)`,
        zIndex: 2,
        filter: "blur(0px)",
        opacity: 0.95,
      };
    } else {
      // Slides éloignés (plus petits et flous)
      return {
        transform: `translateX(${baseTransform}px) scale(0.75)`,
        zIndex: 1,
        filter: "blur(2px)",
        opacity: 0.6,
      };
    }
  };

  return (
    <section className="bg-[#F0EFEF] mt-30">
      <svg
        width="1057"
        className="absolute lg:mb-14  left-0 w-full  self-center "
        height="59"
        viewBox="0 0 1057 49"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 49C109.445 48.9999 81.8591 8.77383e-05 167.017 2.65388e-10L889.983 0C975.141 3.43323e-05 947.555 48.9999 1057 49L0 49Z"
          fill="#F0EFEF"
        />
      </svg>
      {/* Titre & description */}
      <div className="text-center max-w-3xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="rounded-full flex items-center justify-center">
            <Icon
              icon="mdi:airport-shuttle"
              className="text-[#F24B74] w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14"
            />
          </div>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Trajets inter-villes disponibles 
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed px-2 sm:px-0">
          Nous vous proposons des transferts confortables et sécurisés vers
          plusieurs villes. Que ce soit pour un déplacement professionnel, un
          voyage touristique ou un transfert aéroportuaire, choisissez la ville
          qui correspond à votre besoin et profitez d&apos;un service fiable,
          ponctuel et adapté à vos exigences.
        </p>
      </div>

      {/* Carrousel avec effet de profondeur */}
      <div
        className="relative h-64 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[32rem] overflow-hidden px-2 sm:px-4 md:px-6"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100/50 backdrop-blur-sm z-20">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-[#F24B74] border-t-transparent rounded-full animate-spin" />
              <span className="text-gray-600 font-medium">
                Chargement des villes...
              </span>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-50/80 backdrop-blur-sm z-20">
            <div className="text-center">
              <Icon
                icon="mdi:alert-circle"
                className="w-12 h-12 text-red-500 mx-auto mb-2"
              />
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          </div>
        )}
        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-1 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <svg
            className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-1 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <svg
            className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-gray-700"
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

        {/* Container des slides */}
        <div className="absolute inset-0 flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 justify-center">
          {getVisibleSlides().map(({ trajet, position, index, uniqueKey }) => (
            <div
              key={uniqueKey}
              className="absolute w-48 sm:w-56 md:w-64 lg:w-72 xl:w-76 ease-in-out py-2 sm:py-3 transition-all duration-700 cursor-pointer"
              style={getSlideStyle(position)}
              onClick={() => goToSlide(index)}
            >
              <div className="w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-white to-gray-50 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Header avec image et infos principales */}
                <div className="relative h-28 sm:h-32 md:h-36 lg:h-40">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url('${trajet.vehicule.image && trajet.vehicule.image.length > 0 ? trajet.vehicule.image[0] : defaultImages[trajet.id % defaultImages.length]}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#F24B74]/30 to-[#F67773]/30"></div>

                  {/* Titre principal */}
                  <div className="absolute bg-white/90 py-1.5 sm:py-2 md:py-3 bottom-2 sm:bottom-4 rounded-r-xl sm:rounded-r-2xl md:rounded-r-3xl px-2 sm:px-3 md:px-5">
                    <h3 className="text-gray-800 font-extrabold text-xs sm:text-sm md:text-lg lg:text-xl truncate">
                      {trajet.villeDepart.name} → {trajet.villeArrivee.name}
                    </h3>
                    <p className="text-[#F24B74] text-xs mt-0.5 sm:mt-1">
                      Trajet confortable et sécurisé
                    </p>
                  </div>
                </div>

                {/* Section des prix avec design moderne */}
                <div className="p-1.5 sm:p-2 md:p-3 lg:p-4">
                  {/* Prix principal en vedette */}
                  {/* <div className="text-center mb-3">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F24B74] to-[#F67773] text-white px-3 py-1.5 rounded-full">
                      <Icon icon="mdi:currency-cfa" className="w-4 h-4" />
                      <span className="text-sm font-bold">
                        À partir de {trajet.prixAllerSimple.toLocaleString()}{" "}
                        CFA
                      </span>
                    </div>
                  </div> */}

                  {/* Grille des prix */}
                  <div className="grid grid-cols-2 gap-1 sm:gap-2 mb-1.5 sm:mb-2 md:mb-3">
                    {/* Aller simple */}
                    <div className="bg-white rounded-lg sm:rounded-xl p-1.5 sm:p-2 md:p-3 border border-gray-100 text-center hover:shadow-md transition-all duration-300">
                      <div className="flex items-center justify-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                        <Icon
                          icon="mdi:arrow-right"
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-[#F24B74]"
                        />
                        <span className="text-xs font-medium text-gray-600">
                          Aller simple
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm md:text-lg font-bold text-[#F24B74]">
                        {trajet.prixAllerSimple.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">CFA</div>
                    </div>

                    {/* Aller-retour */}
                    <div className="bg-gradient-to-br rounded-lg sm:rounded-xl p-1.5 sm:p-2 md:p-3 border border-gray-100 text-center hover:shadow-md transition-all duration-300">
                      <div className="flex items-center justify-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                        <Icon
                          icon="mdi:swap-horizontal"
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-[#F24B74]"
                        />
                        <span className="text-xs font-medium text-gray-600">
                          Aller-retour
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm md:text-lg font-bold text-[#F24B74]">
                        {trajet.prixAllerRetour.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">CFA</div>
                    </div>
                  </div>

                  {/* Footer avec infos et action */}
                  <div className="flex items-center justify-between pt-1.5 sm:pt-2 md:pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
                      <div className="flex items-center gap-1 sm:gap-2 text-xs text-gray-500">
                        <Icon
                          icon="mdi:car"
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4"
                        />
                        <span className="hidden sm:inline">
                          {trajet.vehicule.categorie}
                        </span>
                        <span className="sm:hidden">
                          {trajet.vehicule.categorie.slice(0, 3)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2 text-xs text-gray-500">
                        <Icon
                          icon="mdi:account-group"
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4"
                        />
                        <span>{trajet.vehicule.nombrePlace}p</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleReserver(trajet)}
                      className="bg-gradient-to-r from-[#F24B74] to-[#F67773] hover:from-[#d13d63] hover:to-[#e55a59] text-white px-1.5 sm:px-2 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs font-medium shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-1 sm:gap-2"
                    >
                      <Icon
                        icon="mdi:calendar-check"
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4"
                      />
                      <span className="hidden sm:inline">Réserver</span>
                      <span className="sm:hidden">Réser</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section inférieure */}
      <div className="bg-black text-white py-8 sm:py-12 md:py-16 mt-6 sm:mt-8 md:mt-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-center px-4 sm:px-6">
          <div>
            <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
              Voyagez partout
            </h4>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Des trajets locaux aux grandes destinations internationales,
              découvrez toutes les villes que nous desservons à travers le
              Sénégal et le monde.
            </p>
          </div>
          <div>
            <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
              Des trajets pour chaque destination
            </h4>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Que ce soit pour un déplacement local ou un voyage à
              l&apos;international, trouvez facilement les villes que nous
              desservons avec fiabilité et confort.
            </p>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">
              Explorez toutes nos liaisons
            </h4>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Du Sénégal aux quatre coins du monde, profitez de notre réseau de
              transferts pour voyager sereinement d&apos;une ville à
              l&apos;autre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
